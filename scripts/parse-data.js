'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const mammoth = require('mammoth');
const { parse: parseHtml } = require('node-html-parser');
const WordExtractor = require('word-extractor');
const { PNG } = require('pngjs');

const ROOT_DIR = path.resolve(__dirname, '..');
const RESOURCES_DIR = path.join(ROOT_DIR, 'data', 'resources');
const OUTPUT_FILE = path.join(ROOT_DIR, 'js', 'data-resources.js');
const IMAGES_OUT_DIR = path.join(ROOT_DIR, 'assets', 'resource-images');
const PDFS_OUT_DIR = path.join(ROOT_DIR, 'assets', 'pdfs');
const LEGACY_DEV_IMAGES_DIR = path.join(ROOT_DIR, 'dev', 'resource-images');

const SUPPORTED_EXTENSIONS = new Set(['.docx', '.doc', '.pdf']);
const MIN_PDF_TEXT_LENGTH = 50;
const MIN_IMAGE_DIMENSION = 24;
const MIN_PDF_RENDERED_PT = 24;
const FORCE_PDF = process.argv.includes('--force-pdf');

const TOPICS = [
  { id: 'fisch', label: 'Fisch', order: 1 },
  { id: 'fleisch', label: 'Fleisch', order: 2 },
  { id: 'saucen-fonds', label: 'Saucen & Fonds', order: 3 },
  { id: 'fachrechnen', label: 'Fachrechnen', order: 4 },
  { id: 'sonstiges', label: 'Sonstiges', order: 5 },
];

const TOPIC_ORDER = Object.fromEntries(TOPICS.map((t) => [t.id, t.order]));

const TOPIC_KEYWORDS = [
  {
    id: 'fachrechnen',
    keywords: [
      'materialverlust',
      'mehrwertsteuer',
      'mehrwertsteur',
      'mwst',
      'fachrechnen',
      'berechnung',
      'kalkulation',
      'wareneinsatz',
    ],
  },
  {
    id: 'saucen-fonds',
    keywords: ['sauce', 'saucen', 'fond', 'fonds', 'buttersauce', 'grundsauce'],
  },
  {
    id: 'fisch',
    keywords: ['lachs', 'scholle', 'zander', 'fisch', 'aquakultur', 'wildfang'],
  },
  {
    id: 'fleisch',
    keywords: ['schwein', 'schweinenacken', 'rind', 'rindfleisch', 'rumpsteak', 'fleisch'],
  },
];

// Optional overrides keyed by normalized base filename (without trailing hash or extension).
const DOCUMENT_OVERRIDES = {
  'Arbeitsblatt SCHWEINenacken': {
    title: 'Arbeitsblatt Schweinenacken',
    topic: 'fleisch',
  },
  'Übungen Berechnung der Mehrwertsteur': {
    title: 'Übungen Berechnung der Mehrwertsteuer',
    topic: 'fachrechnen',
  },
};

const MIME_TO_EXT = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/bmp': 'bmp',
  'image/tiff': 'tiff',
  'image/svg+xml': 'svg',
  'image/x-emf': 'emf',
  'image/x-wmf': 'wmf',
};

function normalizeText(str) {
  if (!str) return '';
  return String(str)
    .normalize('NFC')
    .replace(/\u00a0/g, ' ')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function normalizeInline(str) {
  return normalizeText(str).replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
}

function stripTrailingHash(baseName) {
  return baseName.replace(/_[0-9a-f]{16,64}$/i, '').trim();
}

function slugify(str) {
  return normalizeInline(str)
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function classifyTopic(title, fallbackText) {
  const haystackTitle = normalizeInline(title).toLowerCase();
  for (const rule of TOPIC_KEYWORDS) {
    if (rule.keywords.some((kw) => haystackTitle.includes(kw))) {
      return rule.id;
    }
  }
  const haystackBody = normalizeInline(fallbackText).toLowerCase().slice(0, 2000);
  for (const rule of TOPIC_KEYWORDS) {
    if (rule.keywords.some((kw) => haystackBody.includes(kw))) {
      return rule.id;
    }
  }
  return 'sonstiges';
}

function ensureCleanDir(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
  fs.mkdirSync(dirPath, { recursive: true });
}

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

function readImageDimensions(buffer, ext) {
  if (!buffer || buffer.length < 10) return { width: 0, height: 0 };
  const lower = (ext || '').toLowerCase();

  // PNG: width at bytes 16..19, height at 20..23 (big-endian)
  if (lower === 'png' && buffer.length >= 24 && buffer[0] === 0x89 && buffer[1] === 0x50) {
    return {
      width: buffer.readUInt32BE(16),
      height: buffer.readUInt32BE(20),
    };
  }

  // GIF: width at 6..7, height at 8..9 (little-endian)
  if (lower === 'gif' && buffer.length >= 10 && buffer[0] === 0x47 && buffer[1] === 0x49) {
    return {
      width: buffer.readUInt16LE(6),
      height: buffer.readUInt16LE(8),
    };
  }

  // JPEG: scan SOF markers
  if ((lower === 'jpg' || lower === 'jpeg') && buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset + 8 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buffer[offset + 1];
      if (marker === 0xd9 || marker === 0xda) break;
      const segLen = buffer.readUInt16BE(offset + 2);
      if (
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf)
      ) {
        const height = buffer.readUInt16BE(offset + 5);
        const width = buffer.readUInt16BE(offset + 7);
        return { width, height };
      }
      if (segLen < 2) break;
      offset += 2 + segLen;
    }
  }

  return { width: 0, height: 0 };
}

function sanitizeImageAlt(rawAlt, docTitle, index) {
  const cleaned = normalizeInline(rawAlt || '');
  if (
    !cleaned ||
    cleaned.includes('/') ||
    cleaned.includes('\\') ||
    /bildschirmfoto|screenshot|image\d*|\.(png|jpe?g|gif|wmf|emf)$/i.test(cleaned)
  ) {
    return `Abbildung ${index} – ${docTitle}`;
  }
  return cleaned;
}

function convertMetafileToPng(srcPath, destPngPath, maxWidth = 640) {
  const scriptPath = path.join(os.tmpdir(), `bs03-wmf-${Date.now()}-${Math.random().toString(36).slice(2)}.ps1`);
  const psScript = `
Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile($args[0])
try {
  $w = $img.Width
  $h = $img.Height
  if ($w -le 0 -or $h -le 0) { throw "Invalid image dimensions" }
  $targetW = [Math]::Min($w, [int]$args[2])
  $targetH = [Math]::Max(1, [int][Math]::Round($targetW * $h / $w))
  $bmp = New-Object System.Drawing.Bitmap($targetW, $targetH)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.Clear([System.Drawing.Color]::White)
  $g.DrawImage($img, 0, 0, $targetW, $targetH)
  $bmp.Save($args[1], [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
} finally {
  $img.Dispose()
}
`;
  fs.writeFileSync(scriptPath, psScript, 'utf8');
  try {
    execFileSync(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', scriptPath, srcPath, destPngPath, String(maxWidth)],
      { stdio: 'pipe' }
    );
  } finally {
    fs.rmSync(scriptPath, { force: true });
  }
}

function extractListItems(listNode) {
  const items = [];
  for (const child of listNode.childNodes) {
    if (!child.tagName || child.tagName.toLowerCase() !== 'li') continue;
    const nestedLists = child.querySelectorAll('ul, ol');
    const nestedItems = [];
    for (const nested of nestedLists) {
      nestedItems.push(...extractListItems(nested));
      nested.remove();
    }
    const text = normalizeInline(child.textContent);
    if (text) items.push(text);
    for (const sub of nestedItems) {
      if (sub) items.push(sub);
    }
  }
  return items;
}

function extractImagesFromNode(node, imageMap) {
  const images = [];
  const imgNodes = node.querySelectorAll('img');
  for (const img of imgNodes) {
    const token = img.getAttribute('src');
    if (token && imageMap.has(token)) {
      const info = imageMap.get(token);
      images.push({
        src: info.src,
        width: info.width,
        height: info.height,
        alt: sanitizeImageAlt(img.getAttribute('alt'), info.docTitle, info.index),
      });
    }
  }
  return images;
}

function extractCellContent(cellNode, imageMap) {
  const images = extractImagesFromNode(cellNode, imageMap);
  const paragraphs = cellNode.querySelectorAll('p, li');
  let text = '';
  if (paragraphs.length > 0) {
    const parts = paragraphs
      .map((p) => normalizeInline(p.textContent))
      .filter(Boolean);
    if (parts.length > 0) text = parts.join('\n');
  }
  if (!text) {
    text = normalizeInline(cellNode.textContent);
  }
  return { text, images };
}

function extractTableBlocks(tableNode, imageMap) {
  const trNodes = tableNode.querySelectorAll('tr');
  const rawRows = [];
  let firstRowHasTh = false;

  for (let i = 0; i < trNodes.length; i++) {
    const tr = trNodes[i];
    const cells = tr.childNodes.filter(
      (n) => n.tagName && (n.tagName.toLowerCase() === 'td' || n.tagName.toLowerCase() === 'th')
    );
    if (cells.length === 0) continue;
    if (i === 0 && cells.some((c) => c.tagName.toLowerCase() === 'th')) {
      firstRowHasTh = true;
    }
    const row = cells.map((c) => extractCellContent(c, imageMap));
    if (row.some((cell) => cell.text.length > 0 || cell.images.length > 0)) {
      rawRows.push(row);
    }
  }

  if (rawRows.length === 0) return [];

  const allImages = rawRows.flatMap((r) => r.flatMap((c) => c.images));
  const hasAnyText = rawRows.some((r) => r.some((c) => c.text.length > 0));

  // Case 1: Image-only layout table (e.g. Aufgeschlagene Buttersaucen rescue procedures)
  if (!hasAnyText && allImages.length > 0) {
    return allImages.map((img) => ({ type: 'image', ...img }));
  }

  // Case 2: 2-column numbered / step layout table where column 1 has only images or is blank
  // (e.g. Aufgeschlagene Buttersaucen 1.-4. + images, Weiße Grundsaucen 1.-3. + images)
  const isTwoColStepLayout =
    !firstRowHasTh &&
    rawRows.every((r) => r.length === 2 && r[0].text.length > 0 && r[1].text.length === 0);

  if (isTwoColStepLayout) {
    return [
      {
        type: 'item-list',
        items: rawRows.map((r) => ({
          text: r[0].text,
          images: [...r[0].images, ...r[1].images],
        })),
      },
    ];
  }

  // Case 3: Empty-checkbox / ordering exercise table ([empty, text] or [empty, text, empty, text])
  // (e.g. Braune Grundsaucen, Weiße Grundsaucen step-ordering)
  const isCheckboxOrderingTable =
    !firstRowHasTh &&
    allImages.length === 0 &&
    rawRows.every(
      (r) =>
        (r.length === 2 || r.length === 4) &&
        r.every((cell, idx) => (idx % 2 === 0 ? cell.text.length === 0 : cell.text.length > 0))
    );

  if (isCheckboxOrderingTable) {
    const items = [];
    for (const r of rawRows) {
      for (let idx = 1; idx < r.length; idx += 2) {
        items.push(r[idx].text);
      }
    }
    return [{ type: 'list', ordered: false, items }];
  }

  // Case 4: Genuine data/calculation table
  const textRows = rawRows.map((r) => r.map((c) => c.text));
  let headers = [];
  let rows = textRows;

  if (firstRowHasTh && textRows.length > 1) {
    headers = textRows[0];
    rows = textRows.slice(1);
  }

  const out = [{ type: 'table', headers, rows }];
  for (const img of allImages) {
    out.push({ type: 'image', ...img });
  }
  return out;
}

function htmlToBlocks(html, imageMap) {
  const root = parseHtml(html);
  const blocks = [];

  for (const node of root.childNodes) {
    if (!node.tagName) {
      const text = normalizeInline(node.textContent);
      if (text) blocks.push({ type: 'paragraph', text });
      continue;
    }

    const tag = node.tagName.toLowerCase();

    if (/^h[1-6]$/.test(tag)) {
      const text = normalizeInline(node.textContent);
      if (text) {
        blocks.push({ type: 'heading', level: Number(tag[1]), text });
      }
      for (const img of extractImagesFromNode(node, imageMap)) {
        blocks.push({ type: 'image', ...img });
      }
    } else if (tag === 'p') {
      const images = extractImagesFromNode(node, imageMap);
      const text = normalizeInline(node.textContent);

      if (text) {
        // Detect standalone bold lines in Word docs that act as section headings
        const nonEmptyChildren = node.childNodes.filter(
          (c) => normalizeInline(c.textContent).length > 0
        );
        const isPureBold =
          nonEmptyChildren.length > 0 &&
          nonEmptyChildren.every(
            (c) => c.tagName && (c.tagName.toLowerCase() === 'strong' || c.tagName.toLowerCase() === 'b')
          );

        const looksLikeHeading =
          isPureBold &&
          text.length <= 90 &&
          !/[.!?]$/.test(text) &&
          !/^[\d\-=%+÷×]/.test(text) &&
          /[A-Za-zÄÖÜäöüß]{3,}/.test(text);

        if (looksLikeHeading) {
          blocks.push({ type: 'heading', level: 3, text });
        } else {
          blocks.push({ type: 'paragraph', text });
        }
      }

      for (const img of images) {
        blocks.push({ type: 'image', ...img });
      }
    } else if (tag === 'ul' || tag === 'ol') {
      const items = extractListItems(node);
      if (items.length > 0) {
        blocks.push({ type: 'list', ordered: tag === 'ol', items });
      }
    } else if (tag === 'table') {
      const tableBlocks = extractTableBlocks(node, imageMap);
      blocks.push(...tableBlocks);
    } else if (tag === 'img') {
      const token = node.getAttribute('src');
      if (token && imageMap.has(token)) {
        const info = imageMap.get(token);
        blocks.push({
          type: 'image',
          src: info.src,
          width: info.width,
          height: info.height,
          alt: sanitizeImageAlt(node.getAttribute('alt'), info.docTitle, info.index),
        });
      }
    } else {
      const text = normalizeInline(node.textContent);
      if (text) blocks.push({ type: 'paragraph', text });
      for (const img of extractImagesFromNode(node, imageMap)) {
        blocks.push({ type: 'image', ...img });
      }
    }
  }

  return blocks;
}

async function parseDocx(filePath, docId, docTitle) {
  let imageCounter = 0;
  const docImgDir = path.join(IMAGES_OUT_DIR, docId);
  const warnings = [];
  const imageMap = new Map();

  const result = await mammoth.convertToHtml(
    { path: filePath },
    {
      convertImage: mammoth.images.imgElement(async (image) => {
        const buffer = await image.read();
        imageCounter += 1;
        let ext = MIME_TO_EXT[image.contentType] || 'bin';
        fs.mkdirSync(docImgDir, { recursive: true });

        let finalName;
        let finalBuffer = buffer;
        let finalExt = ext;

        if (ext === 'wmf' || ext === 'emf') {
          const tmpMetaPath = path.join(docImgDir, `tmp-${String(imageCounter).padStart(2, '0')}.${ext}`);
          finalName = `img-${String(imageCounter).padStart(2, '0')}.png`;
          const destPngPath = path.join(docImgDir, finalName);
          fs.writeFileSync(tmpMetaPath, buffer);
          try {
            convertMetafileToPng(tmpMetaPath, destPngPath, 640);
            finalBuffer = fs.readFileSync(destPngPath);
            finalExt = 'png';
          } catch (err) {
            warnings.push(`Could not convert ${ext.toUpperCase()} image #${imageCounter}: ${err.message}`);
            fs.rmSync(tmpMetaPath, { force: true });
            return { src: '' };
          } finally {
            fs.rmSync(tmpMetaPath, { force: true });
          }
        } else {
          finalName = `img-${String(imageCounter).padStart(2, '0')}.${ext}`;
          fs.writeFileSync(path.join(docImgDir, finalName), buffer);
        }

        const { width, height } = readImageDimensions(finalBuffer, finalExt);
        const token = `__IMG_${imageCounter}__`;
        imageMap.set(token, {
          src: `assets/resource-images/${docId}/${finalName}`,
          width,
          height,
          docTitle,
          index: imageCounter,
        });
        return { src: token };
      }),
    }
  );

  const blocks = htmlToBlocks(result.value, imageMap);
  return { blocks, extractedImageCount: imageMap.size, warnings };
}

function linesToBlocks(rawText) {
  const text = normalizeText(rawText);
  if (!text) return [];

  const rawLines = text.split('\n');
  const blocks = [];

  let listBuffer = null;
  let tableBuffer = [];

  const flushList = () => {
    if (listBuffer && listBuffer.items.length > 0) {
      blocks.push(listBuffer);
    }
    listBuffer = null;
  };

  const flushTable = () => {
    if (tableBuffer.length > 0) {
      const headers = tableBuffer.length > 1 ? tableBuffer[0] : [];
      const rows = tableBuffer.length > 1 ? tableBuffer.slice(1) : tableBuffer;
      blocks.push({ type: 'table', headers, rows });
      tableBuffer = [];
    }
  };

  for (const rawLine of rawLines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      flushTable();
      continue;
    }

    // Tab-separated table rows (common in word-extractor output)
    if (rawLine.includes('\t')) {
      flushList();
      const cells = rawLine
        .split('\t')
        .map((c) => normalizeInline(c))
        .filter((c, idx, arr) => c.length > 0 || (idx > 0 && idx < arr.length - 1));
      if (cells.length >= 2) {
        tableBuffer.push(cells);
        continue;
      }
    } else {
      flushTable();
    }

    const unorderedMatch = line.match(/^(?:[•●▪▫‣◦\-–—*])\s+(.+)$/);
    const orderedMatch = line.match(/^(?:\d+[.)]|[a-z]\))\s+(.+)$/i);

    if (unorderedMatch) {
      if (!listBuffer || listBuffer.ordered) {
        flushList();
        listBuffer = { type: 'list', ordered: false, items: [] };
      }
      listBuffer.items.push(normalizeInline(unorderedMatch[1]));
    } else if (orderedMatch) {
      if (!listBuffer || !listBuffer.ordered) {
        flushList();
        listBuffer = { type: 'list', ordered: true, items: [] };
      }
      listBuffer.items.push(normalizeInline(orderedMatch[1]));
    } else {
      flushList();
      blocks.push({ type: 'paragraph', text: normalizeInline(line) });
    }
  }

  flushList();
  flushTable();
  return blocks;
}

async function parseDoc(filePath) {
  const extractor = new WordExtractor();
  const extracted = await extractor.extract(filePath);
  const body = extracted.getBody() || '';
  const blocks = linesToBlocks(body);
  return { blocks, extractedImageCount: 0, warnings: [] };
}

function getPdfObject(page, name) {
  const store = typeof name === 'string' && name.startsWith('g_') ? page.commonObjs : page.objs;
  if (!store || !store.has(name)) return null;
  try {
    return store.get(name);
  } catch {
    return null;
  }
}

function decodePdfImageToRgba(imgObj) {
  if (!imgObj || !imgObj.data || !imgObj.width || !imgObj.height) return null;
  const { width, height, data } = imgObj;
  if (width < MIN_IMAGE_DIMENSION || height < MIN_IMAGE_DIMENSION) return null;

  const rgba = Buffer.alloc(width * height * 4);
  const pixelCount = width * height;

  if (data.length === pixelCount * 4) {
    rgba.set(data);
  } else if (data.length === pixelCount * 3) {
    for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
      rgba[j] = data[i];
      rgba[j + 1] = data[i + 1];
      rgba[j + 2] = data[i + 2];
      rgba[j + 3] = 255;
    }
  } else if (data.length === pixelCount) {
    for (let i = 0, j = 0; i < data.length; i += 1, j += 4) {
      const v = data[i];
      rgba[j] = v;
      rgba[j + 1] = v;
      rgba[j + 2] = v;
      rgba[j + 3] = 255;
    }
  } else {
    return null;
  }

  return { width, height, rgba };
}

function encodeRgbaToPng(width, height, rgba) {
  const png = new PNG({ width, height });
  png.data = Buffer.from(rgba);
  return PNG.sync.write(png);
}

function multiplyMatrix(m1, m2) {
  return [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ];
}

function stitchAdjacentPdfImages(images) {
  if (images.length <= 1) return images;
  // Sort top-to-bottom (higher topY first), then left-to-right
  const pool = images.map((img) => ({ ...img }));
  let merged = true;

  while (merged) {
    merged = false;
    for (let i = 0; i < pool.length && !merged; i++) {
      for (let j = 0; j < pool.length && !merged; j++) {
        if (i === j) continue;
        const top = pool[i];
        const bot = pool[j];
        // Same x, same rendered width, same pixel width, and bot's top edge touches top's bottom edge
        if (
          Math.abs(top.x - bot.x) <= 2 &&
          Math.abs(top.wPt - bot.wPt) <= 2 &&
          top.width === bot.width &&
          Math.abs(top.y - (bot.y + bot.hPt)) <= 2
        ) {
          const combinedHeight = top.height + bot.height;
          const combinedRgba = Buffer.concat([top.rgba, bot.rgba]);
          const combinedPng = encodeRgbaToPng(top.width, combinedHeight, combinedRgba);
          pool[i] = {
            ...top,
            y: bot.y,
            hPt: top.hPt + bot.hPt,
            height: combinedHeight,
            rgba: combinedRgba,
            pngBuffer: combinedPng,
            hash: sha256(combinedPng),
          };
          pool.splice(j, 1);
          merged = true;
        }
      }
    }
  }

  return pool;
}

let cachedPdfJs = null;
async function loadPdfJs() {
  if (!cachedPdfJs) {
    cachedPdfJs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  }
  return cachedPdfJs;
}

async function parsePdf(filePath, docId, docTitle) {
  const pdfjsLib = await loadPdfJs();
  const data = new Uint8Array(fs.readFileSync(filePath));
  const loadingTask = pdfjsLib.getDocument({
    data,
    verbosity: 0,
    useSystemFonts: true,
    isEvalSupported: false,
  });

  const pdfDoc = await loadingTask.promise;
  const docImgDir = path.join(IMAGES_OUT_DIR, docId);
  const warnings = [];
  const pageDataList = [];

  for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
    const page = await pdfDoc.getPage(pageNum);

    // 1. Extract positioned text and reconstruct visual lines
    const textContent = await page.getTextContent();
    const lineGroups = [];

    for (const item of textContent.items) {
      if (!item || typeof item.str !== 'string') continue;
      const str = item.str.normalize('NFC');
      if (!str.trim()) continue;

      const x = item.transform[4];
      const y = item.transform[5];
      const fontSize = Math.abs(item.transform[0]) || Math.abs(item.height) || 10;

      let group = lineGroups.find((g) => Math.abs(g.y - y) <= Math.max(2.5, fontSize * 0.35));
      if (!group) {
        group = { y, maxFontSize: fontSize, items: [] };
        lineGroups.push(group);
      }
      group.maxFontSize = Math.max(group.maxFontSize, fontSize);
      group.items.push({ x, width: item.width || 0, str });
    }

    lineGroups.sort((a, b) => b.y - a.y);

    const textLines = [];
    for (const group of lineGroups) {
      group.items.sort((a, b) => a.x - b.x);
      let lineText = '';
      let prevEndX = null;

      for (const piece of group.items) {
        if (prevEndX !== null) {
          const gap = piece.x - prevEndX;
          if (gap > 2 && !lineText.endsWith(' ') && !piece.str.startsWith(' ')) {
            lineText += ' ';
          }
        }
        lineText += piece.str;
        prevEndX = piece.x + piece.width;
      }

      const cleaned = normalizeInline(lineText);
      if (!cleaned) continue;
      textLines.push({ kind: 'text', y: group.y, text: cleaned, fontSize: group.maxFontSize });
    }

    // 2. Extract embedded images with CTM bounding boxes
    const opList = await page.getOperatorList();
    const { OPS } = pdfjsLib;
    let ctm = [1, 0, 0, 1, 0, 0];
    const ctmStack = [];
    const rawPageImages = [];

    for (let i = 0; i < opList.fnArray.length; i++) {
      const fn = opList.fnArray[i];
      const args = opList.argsArray[i];

      if (fn === OPS.save) {
        ctmStack.push(ctm.slice());
      } else if (fn === OPS.restore) {
        ctm = ctmStack.pop() || [1, 0, 0, 1, 0, 0];
      } else if (fn === OPS.transform) {
        ctm = multiplyMatrix(ctm, args);
      } else if (
        fn === OPS.paintImageXObject ||
        fn === OPS.paintJpegXObject ||
        fn === OPS.paintInlineImageXObject
      ) {
        const imgObj =
          fn === OPS.paintInlineImageXObject ? args[0] : getPdfObject(page, args[0]);
        if (!imgObj) continue;

        const decoded = decodePdfImageToRgba(imgObj);
        if (!decoded) continue;

        const wPt = Math.hypot(ctm[0], ctm[1]);
        const hPt = Math.hypot(ctm[2], ctm[3]);
        const x = ctm[4];
        const y = ctm[5];
        const pngBuffer = encodeRgbaToPng(decoded.width, decoded.height, decoded.rgba);
        rawPageImages.push({
          pageNum,
          x,
          y,
          wPt,
          hPt,
          width: decoded.width,
          height: decoded.height,
          rgba: decoded.rgba,
          pngBuffer,
          hash: sha256(pngBuffer),
        });
      }
    }

    const stitchedImages = stitchAdjacentPdfImages(rawPageImages);
    pageDataList.push({ pageNum, textLines, images: stitchedImages });
    page.cleanup();
  }

  await loadingTask.destroy();

  // Detect repeated page-header/footer logos (same image hash on >= 2 pages of this PDF)
  const hashPageSets = new Map();
  for (const pd of pageDataList) {
    for (const img of pd.images) {
      if (!hashPageSets.has(img.hash)) hashPageSets.set(img.hash, new Set());
      hashPageSets.get(img.hash).add(pd.pageNum);
    }
  }
  const repeatedHashes = new Set(
    [...hashPageSets.entries()].filter(([, pages]) => pages.size >= 2).map(([h]) => h)
  );

  // Build unified top-to-bottom stream of text lines + positioned images
  const allItems = [];
  let imageCounter = 0;

  for (const pd of pageDataList) {
    const keptImages = pd.images
      .filter((img) => {
        if (repeatedHashes.has(img.hash)) return false;
        if (img.wPt < MIN_PDF_RENDERED_PT || img.hPt < MIN_PDF_RENDERED_PT) return false;
        return true;
      })
      .map((img) => ({
        kind: 'image',
        // Sort by top edge of the image so it appears right after text above it
        y: img.y + img.hPt,
        x: img.x,
        img,
      }));

    // Merge text lines and images on this page sorted top-to-bottom (higher y first)
    const pageStream = [...pd.textLines, ...keptImages].sort((a, b) => {
      if (Math.abs(b.y - a.y) > 8) return b.y - a.y;
      // Same horizontal band: text before image, or left-to-right for images
      if (a.kind !== b.kind) return a.kind === 'text' ? -1 : 1;
      return (a.x || 0) - (b.x || 0);
    });

    let prevTextY = null;
    for (const entry of pageStream) {
      if (entry.kind === 'text') {
        if (prevTextY !== null && prevTextY - entry.y > entry.fontSize * 1.75) {
          allItems.push({ kind: 'break' });
        }
        allItems.push(entry);
        prevTextY = entry.y;
      } else {
        imageCounter += 1;
        fs.mkdirSync(docImgDir, { recursive: true });
        const imgFile = `page-${String(pd.pageNum).padStart(2, '0')}-img-${String(imageCounter).padStart(2, '0')}.png`;
        fs.writeFileSync(path.join(docImgDir, imgFile), entry.img.pngBuffer);
        allItems.push({
          kind: 'image',
          src: `assets/resource-images/${docId}/${imgFile}`,
          width: entry.img.width,
          height: entry.img.height,
          alt: `Abbildung ${imageCounter} – ${docTitle}`,
        });
      }
    }

    // Separate pages with a paragraph break
    allItems.push({ kind: 'break' });
  }

  // Compute median body font size to identify headings cleanly
  const fontSizes = allItems
    .filter((l) => l.kind === 'text' && l.text.length > 0 && l.fontSize > 0)
    .map((l) => l.fontSize)
    .sort((a, b) => a - b);
  const medianFontSize = fontSizes.length > 0 ? fontSizes[Math.floor(fontSizes.length / 2)] : 11;

  const blocks = [];
  let paraBuffer = [];
  let listBuffer = null;

  const GERMAN_CONJUNCTIONS = /^(?:und|oder|bzw\.?|sowie)\b/i;

  const joinWrappedLines = (lines) => {
    let result = '';
    for (const part of lines) {
      if (!result) {
        result = part;
        continue;
      }
      if (/[A-Za-zÄÖÜäöüß]-$/.test(result) && /^[a-zäöüß]/.test(part) && !GERMAN_CONJUNCTIONS.test(part)) {
        result = result.slice(0, -1) + part;
      } else {
        result += ' ' + part;
      }
    }
    return normalizeInline(result);
  };

  const flushPara = () => {
    if (paraBuffer.length > 0) {
      const joined = joinWrappedLines(paraBuffer);
      if (joined) blocks.push({ type: 'paragraph', text: joined });
      paraBuffer = [];
    }
  };

  const flushList = () => {
    if (listBuffer && listBuffer.items.length > 0) {
      if (listBuffer.ordered && listBuffer.items.length === 1) {
        const single = listBuffer.items[0];
        const rawSingle = listBuffer.rawLines[0];
        if (single.length >= 12 && single.length <= 90 && !/[.!?]$/.test(single)) {
          blocks.push({ type: 'heading', level: 2, text: rawSingle });
        } else {
          blocks.push({ type: 'paragraph', text: rawSingle });
        }
      } else {
        blocks.push({
          type: 'list',
          ordered: listBuffer.ordered,
          items: listBuffer.items,
        });
      }
    }
    listBuffer = null;
  };

  for (const item of allItems) {
    if (item.kind === 'break') {
      flushPara();
      flushList();
      continue;
    }

    if (item.kind === 'image') {
      flushPara();
      flushList();
      blocks.push({
        type: 'image',
        src: item.src,
        width: item.width,
        height: item.height,
        alt: item.alt,
      });
      continue;
    }

    const line = item.text;
    const isHeading =
      item.fontSize >= medianFontSize * 1.25 &&
      line.length <= 100 &&
      !/[.!?]$/.test(line);

    if (isHeading) {
      flushPara();
      flushList();
      const level = item.fontSize >= medianFontSize * 1.6 ? 1 : 2;
      blocks.push({ type: 'heading', level, text: line });
      continue;
    }

    const unorderedMatch = line.match(/^(?:[•●▪▫‣◦\-–—*])\s+(.+)$/);
    const orderedMatch = line.match(/^(?:\d+[.)]|[a-z]\))\s+(.+)$/i);

    if (unorderedMatch) {
      flushPara();
      if (!listBuffer || listBuffer.ordered) {
        flushList();
        listBuffer = { ordered: false, items: [], rawLines: [] };
      }
      listBuffer.items.push(normalizeInline(unorderedMatch[1]));
      listBuffer.rawLines.push(line);
    } else if (orderedMatch) {
      flushPara();
      if (!listBuffer || !listBuffer.ordered) {
        flushList();
        listBuffer = { ordered: true, items: [], rawLines: [] };
      }
      listBuffer.items.push(normalizeInline(orderedMatch[1]));
      listBuffer.rawLines.push(line);
    } else if (
      listBuffer &&
      listBuffer.items.length > 0 &&
      /[A-Za-zÄÖÜäöüß]-$/.test(listBuffer.items[listBuffer.items.length - 1])
    ) {
      const lastIdx = listBuffer.items.length - 1;
      listBuffer.items[lastIdx] = joinWrappedLines([listBuffer.items[lastIdx], line]);
      listBuffer.rawLines[lastIdx] = joinWrappedLines([listBuffer.rawLines[lastIdx], line]);
    } else {
      flushList();
      paraBuffer.push(line);
    }
  }

  flushPara();
  flushList();

  const totalTextLen = extractPlainTextFromBlocks(blocks).length;
  if (totalTextLen < MIN_PDF_TEXT_LENGTH) {
    warnings.push(
      `Low extractable text (${totalTextLen} chars) — PDF may be scanned or image-only.`
    );
  }

  return { blocks, extractedImageCount: imageCounter, warnings };
}

function extractPlainTextFromBlocks(blocks) {
  const parts = [];
  for (const block of blocks) {
    if (block.type === 'heading' || block.type === 'paragraph') {
      parts.push(block.text);
    } else if (block.type === 'list') {
      parts.push(block.items.join(' '));
    } else if (block.type === 'item-list') {
      for (const it of block.items) {
        if (it.text) parts.push(it.text);
      }
    } else if (block.type === 'table') {
      if (block.headers && block.headers.length > 0) {
        parts.push(block.headers.join(' '));
      }
      for (const row of block.rows) {
        parts.push(row.join(' '));
      }
    }
  }
  return normalizeInline(parts.join(' '));
}

function countWords(text) {
  const trimmed = normalizeInline(text);
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function syncPdfs(pdfJobs, forcePdf) {
  fs.mkdirSync(PDFS_OUT_DIR, { recursive: true });

  const expectedFiles = new Set(pdfJobs.map((j) => `${j.id}.pdf`));
  for (const existing of fs.readdirSync(PDFS_OUT_DIR)) {
    if (existing.endsWith('.pdf') && !expectedFiles.has(existing)) {
      fs.rmSync(path.join(PDFS_OUT_DIR, existing), { force: true });
    }
  }

  const wordJobs = [];
  let copiedCount = 0;
  let cachedCount = 0;

  for (const job of pdfJobs) {
    const targetPath = path.join(PDFS_OUT_DIR, `${job.id}.pdf`);
    const srcStat = fs.statSync(job.sourcePath);
    const targetExists = fs.existsSync(targetPath);
    const isUpToDate =
      !forcePdf &&
      targetExists &&
      fs.statSync(targetPath).mtimeMs >= srcStat.mtimeMs &&
      fs.statSync(targetPath).size > 0;

    if (isUpToDate) {
      cachedCount += 1;
      continue;
    }

    if (job.ext === '.pdf') {
      fs.copyFileSync(job.sourcePath, targetPath);
      copiedCount += 1;
    } else {
      wordJobs.push({ src: job.sourcePath, dest: targetPath, id: job.id });
    }
  }

  let convertedCount = 0;
  if (wordJobs.length > 0) {
    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const manifestPath = path.join(os.tmpdir(), `bs03-pdf-jobs-${stamp}.json`);
    const scriptPath = path.join(os.tmpdir(), `bs03-pdf-convert-${stamp}.ps1`);
    fs.writeFileSync(manifestPath, JSON.stringify(wordJobs), 'utf8');

    const psScript = `
$ErrorActionPreference = 'Stop'
$jobs = Get-Content -LiteralPath $args[0] -Raw -Encoding UTF8 | ConvertFrom-Json
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
try {
  foreach ($job in $jobs) {
    $doc = $word.Documents.Open($job.src, $false, $true, $false)
    try {
      # 17 = wdExportFormatPDF
      $doc.ExportAsFixedFormat($job.dest, 17)
    } finally {
      $doc.Close($false)
    }
  }
} finally {
  $word.Quit()
  [System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null
}
`;
    fs.writeFileSync(scriptPath, psScript, 'utf8');
    try {
      execFileSync(
        'powershell.exe',
        ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', scriptPath, manifestPath],
        { stdio: 'pipe' }
      );
      convertedCount = wordJobs.length;
    } finally {
      fs.rmSync(manifestPath, { force: true });
      fs.rmSync(scriptPath, { force: true });
    }
  }

  return { convertedCount, copiedCount, cachedCount };
}

async function main() {
  if (!fs.existsSync(RESOURCES_DIR)) {
    console.error(`ERROR: Resources directory not found: ${RESOURCES_DIR}`);
    process.exit(1);
  }

  const entries = fs
    .readdirSync(RESOURCES_DIR, { withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .filter((name) => !name.startsWith('~$') && !name.startsWith('.'))
    .sort((a, b) => a.normalize('NFC').localeCompare(b.normalize('NFC'), 'de'));

  ensureCleanDir(IMAGES_OUT_DIR);
  fs.rmSync(LEGACY_DEV_IMAGES_DIR, { recursive: true, force: true });

  const documents = [];
  const pdfJobs = [];
  const errors = [];
  const allWarnings = [];
  const usedIds = new Set();

  for (const fileName of entries) {
    const ext = path.extname(fileName).toLowerCase();
    if (!SUPPORTED_EXTENSIONS.has(ext)) {
      console.warn(`SKIP: Unsupported file type "${fileName}"`);
      continue;
    }

    const filePath = path.join(RESOURCES_DIR, fileName);
    const normalizedFileName = fileName.normalize('NFC');
    const rawBase = path.basename(normalizedFileName, path.extname(normalizedFileName));
    const cleanBase = stripTrailingHash(rawBase);
    const override = DOCUMENT_OVERRIDES[cleanBase] || {};

    const title = override.title || cleanBase;
    let id = slugify(title);
    if (usedIds.has(id)) {
      let suffix = 2;
      while (usedIds.has(`${id}-${suffix}`)) suffix += 1;
      id = `${id}-${suffix}`;
    }
    usedIds.add(id);

    pdfJobs.push({ id, ext, sourcePath: filePath });

    try {
      let parsed;
      if (ext === '.docx') {
        parsed = await parseDocx(filePath, id, title);
      } else if (ext === '.doc') {
        parsed = await parseDoc(filePath);
      } else if (ext === '.pdf') {
        parsed = await parsePdf(filePath, id, title);
      }

      const plainText = extractPlainTextFromBlocks(parsed.blocks);
      const topic = override.topic || classifyTopic(title, plainText);
      const wordCount = countWords(plainText);
      const searchText = normalizeInline(`${title} ${plainText}`).toLowerCase();

      if (parsed.warnings.length > 0) {
        for (const w of parsed.warnings) {
          allWarnings.push(`${normalizedFileName}: ${w}`);
        }
      }

      documents.push({
        id,
        title,
        topic,
        sourceFile: normalizedFileName,
        fileType: ext.slice(1),
        pdfUrl: `assets/pdfs/${id}.pdf`,
        wordCount,
        extractedImageCount: parsed.extractedImageCount,
        warnings: parsed.warnings,
        blocks: parsed.blocks,
        searchText,
      });

      console.log(
        `OK   [${ext.slice(1).padEnd(4)}] ${topic.padEnd(12)} | ${String(parsed.blocks.length).padStart(3)} blocks | ${String(wordCount).padStart(4)} words | ${String(parsed.extractedImageCount).padStart(2)} imgs | ${title}`
      );
    } catch (err) {
      errors.push({ file: normalizedFileName, error: err });
      console.error(`FAIL [${ext.slice(1).padEnd(4)}] ${normalizedFileName}: ${err.message}`);
    }
  }

  if (errors.length > 0) {
    console.error(`\nAborting: ${errors.length} file(s) failed to parse.`);
    process.exit(1);
  }

  console.log('\nSyncing PDFs to assets/pdfs/...');
  const pdfStats = syncPdfs(pdfJobs, FORCE_PDF);

  // Sort deterministically by topic order, then id
  documents.sort((a, b) => {
    const orderDiff = (TOPIC_ORDER[a.topic] || 99) - (TOPIC_ORDER[b.topic] || 99);
    if (orderDiff !== 0) return orderDiff;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });

  const byTopic = {};
  const byFileType = {};
  let totalWords = 0;
  let totalBlocks = 0;
  let totalExtractedImages = 0;

  for (const doc of documents) {
    byTopic[doc.topic] = (byTopic[doc.topic] || 0) + 1;
    byFileType[doc.fileType] = (byFileType[doc.fileType] || 0) + 1;
    totalWords += doc.wordCount;
    totalBlocks += doc.blocks.length;
    totalExtractedImages += doc.extractedImageCount;
  }

  const activeTopics = TOPICS.filter((t) => byTopic[t.id] > 0).map(({ id, label }) => ({
    id,
    label,
    count: byTopic[id],
  }));

  const output = {
    topics: activeTopics,
    stats: {
      totalDocuments: documents.length,
      totalWords,
      totalBlocks,
      totalExtractedImages,
      byTopic,
      byFileType,
    },
    documents,
  };

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  const jsContent = [
    '// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY.',
    '// Generated by `npm run pd` (scripts/parse-data.js) from /data/resources/.',
    `window.BS03_RESOURCES = ${JSON.stringify(output, null, 2)};`,
    '',
  ].join('\n');

  fs.writeFileSync(OUTPUT_FILE, jsContent, 'utf8');

  console.log('\n--- Summary ---');
  console.log(`Documents parsed : ${output.stats.totalDocuments}`);
  console.log(`Total blocks     : ${output.stats.totalBlocks}`);
  console.log(`Total words      : ${output.stats.totalWords}`);
  console.log(`Images extracted : ${output.stats.totalExtractedImages} -> assets/resource-images/`);
  console.log(
    `PDFs synced      : ${pdfJobs.length} total (${pdfStats.convertedCount} converted, ${pdfStats.copiedCount} copied, ${pdfStats.cachedCount} cached) -> assets/pdfs/`
  );
  console.log(`Output written   : js/data-resources.js (${(Buffer.byteLength(jsContent, 'utf8') / 1024).toFixed(1)} KB)`);

  if (allWarnings.length > 0) {
    console.warn('\n--- Warnings ---');
    for (const w of allWarnings) {
      console.warn(`WARN: ${w}`);
    }
  }
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
