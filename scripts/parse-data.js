'use strict';

const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');
const { parse: parseHtml } = require('node-html-parser');
const WordExtractor = require('word-extractor');
const { PNG } = require('pngjs');

const ROOT_DIR = path.resolve(__dirname, '..');
const RESOURCES_DIR = path.join(ROOT_DIR, 'data', 'resources');
const OUTPUT_FILE = path.join(ROOT_DIR, 'js', 'data-resources.js');
const IMAGES_OUT_DIR = path.join(ROOT_DIR, 'dev', 'resource-images');

const SUPPORTED_EXTENSIONS = new Set(['.docx', '.doc', '.pdf']);
const MIN_PDF_TEXT_LENGTH = 50;
const MIN_IMAGE_DIMENSION = 24;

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

function extractCellText(cellNode) {
  const paragraphs = cellNode.querySelectorAll('p, li');
  if (paragraphs.length > 0) {
    const parts = paragraphs
      .map((p) => normalizeInline(p.textContent))
      .filter(Boolean);
    if (parts.length > 0) return parts.join('\n');
  }
  return normalizeInline(cellNode.textContent);
}

function extractTableBlock(tableNode) {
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
    const row = cells.map((c) => extractCellText(c));
    if (row.some((cell) => cell.length > 0)) {
      rawRows.push(row);
    }
  }

  if (rawRows.length === 0) return null;

  let headers = [];
  let rows = rawRows;

  if (firstRowHasTh && rawRows.length > 1) {
    headers = rawRows[0];
    rows = rawRows.slice(1);
  }

  return { type: 'table', headers, rows };
}

function htmlToBlocks(html) {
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
    } else if (tag === 'p') {
      const text = normalizeInline(node.textContent);
      if (!text) continue;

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
    } else if (tag === 'ul' || tag === 'ol') {
      const items = extractListItems(node);
      if (items.length > 0) {
        blocks.push({ type: 'list', ordered: tag === 'ol', items });
      }
    } else if (tag === 'table') {
      const table = extractTableBlock(node);
      if (table) blocks.push(table);
    } else {
      const text = normalizeInline(node.textContent);
      if (text) blocks.push({ type: 'paragraph', text });
    }
  }

  return blocks;
}

async function parseDocx(filePath, docId) {
  let imageCounter = 0;
  const docImgDir = path.join(IMAGES_OUT_DIR, docId);
  const warnings = [];

  const result = await mammoth.convertToHtml(
    { path: filePath },
    {
      convertImage: mammoth.images.imgElement(async (image) => {
        const buffer = await image.read();
        imageCounter += 1;
        const ext = MIME_TO_EXT[image.contentType] || 'bin';
        fs.mkdirSync(docImgDir, { recursive: true });
        const imgName = `img-${String(imageCounter).padStart(2, '0')}.${ext}`;
        fs.writeFileSync(path.join(docImgDir, imgName), buffer);
        return { src: '' };
      }),
    }
  );

  const blocks = htmlToBlocks(result.value);
  return { blocks, extractedImageCount: imageCounter, warnings };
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

function encodePdfImageToPng(imgObj) {
  if (!imgObj || !imgObj.data || !imgObj.width || !imgObj.height) return null;
  const { width, height, data } = imgObj;
  if (width < MIN_IMAGE_DIMENSION || height < MIN_IMAGE_DIMENSION) return null;

  const png = new PNG({ width, height });
  const pixelCount = width * height;

  if (data.length === pixelCount * 4) {
    // RGBA
    png.data.set(data);
  } else if (data.length === pixelCount * 3) {
    // RGB -> RGBA
    for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
      png.data[j] = data[i];
      png.data[j + 1] = data[i + 1];
      png.data[j + 2] = data[i + 2];
      png.data[j + 3] = 255;
    }
  } else if (data.length === pixelCount) {
    // 8-bit Grayscale -> RGBA
    for (let i = 0, j = 0; i < data.length; i += 1, j += 4) {
      const v = data[i];
      png.data[j] = v;
      png.data[j + 1] = v;
      png.data[j + 2] = v;
      png.data[j + 3] = 255;
    }
  } else {
    return null;
  }

  return PNG.sync.write(png);
}

let cachedPdfJs = null;
async function loadPdfJs() {
  if (!cachedPdfJs) {
    cachedPdfJs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  }
  return cachedPdfJs;
}

async function parsePdf(filePath, docId) {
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
  const allLines = [];
  let imageCounter = 0;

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

    // Sort top-to-bottom (higher y first in PDF coordinates)
    lineGroups.sort((a, b) => b.y - a.y);

    let prevY = null;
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

      // Insert blank line on larger vertical gap to preserve paragraph breaks
      if (prevY !== null && prevY - group.y > group.maxFontSize * 1.75) {
        allLines.push({ text: '', fontSize: 0 });
      }

      allLines.push({ text: cleaned, fontSize: group.maxFontSize });
      prevY = group.y;
    }

    // Separate pages with a paragraph break
    allLines.push({ text: '', fontSize: 0 });

    // 2. Extract embedded images via operator list
    const opList = await page.getOperatorList();
    const seenOnPage = new Set();
    const { OPS } = pdfjsLib;

    for (let i = 0; i < opList.fnArray.length; i++) {
      const fn = opList.fnArray[i];
      const args = opList.argsArray[i];

      let imgObj = null;
      if (fn === OPS.paintImageXObject || fn === OPS.paintJpegXObject) {
        const imgName = args[0];
        if (!imgName || seenOnPage.has(imgName)) continue;
        seenOnPage.add(imgName);
        imgObj = getPdfObject(page, imgName);
      } else if (fn === OPS.paintInlineImageXObject) {
        imgObj = args[0];
      }

      if (imgObj) {
        const pngBuffer = encodePdfImageToPng(imgObj);
        if (pngBuffer) {
          imageCounter += 1;
          fs.mkdirSync(docImgDir, { recursive: true });
          const imgFile = `page-${String(pageNum).padStart(2, '0')}-img-${String(imageCounter).padStart(2, '0')}.png`;
          fs.writeFileSync(path.join(docImgDir, imgFile), pngBuffer);
        }
      }
    }

    page.cleanup();
  }

  await loadingTask.destroy();

  // Compute median body font size to identify headings cleanly
  const fontSizes = allLines
    .filter((l) => l.text.length > 0 && l.fontSize > 0)
    .map((l) => l.fontSize)
    .sort((a, b) => a - b);
  const medianFontSize = fontSizes.length > 0 ? fontSizes[Math.floor(fontSizes.length / 2)] : 11;

  // Convert lines into structured blocks (headings, lists, paragraphs)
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

  for (const lineObj of allLines) {
    const line = lineObj.text;
    if (!line) {
      flushPara();
      flushList();
      continue;
    }

    const isHeading =
      lineObj.fontSize >= medianFontSize * 1.25 &&
      line.length <= 100 &&
      !/[.!?]$/.test(line);

    if (isHeading) {
      flushPara();
      flushList();
      const level = lineObj.fontSize >= medianFontSize * 1.6 ? 1 : 2;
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
      // Continuation of a hyphenated wrapped list item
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

  const documents = [];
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

    try {
      let parsed;
      if (ext === '.docx') {
        parsed = await parseDocx(filePath, id);
      } else if (ext === '.doc') {
        parsed = await parseDoc(filePath);
      } else if (ext === '.pdf') {
        parsed = await parsePdf(filePath, id);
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
  console.log(`Images extracted : ${output.stats.totalExtractedImages} -> dev/resource-images/`);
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
