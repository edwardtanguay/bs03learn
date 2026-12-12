// Curated BS03 Learn exam preparation content (German, Du-Form, generic UI).
// Stored separately from js/data-resources.js so `npm run pd` never overwrites it.
window.BS03_LEARNING = {
  meta: {
    school: "BS03 Hamburg",
    program: "Ausbildung Köchin / Koch (2. Lehrjahr)",
    examTitle: "Lernfeld-Klausur",
    version: "1.0.0"
  },

  topics: [
    {
      id: "fisch",
      title: "Fisch",
      subtitle: "Lachs, Zander & Scholle: Frische, Hygiene, Warenkunde, Zubereitung und Nachhaltigkeit",
      image: "assets/images/fisch.jpg",
      imageAlt: "Frisches Lachsfilet und Plattfisch auf Eis über dunklem Schiefer",
      estimatedMinutes: 35,
      keyNumbers: [
        { label: "Fettgehalt Lachs", value: "10–15 %" },
        { label: "Fettgehalt Zander / Scholle", value: "1–2 % / ca. 2 g/100 g" },
        { label: "Parasiten abtöten (Rohverzehr)", value: "mind. -20 °C" },
        { label: "HACCP-Brett Fisch", value: "Blau" },
        { label: "FCR-Wert Lachs", value: "ca. 1,2" },
        { label: "DGE-Empfehlung", value: "1–2 Portionen / Woche" },
        { label: "Beste Schollen-Saison", value: "Aug.–Sept. (ab Juni)" }
      ],
      summary: {
        intro: "Im Themenfeld Fisch stehen Lachs (LF 2.8 Warenkorb 1) und Scholle (Warenkorb 2) im Mittelpunkt. Klausurrelevant sind vor allem Frischemerkmale, HACCP-Hygiene, die Abgrenzung von Lachs, Zander und anderen Plattfischen, klassische Zubereitungen sowie Nachhaltigkeit (MSC/ASC, Fangmethoden, Maischolle).",
        sections: [
          {
            heading: "1. Lachs: Zubereitung, Farce & Fischfond",
            bullets: [
              "Lachs ist vielseitig: braten, grillen, pochieren, dämpfen, im Ofen backen, Sous-vide, räuchern oder beizen. Wegen seines empfindlichen Eiweißes nicht zu lange garen, sonst wird er trocken.",
              "Räucherlachs vs. Graved Lachs: Räucherlachs wird gesalzen und kalt oder heiß geräuchert (Rauchgeschmack, feste Konsistenz). Graved Lachs wird ohne Hitze mit Salz, Zucker und Dill gebeizt (frisch-würzig, weichere Konsistenz).",
              "Lachsfarce: Fein zerkleinerter Lachs + Sahne (+ häufig Eiweiß). Alle Zutaten müssen dauerhaft sehr kalt sein — wird die Masse beim Kuttern zu warm, gerinnt das Eiweiß und die Farce wird körnig oder trennt sich.",
              "Kein klassischer Fischfond aus Lachsgräten! Lachs ist zu fettreich — das Fett trübt den Fond und entwickelt bei längerem Kochen einen tranigen Geschmack. Für klaren Fischfond eignen sich magere Weißfische (Kabeljau, Scholle, Steinbutt, Zander)."
            ]
          },
          {
            heading: "2. Hygiene, Frischeprüfung & Verderb",
            bullets: [
              "Frischemerkmale ganzer Fisch: klare, glänzende Augen; kräftig rote, feuchte Kiemen; glänzende Haut; festsitzende Schuppen; elastisches Fleisch (Fingerdruck-Delle verschwindet sofort); Geruch nach Meer/Algen (nicht fischig).",
              "HACCP-Farbcode: Beim Filetieren von Lachs ausschließlich das blaue Schneidbrett verwenden, um Kreuzkontaminationen zu vermeiden.",
              "Keime & Parasiten: Listerien, Verderbniserreger (Pseudomonaden) und Fadenwürmer (Nematoden). Fisch für den Rohverzehr wird bei mindestens -20 °C tiefgefroren, um Parasiten abzutöten (dient der Lebensmittelsicherheit, nicht der Frische).",
              "„Sushiqualität“ ist rechtlich nicht geschützt — beschreibt aber hohe Frische, lückenlose Kühlkette, hygienische Verarbeitung und Parasitenkontrolle.",
              "Warum Fisch schneller verdirbt als Fleisch: hoher Wassergehalt, schnelle enzymatische Abbauprozesse, lockeres Bindegewebe, schnelle Fettoxidation und natürliche Keimbelastung auf Haut und Kiemen."
            ]
          },
          {
            heading: "3. Klassifizierung, Ernährung & Lachs vs. Zander",
            bullets: [
              "Lachs ist: Wanderfisch (schlüpft im Süßwasser, wächst im Meer, laicht im Geburtsfluss), Salmonide/Lachsfisch (typisch: kleine Fettflosse zwischen Rücken- und Schwanzflosse; verwandt mit Forelle, Meerforelle, Saibling), Raubfisch (Carotinoide aus Krebstieren färben das Fleisch rosa-rot) und hochwertiger Speisefisch (früher Luxus-Edelfisch, heute ganzjährig durch Zucht verfügbar).",
              "Ernährung: Hochwertiges Eiweiß (alle essenziellen Aminosäuren), reich an Omega-3-Fettsäuren (Herz, Gehirn, Nervensystem), Vitamin D, Vitamin B12, Jod und Selen. Mikroplastik sitzt überwiegend im Verdauungstrakt, nicht im Muskelfleisch — gesundheitlicher Nutzen überwiegt."
            ],
            table: {
              headers: ["Kriterium", "Lachs", "Zander"],
              rows: [
                ["Familie", "Salmoniden (Lachsfische)", "Barschartige"],
                ["Fettgehalt", "10–15 % (fettreich, bleibt saftig)", "1–2 % (mager, trocknet schneller aus)"],
                ["Merkmale", "Rosa-orangefarbenes Fleisch, Fettflosse", "Weißes Fleisch, länglicher Körper, 2 getrennte Rückenflossen"],
                ["Lebensraum", "Wanderfisch (Süßwasser ↔ Meer)", "Süß- oder Brackwasser"],
                ["Küche", "Fast alle Arten inkl. Räuchern, Beizen, Rohverzehr", "Braten, Dünsten, Pochieren, Dämpfen, Farce"]
              ]
            }
          },
          {
            heading: "4. Wildfang, Aquakultur & Siegel",
            bullets: [
              "Aquakultur Pro: gleichmäßige Versorgung, Entlastung der Wildbestände, sehr gute Futterverwertung (FCR ca. 1,2 = 1,2 kg Futter für 1 kg Lachs).",
              "Aquakultur Contra: hohe Besatzdichte begünstigt Krankheiten/Lachsläuse, Medikamenteneinsatz, Gewässerbelastung durch Futterreste/Ausscheidungen, entkommene Zuchtfische (z. B. Kritik an Anlagen vor Chile).",
              "Wildfang-Fangmethoden: Selektiv & schonend = Handleinenfang, Fischfallen, Ringwadennetze. Problematisch (hoher Beifang) = Kiemennetze und Schleppnetze.",
              "Siegel: MSC = nachhaltiger Wildfang; ASC = verantwortungsvolle Aquakultur."
            ]
          },
          {
            heading: "5. Scholle (Goldbutt) & andere Plattfische",
            bullets: [
              "Lebensweise: Plattfisch/Bodenfisch auf Sand- und Schlickböden (100–200 m Tiefe, Mittelmeer bis 400 m), tagsüber eingegraben, nachtaktiv (Würmer, Muscheln, Schnecken, Krebse). 40–70 cm, bis 45 Jahre.",
              "Erkennungsmerkmal: Braune/graubraune Oberseite mit rötlich-orangefarbenen Punkten („Goldbutt“), weiße Unterseite, Augen auf der rechten Körperseite.",
              "Nährwert: Fettarm (ca. 2 g Fett, ca. 17 g Eiweiß pro 100 g), weißes, zartes Fleisch.",
              "Haut abziehen: Bei Scholle und Rotzunge vom Kopf zum Schwanz — bei Seezunge dagegen vom Schwanz zum Kopf!",
              "Klassische Gerichte: Finkenwerder Art (Speck, Zwiebeln, Petersilie), Büsumer Art (Nordseekrabben), Husumer Art (Krabben + Speck), Müllerin Art (mehliert, braune Butter, Zitrone, Petersilie), Pariser Art (durch verquirltes Ei gezogen), Orly (Bierteig, frittiert, Tomatensauce), Schollenröllchen mit Farce.",
              "Nachhaltigkeit & Maischolle: Baumkurren (Schleppnetze) schädigen den Meeresboden. Maischollen sind nach der Laichzeit (Jan.–April) oft geschwächt und wässrig — besser ab Juni, beste Qualität im August und September."
            ],
            table: {
              headers: ["Plattfisch", "Typisches Merkmal / Küche"],
              rows: [
                ["Scholle (Goldbutt)", "Rötlich-orange Punkte, Augen rechts, zart & mager"],
                ["Flunder", "Ähnlich wie Scholle, aber ohne rote Punkte; Fleisch etwas weniger fein"],
                ["Heilbutt", "Deutlich größer und fettreicher, dickes Fleisch (Filet/Steak)"],
                ["Seezunge", "Länglicher Körper, sehr edel, festes Fleisch; Haut von Schwanz → Kopf abziehen"],
                ["Rotzunge", "Günstigere Alternative zur Seezunge, etwas weicheres Fleisch"],
                ["Steinbutt", "Rundlicher Körper mit knöchernen Höckern, sehr fest & aromatisch"]
              ]
            }
          }
        ],
        examTraps: [
          {
            title: "Klare Lachssuppe aus Lachsgräten?",
            explanation: "Falsch! Lachsgräten sind zu fettreich — der Fond wird trüb und schmeckt bei längerem Kochen tranig. Lieber andere Lachsgerichte anbieten oder Fond aus magerem Weißfisch ziehen."
          },
          {
            title: "MSC vs. ASC verwechseln",
            explanation: "Eselsbrücke: ASC beginnt mit A wie Aquakultur. MSC steht für Marine Stewardship Council = Wildfang."
          },
          {
            title: "Maischolle als Top-Delikatesse?",
            explanation: "Mythos! Im Mai sind Schollen nach der Laichzeit (Jan.–April) geschwächt und wässriger. Beste Fleischqualität erst im August und September."
          },
          {
            title: "Haut abziehen: Scholle vs. Seezunge",
            explanation: "Scholle & Rotzunge: vom Kopf zum Schwanz. Seezunge: vom Schwanz zum Kopf."
          }
        ]
      }
    },

    {
      id: "fleisch",
      title: "Fleisch",
      subtitle: "Rindfleisch & Rumpsteak, Garstufen, Fleischreifung sowie Schweinenacken & Teilstücke",
      image: "assets/images/fleisch.jpg",
      imageAlt: "Marmoriertes Rumpsteak und Schweinenacken auf dunklem Holzbrett mit Rosmarin",
      estimatedMinutes: 35,
      keyNumbers: [
        { label: "Kollagen → Gelatine", value: "ab ca. 60 °C" },
        { label: "Maillard-Reaktion", value: "ab ca. 140 °C" },
        { label: "Steak À point (Medium)", value: "ca. 57 °C" },
        { label: "Ruhezeit nach Braten", value: "3–5 Min." },
        { label: "Steak vorab temperieren", value: "20–30 Min." },
        { label: "Schlachtalter Schwein", value: "6–10 Monate" },
        { label: "DGE Fleisch & Wurst", value: "max. 300–600 g / Woche" }
      ],
      summary: {
        intro: "Das Themenfeld Fleisch deckt LF 2.7 ab: Warenkorb 1 (Rumpsteak & Rindfleisch) und Warenkorb 2 (Schweinenacken & Schweinefleisch). Wichtig sind Muskelaufbau (Kollagen, Marmorierung), Steak-Garstufen mit Kerntemperaturen, Zuschnitte des Rinderrückens, Reifeverfahren sowie die richtige Verwendung von Schweineteilstücken.",
        sections: [
          {
            heading: "1. Aufbau des Fleisches, Marmorierung & Kollagen",
            bullets: [
              "Fleisch = essbare Muskulatur (Wasser, Eiweiß, Fett, Mineralstoffe, Vitamine). Muskelfasern bilden Muskelbündel, umhüllt von Bindegewebe.",
              "Zartheit hängt ab von: Alter des Tieres (jung = zarter), Menge/Art des Bindegewebes, Beanspruchung des Muskels (wenig beansprucht = zarter) und Fettgehalt.",
              "Intramuskuläres Fett (Marmorierung): Feine Fettäderchen im Muskel — schmilzt beim Garen, sorgt für Saftigkeit, Aroma und Zartheit.",
              "Intermuskuläres Fett: Sichtbare Fettschichten zwischen Muskelgruppen (lässt sich vorab oder auf dem Teller entfernen).",
              "Kollagen (Bindegewebe): Macht Fleisch bei kurzer Garzeit zäh, wandelt sich aber bei langem Schmoren/Kochen ab ca. 60 °C in Gelatine um → Fleisch wird zart und saftig (ideal für Schulter, Brust, Wade, Nacken)."
            ]
          },
          {
            heading: "2. Rinderrücken, Zuschnitte & perfektes Rumpsteak",
            bullets: [
              "Rumpsteak stammt aus dem flachen Roastbeef (hinterer Rücken) mit typischem einseitigem Fettrand (Dicke: ca. 2,5–4 cm).",
              "Weitere Rücken-Zuschnitte: Hochrippe → Rib-Eye / Entrecôte (typisches Fettauge), Rinderkotelett. Flaches Roastbeef → Rumpsteak, T-Bone-Steak (kleiner Filetanteil), Porterhouse-Steak (großer Filetanteil). Filet (zartestes Stück) → Filetspitze, Mignon, Tournedo, Filetsteak, Chateaubriand, Filetkopf.",
              "Schneiden: Steaks immer quer zur Muskelfaser schneiden (verkürzt Fasern → zarter).",
              "Fettrand am Rumpsteak belassen (Aroma, Schutz vor Austrocknen) und alle 2–3 cm einschneiden, damit sich das Steak in der Hitze nicht wölbt.",
              "Perfektes Braten: 20–30 Min. vorher aus der Kühlung nehmen → trocken tupfen → in sehr heißer Pfanne/Grill anbraten (Maillard-Reaktion ab ca. 140 °C: Eiweiß + Zucker bilden Kruste & Röstaromen) → Salz kurz vorher oder danach, Pfeffer erst nach dem Braten (sonst bitter!) → 3–5 Min. ruhen lassen.",
              "Braten vs. Grillen: Braten = direkte Kontaktwärme; Grillen = überwiegend Strahlungswärme.",
              "Steak Strindberg: Mit Senf bestrichen, in fein gehackten Zwiebeln gewendet, durch verquirltes Ei gezogen, in Butter gebraten."
            ],
            table: {
              headers: ["Deutsch", "Englisch", "Französisch", "Kerntemperatur"],
              rows: [
                ["Blau / nahezu roh", "Rare", "Bleu", "ca. 45 °C"],
                ["Englisch", "Medium Rare", "Saignant", "ca. 50 °C"],
                ["Rosa auf den Punkt", "Medium", "À point", "ca. 57 °C"],
                ["Fast durchgebraten", "Medium Well", "Puits moyen", "ca. 62 °C"],
                ["Durchgebraten", "Well Done", "Bien cuit", "mind. 75 °C"]
              ]
            }
          },
          {
            heading: "3. Rindfleisch-Einkauf: Rassen, Reifung, Kategorien",
            bullets: [
              "Kalb: bis ca. 8 Monate (150–200 kg), hell, feinfasrig, sehr zart. Jungrind/Rind: 300–500 kg, dunkler, kräftiger.",
              "Rassen: Milchrassen (Holstein-Friesian = mager, günstiger), Fleischrassen (Angus, Hereford = gute Marmorierung), Wagyu (extrem marmoriert, sehr teuer).",
              "Kategorien: Färsen (weiblich, nicht gekalbt) & Ochsen (kastriert) = ideal für hochwertige Steaks (feine Marmorierung, zart, aromatisch). Jungbullen = eher mager. Kuhfleisch = besonders nach Trockenreifung aromatisch.",
              "Reifung: Wet Aging (Vakuumreifung im Beutel = wirtschaftlich, zart, mild) vs. Dry Aging (offen an der Luft über Wochen = intensives Aroma, hoher Gewichtsverlust → deutlich teurer).",
              "Nährstoffe & Ökologie: Hochwertiges Eiweiß, Eisen, Zink, Vitamin B12. Hoher Flächen-/Wasserbedarf und Methanemissionen; extensive Weidehaltung nutzt jedoch Grünland und pflegt Landschaften."
            ]
          },
          {
            heading: "4. Schweinenacken (Kamm) & Schweinefleisch allgemein",
            bullets: [
              "Schweinenacken (Kamm): Vorderer Rückenbereich zwischen Kopf und Rücken; kräftig durchwachsen mit Fettadern und viel Bindegewebe (stark beanspruchte Muskulatur).",
              "6 Top-Verwendungen für Schweinenacken: 1. Schweinebraten (Ofen, z. B. mit Klößen, Rotkohl, Malzbiersauce), 2. Kasslernacken (gepökelt & leicht geräuchert, zu Grünkohl), 3. Pulled Pork (Low & Slow, mit Coleslaw/Buns), 4. Nackensteaks vom Grill (mariniert), 5. Gulasch/Ragout (gewürfelt & geschmort), 6. Sauerfleisch (gegart, in Essig-Gelee, mit Bratkartoffeln & Remoulade).",
              "Warum NICHT für Schnitzel? Zu viel Fett und Bindegewebe → wirkt beim Kurzbraten grob und schwer. Schnitzel gehören aus Oberschale oder Unterschale (Original Wiener Schnitzel = ausschließlich Kalbsoberschale; Schwein = „Wiener Art“).",
              "Steckbrief Schwein: Alter 6–10 Monate (Spanferkel max. 6 Wochen); mittel- bis hellrote Farbe (nicht blass & wässrig = PSE-Fleischfehler); mild-aromatisch, preisgünstig.",
              "Religiöse/gesundheitliche Hinweise: Im Islam und Judentum ist Schweinefleisch verboten. DGE empfiehlt max. 300–600 g Fleisch und Wurstwaren pro Woche."
            ],
            table: {
              headers: ["Teilstück Schwein", "Verwendung / Gerichte", "Typische Garverfahren"],
              rows: [
                ["Keule (Schinken)", "Schinken, Schnitzel (Ober-/Unterschale)", "Kurzbraten, Braten, Pökeln"],
                ["Filet", "Schweinemedaillons, Filet (magerstes Stück)", "Kurzbraten, Niedrigtemperatur"],
                ["Rücken (Kotelett)", "Koteletts, Lachsschinken", "Braten, Grillen"],
                ["Nacken (Kamm)", "Braten, Kassler, Pulled Pork, Nackensteak, Gulasch", "Schmoren, Braten, Grillen, Kochen"],
                ["Schulter / Bug", "Ragout, Farcen, fränkisches Schäufele", "Schmoren, Braten, Kochen"],
                ["Haxe", "Eisbein (gepökelt & gekocht), Grillhaxe (knusprig)", "Kochen, Braten, Grillen"]
              ]
            }
          }
        ],
        examTraps: [
          {
            title: "Pfeffer vor dem scharfen Anbraten?",
            explanation: "Besser erst nach dem Braten pfeffern! Bei hohen Brattemperaturen verbrennt Pfeffer und wird bitter."
          },
          {
            title: "T-Bone vs. Porterhouse",
            explanation: "Beide enthalten Roastbeef + Filet am T-förmigen Knochen — das Porterhouse-Steak hat den deutlich größeren Filetanteil."
          },
          {
            title: "Wiener Schnitzel vs. Schnitzel Wiener Art",
            explanation: "Original Wiener Schnitzel = ausschließlich aus der Kalbsoberschale. Aus Schweinefleisch heißt es „Schnitzel Wiener Art“."
          },
          {
            title: "PSE-Fleischfehler beim Schwein",
            explanation: "PSE (Pale, Soft, Exudative) = blass, weich und wässrig. Gutes Schweinefleisch ist mittel- bis hellrot, nicht wässrig."
          }
        ]
      }
    },

    {
      id: "saucen-fonds",
      title: "Saucen & Fonds",
      subtitle: "Weiße & braune Grundsaucen, Grand Jus, Demiglace, aufgeschlagene Buttersaucen & kalte Saucen",
      image: "assets/images/saucen-fonds.jpg",
      imageAlt: "Kupferkasserolle mit glänzender Sauce Hollandaise und dunkler Demiglace",
      estimatedMinutes: 40,
      keyNumbers: [
        { label: "Auskochen Roux-Saucen", value: "mind. 30 Min." },
        { label: "Mirepoix-Verhältnis", value: "2/3 Zwiebeln, 1/3 Sellerie & Karotten" },
        { label: "Grand Jus Kochzeit", value: "ca. 3–4 Std." },
        { label: "Ofen Knochen rösten", value: "180 °C" },
        { label: "Liaison (Verhältnis)", value: "3 Eigelb / ¼ l Sahne" },
        { label: "Mayonnaise (10 Pers.)", value: "3–4 Eigelb / ½ l Öl" }
      ],
      summary: {
        intro: "Grundsaucen sind lagerfähige Zwischenprodukte für einen zügigen À-la-carte- und Bankett-Service. Die Klausur prüft vor allem die genaue Schrittfolge (Weiße Grundsaucen, Demiglace, Hollandaise), Begründungen für Arbeitsschritte, Fehlerursachen, Rettungsmethoden sowie klassische Ableitungen.",
        sections: [
          {
            heading: "1. Weiße Grundsaucen: Velouté & Béchamel",
            bullets: [
              "3 Kernphasen: 1. Helle Roux (Mehlschwitze) herstellen (Bindung) → 2. Flüssigkeit (Fonds blanc oder Milch) aufgießen (Geschmack & Volumen) → 3. Mindestens 30 Min. auskochen (Mehlgeschmack verschwindet, Stärke verkleistert vollständig) und passieren.",
              "Richtige Reihenfolge (8 Schritte): 1. Butter erhitzen → 2. Mehl hinzugeben → 3. Hell anschwitzen → 4. Mehlschwitze abkühlen lassen → 5. Heiße Brühe/Milch auffüllen → 6. Mit Schneebesen glattrühren → 7. Etwa 30 Minuten auskochen → 8. Passieren.",
              "Velouté (Samtsauce) = Helle Grundbrühe (Fond blanc: Fisch, Kalb, Geflügel, Gemüse) + helle Roux. Daraus entstehen: Fischvelouté → Weißweinsauce (Sauce vin blanc); Kalbsvelouté → Deutsche Sauce (Sauce allemande, mit Liaison); Geflügelvelouté → Geflügelrahmsauce (Sauce suprême).",
              "Béchamel = Helle Roux (60/80) + Milch (kochend vermindert Anbrennen) oder 50/50 Milch & Fond + Gewürze (Salz, weißer Pfeffer, Muskat, Lorbeer, evtl. Nelke). Nur mit Milch (+ Zwiebeln/Kochschinken), wenn das Gericht keinen verwertbaren Fond ergibt (z. B. Senfeiern, Rahmspinat). Ableitungen: Mornaysauce (Liaison + geriebener Käse), Wildrahmsauce (reduzierter brauner Wildfond + Sahne), Weiße Zwiebelsauce (Zwiebelpüree + Sahne)."
            ],
            table: {
              headers: ["Fehler bei weißer Sauce", "Mögliche Ursachen"],
              rows: [
                ["Unsaubere Farbe / dunkle Punkte", "Roux zu heiß/lang angeschwitzt, dunkle Gewürze (schwarzer Pfeffer), Milch/Fond angebrannt, zu wenig gerührt"],
                ["Klumpen", "Zu wenig gerührt beim Aufgießen, zu schnell aufgegossen, Sauce nicht passiert"],
                ["Zäh / zu dick", "Falsches Verhältnis Roux zu Flüssigkeit, zu lange gekocht/einreduziert"]
              ]
            }
          },
          {
            heading: "2. Braune Grundsaucen: Grand Jus & Demiglace",
            bullets: [
              "Grand Jus (1 l): 1 kg Kalbsknochen (Rücken/Rippe) & Parüren, 150 g Mirepoix (25 g Sellerie, 25 g Karotten, 100 g Zwiebeln = 1/3 : 2/3), 50–60 g Bratfett, Gewürzbeutel (weiße Pfefferkörner, Lorbeer, Thymian), Salz.",
              "Zwiebeln getrennt vom restlichen Mirepoix aufbewahren und später zugeben, da sie schneller verbrennen/bitter werden!",
              "Glacieren: Mehrmals (3–4×) mit wenig Wasser/Nachbrühe ablöschen und wieder einkochen — löst den Bratsatz und intensiviert Farbe & Röstaroma.",
              "3–4 Stunden simmern lassen, regelmäßig degraissieren (entfetten), abschäumen und Topfränder säubern.",
              "Demiglace (Braune Kraftsauce): Kräftiger als Grand Jus durch zusätzliche Zutaten (Tomatenmark, Weißwein, Speckschwarte, Rinder-/Roastbeefknochen, Knoblauch, schwarzer Pfeffer, Piment, Mehl/braune Roux) und Auffüllen mit braunem Fond.",
              "Schrittfolge Demiglace: 1. Fett erhitzen → 2. Gehackte Knochen stark anbraten/bräunen → 3. Mirepoix anbraten → 4. Tomatenmark mitschwitzen → 5. Ansatz mit Mehl bestäuben & durchrösten → 6. Mehrmals ablöschen & glacieren → 7. Mit Brühe auffüllen & glattrühren → 8. Würzstoffe beifügen → 9. Grundsauce auskochen → 10. Passieren und entfetten.",
              "Demiglace-Ableitungen: Madeirasauce (Karamell, Speck, Schalotten, Madeira → Geflügelleber, Tournedos Rossini, Filet Wellington); Burgundersauce (Burgunder → Schinken, Kasseler); Sauce Bordelaise (Pfeffer, Schalotten, Thymian, roter Bordeaux → Entrecôte, Rumpsteak, Roastbeef); Sauce Robert (Zwiebel-Weißweinreduktion, Senf, Butterflocken → Schweinekotelett)."
            ]
          },
          {
            heading: "3. Aufgeschlagene Buttersaucen (Hollandaise & Béarnaise)",
            bullets: [
              "Prinzip: Warme Emulsion durch Warmaufschlagen von Eigelb + Reduktion über dem Wasserbad (zur Rose) und langsames Einschlagen warmer, geklärter Butter.",
              "Hollandaise-Reduktion: Essig, Wasser, weiße Pfefferkörner, Schalotten (+ Salz, Cayenne, Zitronensaft). Verwendung: Spargel, Gemüse, Fisch, Eier.",
              "Béarnaise-Reduktion: Essig, Weißwein, weiße Pfefferkörner, Schalotten, Estragon, Kerbel (+ gehackter Estragon/Kerbel, Fleischextrakt). Verwendung: gegrilltes/gebratenes Fleisch & Fisch.",
              "Warum eine Reduktion? Konzentriert Säure und Aromen auf wenig Flüssigkeit — das Eigelb braucht Säure und Flüssigkeit zum Emulgieren, darf aber nicht verwässert werden.",
              "Warum Butter anfangs nur tröpfchenweise/in kleinen Mengen zugeben? Das Lecithin im Eigelb muss die Fetttröpfchen erst umschließen können; zu viel Fett auf einmal bricht die Emulsion.",
              "Warum NICHT direkt auf der Herdplatte warmhalten? Über ca. 65–70 °C gerinnt das Eigelb und die Sauce scheidet sich (max. ca. 55–60 °C im Wasserbad/Wärmebrücke).",
              "Geronnene Hollandaise retten: 1. Beginnt sie zu trennen → sofort vom Herd nehmen, 1–2 EL kaltes Wasser oder Eiswürfel kräftig unterschlagen. 2. Bereits geronnen → neues Eigelb (oder 1 EL Wasser) in frischer Schüssel warm aufschlagen und die geronnene Sauce langsam tröpfchenweise wieder einrühren.",
              "Ableitungen: Malteser Sauce (Blutorangensaft → Spargel), Choron-Sauce (Béarnaise + Tomatenpüree → Tournedos Choron), Cédar-Sauce (Zitrone, Champignonfond, Geflügeljus)."
            ]
          },
          {
            heading: "4. Kalte Saucen: Mayonnaise & Cumberlandsauce",
            bullets: [
              "Mayonnaise (10 Pers.): 3–4 Eigelb, ½ l Öl, etwas Senf, Essig, Salz, Zitrone, etwas Wasser, weißer Pfeffer. Alle Zutaten (besonders das Öl!) auf Zimmertemperatur bringen; Öl tröpfchenweise einschlagen.",
              "Warnzeichen beim Aufschlagen: Starkes Glänzen zeigt an, dass die Emulsion instabil wird („droht abzuhauen“).",
              "Ableitungen der Mayonnaise: Mayonnaisensauce (mit Wasser schlank gerührt), Tiroler Sauce (Chilisauce + Tomatenconcassée), Grüne Sauce (Spinatmatte + Petersilie, Kerbel, Estragon, Sauerampfer), Remouladensauce (Gewürzgurken, Kräuter, Sardellen, Kapern, Senf), Tatarensauce (gehacktes Ei, Schnittlauch, Zitrone, Senf), Cocktailsauce (Chilisauce/Ketchup, Weinbrand, Orangensaft/Zitrone, Meerrettich, Tabasco).",
              "Cumberlandsauce (kalte Besonderheit ohne Mayonnaise): Johannisbeergelee, blanchierte Zitronen-/Orangenschalen-Julienne in Rotwein, Orangensaft, Meerrettich, Senfpulver, Cayenne, Salz → zu kaltem Wildbraten, Wildpastete, Filet Wellington."
            ]
          }
        ],
        examTraps: [
          {
            title: "Hollandaise vs. Béarnaise",
            explanation: "Gleiche Technik, aber unterschiedliche Reduktion! Béarnaise enthält zusätzlich Estragon und Kerbel (und Weißwein) statt nur Essig/Wasser/Schalotten/Pfeffer."
          },
          {
            title: "Zwiebeln beim Mirepoix für Grand Jus",
            explanation: "Zwiebeln immer getrennt aufbewahren und später zugeben — sie enthalten mehr Zucker und verbrennen schneller als Karotten und Sellerie."
          },
          {
            title: "Roux + Flüssigkeit Temperaturregel",
            explanation: "Abgekühlte Roux mit heißer Flüssigkeit aufgießen (oder heiße Roux mit kalter Flüssigkeit) und kräftig rühren — so entstehen keine Klumpen."
          },
          {
            title: "Liaison darf nicht mehr kochen!",
            explanation: "Nach dem Legieren mit Liaison (3 Eigelb + ¼ l Sahne) darf die Sauce nicht mehr kochen, sonst gerinnt das Eigelb."
          }
        ]
      }
    },

    {
      id: "fachrechnen",
      title: "Fachrechnen",
      subtitle: "Materialverlust- & Garverlustberechnung, Portionen-Kalkulation und Mehrwertsteuer (7 % / 19 %)",
      image: "assets/images/fachrechnen.jpg",
      imageAlt: "Digitale Küchenwaage mit Notizbuch und abgewogenen Zutaten auf dunklem Schiefer",
      estimatedMinutes: 30,
      keyNumbers: [
        { label: "Rohmenge entspricht immer", value: "100 %" },
        { label: "Nettopreis entspricht immer", value: "100 %" },
        { label: "Ermäßigte MwSt (Lebensmittel)", value: "7 % (Brutto = 107 %)" },
        { label: "Regel-MwSt (z. B. Getränke)", value: "19 % (Brutto = 119 %)" },
        { label: "Umrechnung Gewicht", value: "1 kg = 1.000 g" }
      ],
      summary: {
        intro: "Beim Fachrechnen in der BS03-Klausur sind zwei Rechenarten sicher zu beherrschen: die Material- und Garverlustberechnung (inkl. Portions- und Bestellmengenkalkulation) sowie die Mehrwertsteuerberechnung (7 % und 19 %). Mit dem Dreisatz und dem festen Tabellenschema vermeidest du typische Prozentfehler.",
        sections: [
          {
            heading: "1. Materialverlust- & Garverlustberechnung",
            bullets: [
              "Wichtigste Grundregel: Die Rohmenge (eingekaufte Menge / Bruttogewicht) entspricht IMMER 100 %!",
              "Grundgleichungen: Rohmenge − Verlust = Reinmenge | Rohmenge − Reinmenge = Verlust | Reinmenge + Verlust = Rohmenge.",
              "Garverlust funktioniert nach exakt demselben Prinzip: Rohmenge − Garverlust = Reinmenge (tellerfertiges Gewicht).",
              "Bestellmenge aus benötigter Reinmenge berechnen: Wenn du z. B. 25 % Verlust hast, entspricht die benötigte Reinmenge 75 % (= 100 % − 25 %). Dann gilt: Rohmenge = (Reinmenge × 100) ÷ 75 — NIEMALS einfach 25 % auf die Reinmenge draufrechnen!",
              "Portionen berechnen: Immer ganze Portionen abrunden! Beispiel: 6,2075 kg ÷ 0,180 kg = 34,48 → es können 34 ganze Portionen ausgegeben werden."
            ],
            table: {
              headers: ["Zeile (festes Schema)", "Gewicht (kg / g)", "Prozent (%)"],
              rows: [
                ["Rohmenge (immer 100 %)", "40,000 kg", "100,00 %"],
                ["− Verlust (Putz-/Parier-/Garverlust)", "9,000 kg", "22,50 %"],
                ["= Reinmenge (verwertbar)", "31,000 kg", "77,50 %"]
              ]
            }
          },
          {
            heading: "2. Mehrwertsteuer (7 % und 19 %)",
            bullets: [
              "Wichtigste Grundregel: Der Nettopreis entspricht IMMER 100 %! Der Bruttopreis entspricht 107 % (bei 7 % MwSt) oder 119 % (bei 19 % MwSt).",
              "Grundgleichung: Bruttopreis − Mehrwertsteuer = Nettopreis (bzw. Nettopreis + MwSt = Bruttopreis).",
              "Von Netto zu Brutto: Brutto = Netto × 1,07 (bei 7 %) bzw. Netto × 1,19 (bei 19 %).",
              "Von Brutto zu Netto (Achtung Klausurfalle!): Netto = Brutto ÷ 1,07 (bei 7 %) bzw. Brutto ÷ 1,19 (bei 19 %). Niemals einfach 7 % oder 19 % vom Bruttopreis abziehen!",
              "MwSt aus Bruttopreis berechnen: MwSt = (Brutto ÷ 107) × 7 bzw. (Brutto ÷ 119) × 19."
            ],
            table: {
              headers: ["Zeile (festes Schema)", "7 % MwSt", "19 % MwSt"],
              rows: [
                ["Bruttopreis", "107 %", "119 %"],
                ["− Mehrwertsteuer", "7 %", "19 %"],
                ["= Nettopreis (immer 100 %)", "100 %", "100 %"]
              ]
            }
          },
          {
            heading: "3. Einheiten sicher umrechnen",
            bullets: [
              "1 kg = 1.000 g | 1 g = 1.000 mg.",
              "Von größer nach kleiner (kg → g): mit 1.000 multiplizieren (× 1.000). Beispiel: 4,5 kg = 4.500 g.",
              "Von kleiner nach größer (g → kg): durch 1.000 dividieren (÷ 1.000). Beispiel: 120 g = 0,120 kg.",
              "Kaufmännisch runden: Geldbeträge auf 2 Nachkommastellen (€), Gewichte in kg meist auf 3 Nachkommastellen (Gramm-genau), Prozente auf 2 Nachkommastellen."
            ]
          }
        ],
        examTraps: [
          {
            title: "Klassiker 1: +25 % statt ÷ 75 % bei Bestellmengen",
            explanation: "Wenn 240 kg geschälte Kartoffeln gebraucht werden und der Putzverlust 25 % beträgt, sind 240 kg = 75 %! Richtig: 240 ÷ 75 × 100 = 320 kg (nicht 240 × 1,25 = 300 kg!)."
          },
          {
            title: "Klassiker 2: −19 % statt ÷ 1,19 bei Brutto → Netto",
            explanation: "Der Bruttopreis ist 119 % (bzw. 107 %), nicht 100 %! Um auf Netto (100 %) zu kommen, immer durch 1,19 (bzw. 1,07) teilen."
          },
          {
            title: "Ganze Portionen abrunden",
            explanation: "Wenn rechnerisch 6,78 Kartoffelpuffer herauskommen, kannst du nur 6 ganze Portionen servieren — niemals aufrunden."
          }
        ]
      }
    }
  ],

  formulas: [
    {
      id: "f-verlust-pct",
      category: "Materialverlust",
      title: "Verlust in % berechnen",
      formula: "Verlust (%) = (Verlustgewicht × 100) ÷ Rohmenge",
      note: "Rohmenge entspricht immer 100 %. Verlust = Rohmenge − Reinmenge.",
      example: "40 kg Roh − 31 kg Rein = 9 kg Verlust → (9 × 100) ÷ 40 = 22,5 %"
    },
    {
      id: "f-reinmenge",
      category: "Materialverlust",
      title: "Reinmenge aus Rohmenge & Verlust %",
      formula: "Reinmenge = Rohmenge × (100 − Verlust %) ÷ 100",
      note: "Gilt identisch für Putzverlust, Parierverlust und Garverlust.",
      example: "1,5 kg Braten bei 5 % Garverlust → 1,5 × 95 ÷ 100 = 1,425 kg"
    },
    {
      id: "f-rohmenge",
      category: "Materialverlust",
      title: "Benötigte Rohmenge (Bestellmenge) aus Reinmenge",
      formula: "Rohmenge = (Reinmenge × 100) ÷ (100 − Verlust %)",
      note: "Achtung: Reinmenge entspricht (100 − Verlust %) %, nicht 100 %!",
      example: "240 kg Reinmenge bei 25 % Verlust → (240 × 100) ÷ 75 = 320 kg"
    },
    {
      id: "f-mwst-brutto",
      category: "Mehrwertsteuer",
      title: "Bruttopreis aus Nettopreis",
      formula: "Brutto = Netto × 1,07 (bei 7 %)  |  Netto × 1,19 (bei 19 %)",
      note: "Nettopreis entspricht immer 100 %.",
      example: "80,50 € Netto (19 %) → 80,50 × 1,19 = 95,80 € Brutto"
    },
    {
      id: "f-mwst-netto",
      category: "Mehrwertsteuer",
      title: "Nettopreis aus Bruttopreis",
      formula: "Netto = Brutto ÷ 1,07 (bei 7 %)  |  Brutto ÷ 1,19 (bei 19 %)",
      note: "Niemals einfach 7 % oder 19 % vom Bruttopreis abziehen!",
      example: "110,25 € Brutto (7 %) → 110,25 ÷ 1,07 = 103,04 € Netto"
    },
    {
      id: "f-mwst-aus-mwst",
      category: "Mehrwertsteuer",
      title: "Netto & Brutto aus bekanntem MwSt-Betrag",
      formula: "Netto = (MwSt ÷ Steuersatz) × 100  |  Brutto = Netto + MwSt",
      note: "Wenn z. B. 7 % = 14,00 € gegeben sind, erst auf 1 % teilen.",
      example: "14,00 € MwSt (7 %) → (14 ÷ 7) × 100 = 200,00 € Netto → 214,00 € Brutto"
    }
  ],

  flashcards: [
    // FISCH (18 cards)
    { id: "fc-f1", topic: "fisch", front: "Warum verwendet man Lachsgräten in der Regel nicht für einen klassischen Fischfond?", back: "Lachs gehört zu den fettreichen Fischen (10–15 % Fett). Das Fett trübt den Fond und entwickelt bei längerem Erhitzen einen unangenehmen, tranigen Geschmack. Besser sind magere Weißfische (Kabeljau, Scholle, Steinbutt, Zander).", hint: "Denk an den Fettgehalt" },
    { id: "fc-f2", topic: "fisch", front: "Worin unterscheiden sich Räucherlachs und Graved Lachs?", back: "Räucherlachs wird gesalzen und kalt oder heiß geräuchert (Rauchgeschmack, feste Konsistenz). Graved Lachs wird ohne Hitze mit Salz, Zucker und Dill gebeizt (frisch-würzig, weichere Konsistenz)." },
    { id: "fc-f3", topic: "fisch", front: "Was ist die wichtigste Voraussetzung bei der Herstellung einer Lachsfarce?", back: "Alle Zutaten (Fisch, Sahne, ggf. Eiweiß) müssen während des gesamten Arbeitsprozesses sehr kalt sein. Wird die Masse beim Kuttern zu warm, gerinnt das Eiweiß — die Farce wird körnig, trocken oder trennt sich." },
    { id: "fc-f4", topic: "fisch", front: "Nenne 5 Frischemerkmale eines ganzen Fisches.", back: "1. Klare, glänzende Augen · 2. Kräftig rote, feuchte Kiemen · 3. Glänzende Haut mit festsitzenden Schuppen · 4. Elastisches Fleisch (Druckdelle verschwindet sofort) · 5. Angenehmer Geruch nach Meer/Algen (nicht stark fischig)." },
    { id: "fc-f5", topic: "fisch", front: "Welche Brettfarbe gilt nach HACCP für Fisch und Meeresfrüchte und warum?", back: "Blau. Die Farbtrennung verhindert Kreuzkontaminationen (Übertragung von Keimen auf andere Lebensmittel)." },
    { id: "fc-f6", topic: "fisch", front: "Bei welcher Temperatur wird Lachs für den Rohverzehr tiefgefroren und warum?", back: "Bei mindestens -20 °C über einen ausreichenden Zeitraum, um mögliche Parasiten (z. B. Fadenwürmer) abzutöten. Es dient der Lebensmittelsicherheit, nicht der Verbesserung der Frische." },
    { id: "fc-f7", topic: "fisch", front: "Ist der Begriff „Sushiqualität“ rechtlich geschützt?", back: "Nein, er ist rechtlich nicht geschützt. Er beschreibt in der Praxis Fisch mit hoher Frische, lückenloser Kühlkette, besonders hygienischer Verarbeitung und Parasitenkontrolle." },
    { id: "fc-f8", topic: "fisch", front: "Warum verdirbt Fisch wesentlich schneller als Fleisch von Säugetieren?", back: "Hoher Wassergehalt (gute Bedingungen für Keime), schnelle enzymatische Abbauprozesse, lockeres Bindegewebe, schnelle Oxidation der empfindlichen Fette und natürliche Keimbelastung auf Haut und Kiemen." },
    { id: "fc-f9", topic: "fisch", front: "Woran erkennt man Fische aus der Familie der Salmoniden (Lachsfische)?", back: "An einer kleinen Fettflosse zwischen Rücken- und Schwanzflosse. Zur Familie zählen Lachs, Forelle, Meerforelle und Saibling." },
    { id: "fc-f10", topic: "fisch", front: "Woher bekommt das Lachsfleisch seine typische rosa bis rote Farbe?", back: "Durch Carotinoide aus den Krebstieren (z. B. Garnelen), die der Lachs als Raubfisch im Meer frisst." },
    { id: "fc-f11", topic: "fisch", front: "Vergleiche Lachs und Zander anhand von Familie, Fettgehalt und Lebensraum.", back: "Lachs: Salmonide, 10–15 % Fett, Wanderfisch (Süßwasser ↔ Meer). Zander: Barschartiger, 1–2 % Fett (mager), lebt dauerhaft in Süß- oder Brackwasser." },
    { id: "fc-f12", topic: "fisch", front: "Was bedeutet ein FCR-Wert von 1,2 beim Lachs?", back: "Feed Conversion Ratio (Futterverwertung): Es werden rund 1,2 kg Futter benötigt, um 1 kg Lachs zu erzeugen — eine sehr effiziente Futterverwertung." },
    { id: "fc-f13", topic: "fisch", front: "Wofür stehen die Siegel MSC und ASC?", back: "MSC = nachhaltig gefangener Wildfisch. ASC = Fisch aus verantwortungsvoll betriebenen Aquakulturen (Umwelt, Tiergesundheit, Wasserqualität, Sozialstandards)." },
    { id: "fc-f14", topic: "fisch", front: "Welche Fangmethoden im Wildfang gelten als schonend und welche als problematisch?", back: "Schonend/selektiv: Handleinenfang, Fischfallen, Ringwadennetze. Problematisch (hoher Beifang / Bodenschäden): Kiemennetze, Schleppnetze, Baumkurren." },
    { id: "fc-f15", topic: "fisch", front: "Woran erkennt man eine Scholle (Goldbutt) im Unterschied zur Flunder?", back: "Die Scholle hat auffällige rötlich-orangefarbene Punkte auf der braunen Oberseite (Augen auf der rechten Körperseite). Die Flunder hat keine roten Punkte und etwas weniger feines Fleisch." },
    { id: "fc-f16", topic: "fisch", front: "In welcher Richtung wird die dunkle Haut bei Scholle vs. Seezunge abgezogen?", back: "Scholle und Rotzunge: vom Kopf zum Schwanz. Seezunge: vom Schwanz zum Kopf." },
    { id: "fc-f17", topic: "fisch", front: "Was sind die Unterschiede zwischen Scholle Finkenwerder, Büsumer und Husumer Art?", back: "Finkenwerder Art: ausgelassener Speck, gebratene Zwiebeln, Petersilie. Büsumer Art: Nordseekrabben. Husumer Art: Kombination aus Krabben und Speck." },
    { id: "fc-f18", topic: "fisch", front: "Warum empfehlen Fachleute Schollen nicht im Mai (Maischolle), sondern erst ab Juni?", back: "Schollen laichen zwischen Januar und April und sind im Mai oft noch geschwächt — ihr Fleisch ist wässriger und weniger aromatisch. Die beste Qualität erreichen sie im August und September." },

    // FLEISCH (16 cards)
    { id: "fc-m1", topic: "fleisch", front: "Was ist der Unterschied zwischen intramuskulärem und intermuskulärem Fett?", back: "Intramuskuläres Fett = feine Fettäderchen im Muskel (Marmorierung) → Saftigkeit, Aroma, Zartheit. Intermuskuläres Fett = sichtbare Fettschichten zwischen Muskelgruppen (oft vorab entfernbar)." },
    { id: "fc-m2", topic: "fleisch", front: "Was passiert mit Kollagen beim langen Schmoren oder Kochen?", back: "Ab etwa 60 °C wandelt sich das Bindegewebsprotein Kollagen bei längerer Garzeit in Gelatine um. Dadurch werden kollagenreiche Stücke (Schulter, Brust, Wade, Nacken) zart und saftig." },
    { id: "fc-m3", topic: "fleisch", front: "Aus welchem Teilstück stammt das Rumpsteak und wie bereitet man den Fettrand vor?", back: "Aus dem flachen Roastbeef (hinterer Rücken). Der Fettrand bleibt für Aroma und Saftigkeit dran und wird alle 2–3 cm eingeschnitten, damit sich das Steak beim Braten nicht wölbt." },
    { id: "fc-m4", topic: "fleisch", front: "Nenne alle 5 Steak-Garstufen (Deutsch, Englisch, Französisch) mit Kerntemperatur.", back: "1. Blau / Rare / Bleu (ca. 45 °C) · 2. Englisch / Medium Rare / Saignant (ca. 50 °C) · 3. Rosa / Medium / À point (ca. 57 °C) · 4. Fast durch / Medium Well / Puits moyen (ca. 62 °C) · 5. Durchgebraten / Well Done / Bien cuit (mind. 75 °C)." },
    { id: "fc-m5", topic: "fleisch", front: "Was unterscheidet T-Bone-Steak und Porterhouse-Steak?", back: "Beide werden aus dem flachen Roastbeef mit Knochen und Filetanteil geschnitten — beim Porterhouse-Steak ist der Filetanteil deutlich größer." },
    { id: "fc-m6", topic: "fleisch", front: "Warum schneidet man Steaks immer quer zur Muskelfaser?", back: "Dadurch werden die Muskelfasern verkürzt, was das Fleisch beim Kauen deutlich zarter macht. Längs zur Faser entstünden lange, zähe Muskelstränge." },
    { id: "fc-m7", topic: "fleisch", front: "Was ist die Maillard-Reaktion und ab welcher Temperatur setzt sie ein?", back: "Eine chemische Reaktion zwischen Eiweißbausteinen und Zuckerbestandteilen ab ca. 140 °C. Sie erzeugt die braune Kruste und die typischen Röstaromen beim Braten/Grillen." },
    { id: "fc-m8", topic: "fleisch", front: "Warum sollte man ein Steak vor dem Braten trocken tupfen und erst danach pfeffern?", back: "Feuchtigkeit verdampft zuerst und verzögert die Krustenbildung. Pfeffer verbrennt bei hoher Brathitze und entwickelt bittere Aromen." },
    { id: "fc-m9", topic: "fleisch", front: "Warum lässt man ein Steak nach dem Garen 3–5 Minuten ruhen?", back: "Damit sich die Fleischsäfte wieder gleichmäßig im Gewebe verteilen — das Steak verliert beim Anschneiden weniger Saft und bleibt saftiger und zarter." },
    { id: "fc-m10", topic: "fleisch", front: "Was unterscheidet Braten und Grillen physikalisch?", back: "Braten gart durch direkten Kontakt mit einer heißen Bratfläche (Wärmeleitung). Grillen gart überwiegend durch Strahlungswärme (zusätzliche Grillaromen)." },
    { id: "fc-m11", topic: "fleisch", front: "Was ist ein Steak Strindberg?", back: "Ein Steak, das mit Senf bestrichen, in fein gehackten Zwiebeln gewendet, durch verquirltes Ei gezogen und in Butter gebraten wird (würzige Zwiebelkruste)." },
    { id: "fc-m12", topic: "fleisch", front: "Vergleiche Wet Aging und Dry Aging.", back: "Wet Aging (Vakuumreifung im Beutel): wirtschaftlich, wenig Gewichtsverlust, zart, mildes Aroma. Dry Aging (offen an der Luft über Wochen): sehr intensiver Geschmack, aber hoher Gewichtsverlust und deutlich teurer." },
    { id: "fc-m13", topic: "fleisch", front: "Welche Rinderkategorien eignen sich besonders für hochwertige Steaks?", back: "Färsen (feine Marmorierung, zart, aromatisch) und Ochsen (gute Fettabdeckung, intensiver Geschmack). Jungbullen sind eher mager." },
    { id: "fc-m14", topic: "fleisch", front: "Nenne 5 Zubereitungsarten für Schweinenacken (Kamm).", back: "1. Schweinebraten (Ofen) · 2. Kasslernacken (gepökelt/geräuchert) · 3. Pulled Pork (Low & Slow) · 4. Nackensteaks vom Grill · 5. Gulasch/Ragout (oder 6. Sauerfleisch in Gelee)." },
    { id: "fc-m15", topic: "fleisch", front: "Warum eignet sich Schweinenacken schlecht für klassische Schnitzel?", back: "Er enthält zu viel Fett und Bindegewebe — beim Kurzbraten wirkt er grob und schwer. Schnitzel schneidet man aus magerer, feinfasriger Oberschale oder Unterschale." },
    { id: "fc-m16", topic: "fleisch", front: "Was ist der Unterschied zwischen Wiener Schnitzel und Schnitzel Wiener Art?", back: "Original Wiener Schnitzel wird ausschließlich aus der Kalbsoberschale hergestellt. Schweineschnitzel nach gleicher Zubereitung heißt „Schnitzel Wiener Art“." },

    // SAUCEN & FONDS (18 cards)
    { id: "fc-s1", topic: "saucen-fonds", front: "Welchen Zweck erfüllen weiße Grundsaucen in der Profiküche?", back: "Sie sind lagerfähige Zwischenprodukte, die eine zügige Saucenzubereitung während des À-la-carte- und Bankett-Geschäfts ermöglichen." },
    { id: "fc-s2", topic: "saucen-fonds", front: "Aus welchen 2 Grundbausteinen besteht eine Velouté (Samtsauce)?", back: "Aus einer hellen Grundbrühe (Fond blanc: Fisch-, Kalbs-, Geflügel- oder Gemüsefond) + einer hellen Mehlschwitze (Roux blanc)." },
    { id: "fc-s3", topic: "saucen-fonds", front: "Welche 3 klassischen Saucen entstehen aus Fisch-, Kalbs- und Geflügelvelouté?", back: "Fischvelouté → Weißweinsauce (Sauce vin blanc) · Kalbsvelouté → Deutsche Sauce (Sauce allemande) · Geflügelvelouté → Geflügelrahmsauce (Sauce suprême)." },
    { id: "fc-s4", topic: "saucen-fonds", front: "Wie lautet das Mischungsverhältnis einer klassischen Liaison?", back: "3 Eigelb auf ¼ Liter (250 ml) Sahne. Nach dem Einrühren darf die Sauce nicht mehr kochen!" },
    { id: "fc-s5", topic: "saucen-fonds", front: "Wann kocht man eine Béchamelsauce nur mit Milch und wann mit Milch + Fond?", back: "Nur mit Milch (+ Zwiebeln/Kochschinken), wenn das Gericht keinen verwertbaren Fond ergibt (z. B. Senfeiern, Rahmspinat). Mit Milch + Fond (50/50), wenn ein passender Fond anfällt (z. B. Meerrettichsauce zur Ochsenbrust, Blumenkohl in Rahm)." },
    { id: "fc-s6", topic: "saucen-fonds", front: "Wie lange müssen weiße Grundsaucen (Roux-Saucen) mindestens auskochen und warum?", back: "Mindestens 30 Minuten, damit die Stärke vollständig verkleistert und der rohe Mehlgeschmack verschwindet." },
    { id: "fc-s7", topic: "saucen-fonds", front: "Nenne 3 Ableitungen der Béchamelsauce.", back: "1. Mornaysauce (Liaison + geriebener Käse, zum Gratinieren) · 2. Wildrahmsauce (reduzierter brauner Wildfond + Sahne) · 3. Weiße Zwiebelsauce (Zwiebelpüree + Sahne, zu gekochtem Lamm)." },
    { id: "fc-s8", topic: "saucen-fonds", front: "Welche Fehler verursachen dunkle Punkte bzw. Klumpen in einer weißen Grundsauce?", back: "Dunkle Punkte: Roux zu heiß/lang angeschwitzt, dunkle Gewürze, angebrannte Milch/Fond. Klumpen: Zu schnell aufgegossen, zu wenig gerührt, nicht passiert." },
    { id: "fc-s9", topic: "saucen-fonds", front: "Wie setzt sich das Mirepoix für 1 Liter Grand Jus zusammen und warum trennt man die Zwiebeln?", back: "150 g Mirepoix: 25 g Sellerie + 25 g Karotten (1/3) und 100 g Zwiebeln (2/3), walnussgroß. Zwiebeln getrennt aufbewahren und später zugeben, damit sie nicht zu früh verbrennen." },
    { id: "fc-s10", topic: "saucen-fonds", front: "Was bedeutet „Glacieren“ beim Ansatz einer Grand Jus oder Demiglace?", back: "Mehrfaches (3–4×) Ablöschen des gerösteten Knochen- und Gemüseansatzes mit wenig Wasser/Nachbrühe und erneutes Einkochen, um den Bratsatz zu lösen und kräftige Farbe/Aroma zu erzielen." },
    { id: "fc-s11", topic: "saucen-fonds", front: "Was bedeutet „Degraissieren“ und warum macht man es beim Fondkochen?", back: "Entfetten (Abschöpfen von aufsteigendem Fett). Verhindert, dass Fett und Trübstoffe den Geschmack der Sauce negativ beeinflussen." },
    { id: "fc-s12", topic: "saucen-fonds", front: "Wodurch unterscheidet sich die Demiglace von der Grand Jus?", back: "Demiglace ist kräftiger in Farbe und Aroma (zusätzlich Tomatenmark, Weißwein, Speckschwarte, Rinderknochen, Knoblauch, schwarzer Pfeffer, Piment), wird mit braunem Fond aufgefüllt und mit brauner Roux/Mehl gebunden." },
    { id: "fc-s13", topic: "saucen-fonds", front: "Nenne 3 Ableitungen der Demiglace und ihre typische Verwendung.", back: "1. Madeirasauce (Tournedos Rossini, Filet Wellington, Geflügelleber) · 2. Sauce Bordelaise (Entrecôte, Rumpsteak, Roastbeef) · 3. Sauce Robert (Schweinekotelett, Lende) · (außerdem Burgundersauce zu Schinken/Kasseler)." },
    { id: "fc-s14", topic: "saucen-fonds", front: "Worin unterscheiden sich Sauce Hollandaise und Sauce Béarnaise?", back: "Nur in der Reduktion/Würzung: Hollandaise nutzt Essig, Wasser, weiße Pfefferkörner, Schalotten (+ Zitrone). Béarnaise nutzt zusätzlich Weißwein, Estragon und Kerbel (+ gehackte Kräuter, Fleischextrakt)." },
    { id: "fc-s15", topic: "saucen-fonds", front: "Warum gibt man warme Butter bei der Hollandaise anfangs nur in kleinen Mengen zu?", back: "Das Lecithin im Eigelb kann anfangs nur kleine Mengen Fett binden. Zu viel Butter auf einmal überfordert den Emulgator und die Sauce gerinnt/trennt sich." },
    { id: "fc-s16", topic: "saucen-fonds", front: "Wie rettest du eine gerinnende oder bereits geronnene Sauce Hollandaise?", back: "Beginnendes Gerinnen: vom Herd nehmen, 1–2 EL kaltes Wasser oder Eiswürfel kräftig unterschlagen. Bereits geronnen: frisches Eigelb (oder 1 EL Wasser) warm aufschlagen und die geronnene Sauce langsam tröpfchenweise einrühren." },
    { id: "fc-s17", topic: "saucen-fonds", front: "Woran erkennst du beim Aufschlagen von Mayonnaise, dass sie droht „abzuhauen“?", back: "An einem starken Glänzen der Oberfläche — ein Zeichen dafür, dass die Emulsion instabil wird und das Öl sich trennt." },
    { id: "fc-s18", topic: "saucen-fonds", front: "Was sind die Hauptzutaten der Cumberlandsauce und wozu passt sie?", back: "Johannisbeergelee, blanchierte Zitronen- und Orangenschalen-Julienne in Rotwein, Orangensaft, Meerrettich, Senfpulver, Cayenne, Salz. Passt zu kaltem Wildbraten, Wildpastete, Filet Wellington." },

    // FACHRECHNEN (12 cards)
    { id: "fc-r1", topic: "fachrechnen", front: "Welcher Wert entspricht bei der Materialverlustberechnung IMMER 100 %?", back: "Immer die Rohmenge (eingekaufte Menge / Bruttogewicht)." },
    { id: "fc-r2", topic: "fachrechnen", front: "Wie lauten die drei Grundgleichungen der Materialverlustberechnung?", back: "Rohmenge − Verlust = Reinmenge · Rohmenge − Reinmenge = Verlust · Reinmenge + Verlust = Rohmenge." },
    { id: "fc-r3", topic: "fachrechnen", front: "Du brauchst 240 kg geschälte Kartoffeln (Reinmenge) und hast 25 % Putzverlust. Wie berechnest du die Bestellmenge?", back: "240 kg entsprechen 75 % (100 % − 25 %). Rechnung: (240 kg × 100) ÷ 75 = 320 kg Rohmenge." },
    { id: "fc-r4", topic: "fachrechnen", front: "Ein 300 g Steak wiegt nach dem Braten 288 g. Wie hoch ist der Garverlust in g und %?", back: "Verlust = 300 g − 288 g = 12 g. Prozent: (12 × 100) ÷ 300 = 4 % Garverlust." },
    { id: "fc-r5", topic: "fachrechnen", front: "Welcher Wert entspricht bei der Mehrwertsteuerberechnung IMMER 100 %?", back: "Immer der Nettopreis. Der Bruttopreis entspricht 107 % (ermäßigter Satz) oder 119 % (Regelsatz)." },
    { id: "fc-r6", topic: "fachrechnen", front: "Wie rechnest du einen Bruttopreis mit 7 % MwSt in den Nettopreis um?", back: "Bruttopreis ÷ 1,07 (bzw. Bruttopreis ÷ 107 × 100). Niemals einfach 7 % vom Bruttopreis abziehen!" },
    { id: "fc-r7", topic: "fachrechnen", front: "Wie rechnest du einen Bruttopreis mit 19 % MwSt in den Nettopreis um?", back: "Bruttopreis ÷ 1,19 (bzw. Bruttopreis ÷ 119 × 100)." },
    { id: "fc-r8", topic: "fachrechnen", front: "Der Nettopreis beträgt 100,00 € bei 7 % MwSt. Wie hoch sind MwSt und Bruttopreis?", back: "MwSt = 7,00 €, Bruttopreis = 107,00 €." },
    { id: "fc-r9", topic: "fachrechnen", front: "Die 7 % Mehrwertsteuer beträgt genau 14,00 €. Wie hoch sind Nettopreis und Bruttopreis?", back: "1 % = 14,00 € ÷ 7 = 2,00 €. Nettopreis (100 %) = 200,00 €. Bruttopreis (107 %) = 214,00 €." },
    { id: "fc-r10", topic: "fachrechnen", front: "Wie rechnest du kg in g und g in kg um?", back: "kg → g: × 1.000 (z. B. 4,5 kg = 4.500 g). g → kg: ÷ 1.000 (z. B. 180 g = 0,180 kg)." },
    { id: "fc-r11", topic: "fachrechnen", front: "Warum rundet man bei der Berechnung von Portionen immer ab?", back: "Weil man aus z. B. 34,8 Portionen nur 34 vollständige Gästeportionen anrichten kann — eine 0,8-Portion ist keine vollwertige Portion." },
    { id: "fc-r12", topic: "fachrechnen", front: "Was sind Parüren?", back: "Abschnitte wie Fett, Sehnen oder Häute, die beim Parieren (Zuschneiden) von Fleisch entfernt werden und einen Teil des Materialverlusts ausmachen (oft noch für Fonds/Jus verwertbar)." }
  ],

  quizQuestions: [
    // FISCH (12 questions)
    {
      id: "q-f1", topic: "fisch", type: "single", difficulty: "klausur",
      question: "Ein Gast wünscht sich für seine Veranstaltung eine klare Lachssuppe aus Lachsgräten. Warum solltest du davon abraten?",
      options: [
        "Lachsgräten enthalten zu wenig Gelatine für eine Suppe.",
        "Lachs ist ein fettreicher Fisch; das Fett trübt den Fond und entwickelt bei längerem Erhitzen einen tranigen Geschmack.",
        "Lachsgräten dürfen laut HACCP nicht ausgekocht werden.",
        "Lachs gehört zu den Süßwasserfischen und hat kein ausreichendes Eigenaroma."
      ],
      correctIndex: 1,
      explanation: "Für einen klaren Fischfond eignen sich nur Gräten und Abschnitte magerer Weißfische (z. B. Kabeljau, Scholle, Steinbutt, Zander), da Lachsfett den Fond trübt und tranig schmecken lässt."
    },
    {
      id: "q-f2", topic: "fisch", type: "single", difficulty: "basis",
      question: "Welches Schneidbrett wird nach dem HACCP-Farbcode zum Filetieren von Lachs verwendet?",
      options: ["Rot", "Grün", "Blau", "Gelb"],
      correctIndex: 2,
      explanation: "Nach dem HACCP-Farbcode steht Blau für Fisch und Meeresfrüchte. Die Farbtrennung verhindert Kreuzkontaminationen."
    },
    {
      id: "q-f3", topic: "fisch", type: "multi", difficulty: "klausur",
      question: "Welche der folgenden Aussagen zu frischem ganzen Fisch sind richtig? (Mehrere Antworten möglich)",
      options: [
        "Die Augen sind klar und glänzend.",
        "Die Kiemen sind bräunlich und trocken.",
        "Das Fleisch ist elastisch — eine Fingerdruckdelle verschwindet sofort.",
        "Der Fisch riecht angenehm nach Meer oder Algen."
      ],
      correctIndices: [0, 2, 3],
      explanation: "Frische Kiemen müssen kräftig rot und feucht sein (nicht bräunlich/trocken). Klare Augen, elastisches Fleisch und frischer Meeresgeruch sind klassische Frischemerkmale."
    },
    {
      id: "q-f4", topic: "fisch", type: "single", difficulty: "klausur",
      question: "Warum wird Lachs für den Rohverzehr häufig bei mindestens -20 °C tiefgefroren?",
      options: [
        "Um die rosa Farbe des Fleisches zu intensivieren.",
        "Um die Frische des Fisches nachträglich zu verbessern.",
        "Um mögliche Parasiten wie Fadenwürmer abzutöten.",
        "Um den Fettgehalt von 15 % auf unter 5 % zu senken."
      ],
      correctIndex: 2,
      explanation: "Das Tiefgefrieren bei mindestens -20 °C tötet mögliche Parasiten (Fadenwürmer) ab und dient ausschließlich der Lebensmittelsicherheit, nicht der Frischeverbesserung."
    },
    {
      id: "q-f5", topic: "fisch", type: "single", difficulty: "basis",
      question: "Wie wird Graved Lachs hergestellt?",
      options: [
        "Er wird heiß über Buchenholz geräuchert.",
        "Er wird ohne Hitze mit Salz, Zucker und Dill gebeizt.",
        "Er wird in Weißwein pochiert und kalt gepresst.",
        "Er wird bei 55 °C Sous-vide gegart."
      ],
      correctIndex: 1,
      explanation: "Graved Lachs wird ohne Hitze mit Salz, Zucker und Dill gebeizt (frisch-würzig, weichere Konsistenz), im Gegensatz zu Räucherlachs."
    },
    {
      id: "q-f6", topic: "fisch", type: "single", difficulty: "klausur",
      question: "Was passiert, wenn eine Lachsfarce beim Kuttern zu warm wird?",
      options: [
        "Sie wird besonders luftig und verdoppelt ihr Volumen.",
        "Das Eiweiß gerinnt; die Masse wird körnig, trocken oder trennt sich.",
        "Die Sahne karamellisiert und färbt die Farce braun.",
        "Der Fisch verliert lediglich seine rosa Farbe, bleibt aber glatt."
      ],
      correctIndex: 1,
      explanation: "Alle Zutaten einer Fischfarce müssen dauerhaft sehr kalt bleiben, damit das Eiweiß nicht vorzeitig gerinnt."
    },
    {
      id: "q-f7", topic: "fisch", type: "single", difficulty: "basis",
      question: "Welches äußere Merkmal ist typisch für die Familie der Salmoniden (Lachsfische)?",
      options: [
        "Zwei getrennte Rückenflossen",
        "Eine kleine Fettflosse zwischen Rücken- und Schwanzflosse",
        "Rötlich-orangefarbene Punkte auf der Oberseite",
        "Knöcherne Höcker auf der Haut"
      ],
      correctIndex: 1,
      explanation: "Salmoniden (Lachs, Forelle, Saibling) besitzen eine kleine Fettflosse zwischen Rücken- und Schwanzflosse."
    },
    {
      id: "q-f8", topic: "fisch", type: "single", difficulty: "klausur",
      question: "Welches Nachhaltigkeitssiegel kennzeichnet Fisch aus verantwortungsvoll betriebenen Aquakulturen?",
      options: ["MSC-Siegel", "ASC-Siegel", "QS-Siegel", "FCR-Siegel"],
      correctIndex: 1,
      explanation: "ASC (Aquaculture Stewardship Council) steht für verantwortungsvolle Aquakultur. MSC kennzeichnet nachhaltigen Wildfang."
    },
    {
      id: "q-f9", topic: "fisch", type: "single", difficulty: "klausur",
      question: "Wodurch unterscheidet sich die Zubereitung „Scholle Büsumer Art“ von „Scholle Husumer Art“?",
      options: [
        "Büsumer Art wird im Bierteig frittiert, Husumer Art pochiert.",
        "Büsumer Art wird mit Nordseekrabben garniert; Husumer Art kombiniert Nordseekrabben und Speck.",
        "Büsumer Art enthält nur Speck und Zwiebeln; Husumer Art wird mit brauner Butter serviert.",
        "Es gibt keinen Unterschied, beide Begriffe sind Synonyme."
      ],
      correctIndex: 1,
      explanation: "Finkenwerder = Speck & Zwiebeln; Büsumer = Nordseekrabben; Husumer = Nordseekrabben + Speck."
    },
    {
      id: "q-f10", topic: "fisch", type: "single", difficulty: "klausur",
      question: "In welcher Richtung zieht man die dunkle Haut bei der Scholle im Vergleich zur Seezunge ab?",
      options: [
        "Bei beiden immer vom Schwanz zum Kopf.",
        "Bei der Scholle vom Kopf zum Schwanz, bei der Seezunge vom Schwanz zum Kopf.",
        "Bei der Scholle vom Schwanz zum Kopf, bei der Seezunge vom Kopf zum Schwanz.",
        "Die dunkle Haut wird bei der Scholle niemals abgezogen."
      ],
      correctIndex: 1,
      explanation: "Bei Scholle und Rotzunge wird die dunkle Haut vom Kopf zum Schwanz abgezogen; bei der Seezunge dagegen vom Schwanz zum Kopf."
    },
    {
      id: "q-f11", topic: "fisch", type: "single", difficulty: "klausur",
      question: "Wann erreicht die Scholle ihre beste Fleischqualität?",
      options: [
        "Im Mai als Maischolle direkt nach dem Winter",
        "Zwischen Januar und April während der Laichzeit",
        "Im August und September (empfohlen ab Juni)",
        "Ausschließlich im Dezember"
      ],
      correctIndex: 2,
      explanation: "Zwischen Januar und April laichen Schollen; im Mai sind sie oft noch geschwächt und wässrig. Ab Juni bessert sich die Qualität, am besten ist sie im August und September."
    },
    {
      id: "q-f12", topic: "fisch", type: "multi", difficulty: "klausur",
      question: "Welche Fangmethoden im Wildfang gelten laut Arbeitsblatt als besonders selektiv und umweltschonend? (Mehrere Antworten möglich)",
      options: [
        "Handleinenfang",
        "Baumkurren (Grundschleppnetze)",
        "Fischfallen",
        "Ringwadennetze"
      ],
      correctIndices: [0, 2, 3],
      explanation: "Handleinenfang, Fischfallen und Ringwadennetze werden positiv bewertet. Baumkurren, Schleppnetze und Kiemennetze verursachen dagegen hohen Beifang bzw. Meeresbodenschäden."
    },

    // FLEISCH (12 questions)
    {
      id: "q-m1", topic: "fleisch", type: "single", difficulty: "basis",
      question: "Wie bezeichnet man feine, gleichmäßig im Muskelgewebe verteilte Fettäderchen (Marmorierung)?",
      options: [
        "Intermuskuläres Fett",
        "Intramuskuläres Fett",
        "Kollagengewebe",
        "PSE-Fett"
      ],
      correctIndex: 1,
      explanation: "Intramuskuläres Fett liegt im Muskel selbst (Marmorierung) und sorgt beim Garen für Saftigkeit, Zartheit und Aroma."
    },
    {
      id: "q-m2", topic: "fleisch", type: "single", difficulty: "klausur",
      question: "Ab welcher Temperatur wandelt sich Kollagen bei längerem Schmoren oder Kochen in Gelatine um?",
      options: ["Ab ca. 40 °C", "Ab ca. 60 °C", "Ab ca. 100 °C", "Ab ca. 140 °C"],
      correctIndex: 1,
      explanation: "Ab etwa 60 °C wandelt sich Kollagen bei längerer feuchter Garzeit in Gelatine um, wodurch bindegewebsreiche Stücke zart und saftig werden."
    },
    {
      id: "q-m3", topic: "fleisch", type: "single", difficulty: "klausur",
      question: "Welche Kerntemperatur entspricht der Garstufe „Medium“ (À point / rosa auf den Punkt)?",
      options: ["ca. 45 °C", "ca. 50 °C", "ca. 57 °C", "mind. 75 °C"],
      correctIndex: 2,
      explanation: "Bleu/Rare ≈ 45 °C, Saignant/Medium Rare ≈ 50 °C, À point/Medium ≈ 57 °C, Medium Well ≈ 62 °C, Well Done/Bien cuit ≥ 75 °C."
    },
    {
      id: "q-m4", topic: "fleisch", type: "single", difficulty: "basis",
      question: "Aus welchem Teilstück des Rindes wird das klassische Rumpsteak geschnitten?",
      options: ["Aus der Hochrippe", "Aus dem flachen Roastbeef", "Aus dem Filetkopf", "Aus der Oberschale"],
      correctIndex: 1,
      explanation: "Das Rumpsteak stammt aus dem flachen Roastbeef (hinterer Rücken) und hat den charakteristischen einseitigen Fettrand."
    },
    {
      id: "q-m5", topic: "fleisch", type: "single", difficulty: "klausur",
      question: "Warum schneidet man den Fettrand eines Rumpsteaks vor dem Braten alle 2–3 cm ein?",
      options: [
        "Damit das Fett schneller komplett wegschmilzt.",
        "Damit sich das Fleisch bei Hitze nicht zusammenzieht und wölbt.",
        "Damit der Pfeffer besser in den Fettrand eindringt.",
        "Um die Garzeit um die Hälfte zu verkürzen."
      ],
      correctIndex: 1,
      explanation: "Durch das Einschneiden bleibt das Steak flach auf der Bratfläche liegen und bildet eine gleichmäßige Kruste."
    },
    {
      id: "q-m6", topic: "fleisch", type: "single", difficulty: "klausur",
      question: "Was beschreibt die Maillard-Reaktion beim Braten eines Steaks?",
      options: [
        "Die Umwandlung von Kollagen in Gelatine ab 60 °C.",
        "Die Reaktion von Eiweißbausteinen und Zuckerbestandteilen ab ca. 140 °C zu brauner Kruste und Röstaromen.",
        "Die Verteilung der Fleischsäfte während der Ruhezeit.",
        "Das Ausflocken von Eiweiß beim Salzen von kaltem Wasser."
      ],
      correctIndex: 1,
      explanation: "Ab ca. 140 °C reagieren Eiweißbausteine und Zucker unter Bildung von Bräunung und Röstaromen (Maillard-Reaktion)."
    },
    {
      id: "q-m7", topic: "fleisch", type: "single", difficulty: "basis",
      question: "Worin besteht der Hauptunterschied zwischen T-Bone-Steak und Porterhouse-Steak?",
      options: [
        "Das Porterhouse hat keinen Knochen.",
        "Das Porterhouse stammt vom Schwein.",
        "Das Porterhouse besitzt einen deutlich größeren Filetanteil.",
        "Das T-Bone stammt aus der Hochrippe."
      ],
      correctIndex: 2,
      explanation: "Beide enthalten Roastbeef und Filet am Knochen; beim Porterhouse ist der Filetanteil deutlich größer."
    },
    {
      id: "q-m8", topic: "fleisch", type: "multi", difficulty: "klausur",
      question: "Welche Aussagen zum perfekten Braten eines Rumpsteaks sind korrekt? (Mehrere Antworten möglich)",
      options: [
        "Das Steak 20–30 Minuten vor dem Braten aus der Kühlung nehmen.",
        "Vor dem Anbraten sorgfältig trocken tupfen.",
        "Pfeffer idealerweise erst nach dem Braten zugeben, damit er nicht verbrennt.",
        "Das Steak direkt nach der Pfanne sofort anschneiden, damit kein Saft austritt."
      ],
      correctIndices: [0, 1, 2],
      explanation: "Nach dem Braten sollte das Steak 3–5 Minuten ruhen, damit sich die Fleischsäfte im Gewebe verteilen und beim Anschneiden nicht auslaufen."
    },
    {
      id: "q-m9", topic: "fleisch", type: "single", difficulty: "klausur",
      question: "Welche Rinderkategorien gelten als besonders geeignet für hochwertige, fein marmorierte Steaks?",
      options: [
        "Ältere Bullen und Milchkälber",
        "Färsen und Ochsen",
        "Ausschließlich Jungbullen",
        "Nur Holstein-Friesian-Milchrassen"
      ],
      correctIndex: 1,
      explanation: "Färsenfleisch (feine Marmorierung, zart, aromatisch) und Ochsenfleisch (gute Fettabdeckung, intensiver Geschmack) sind für Steaks besonders begehrt."
    },
    {
      id: "q-m10", topic: "fleisch", type: "single", difficulty: "klausur",
      question: "Warum eignet sich Schweinenacken (Kamm) NICHT gut für klassische Schnitzel?",
      options: [
        "Er ist zu mager und trocknet sofort aus.",
        "Er enthält zu viel Fett und Bindegewebe und wirkt beim Kurzbraten grob und schwer.",
        "Er darf laut Lebensmittelrecht nur gepökelt verkauft werden.",
        "Er besitzt keine Muskelfasern."
      ],
      correctIndex: 1,
      explanation: "Für Schnitzel nimmt man magere, feinfasrige Stücke wie Oberschale oder Unterschale. Nacken eignet sich ideal für Braten, Schmorgerichte, Pulled Pork, Kassler oder Grillsteaks."
    },
    {
      id: "q-m11", topic: "fleisch", type: "single", difficulty: "basis",
      question: "Aus welchem Fleisch wird ein „Original Wiener Schnitzel“ hergestellt?",
      options: [
        "Schweineoberschale",
        "Schweinenacken",
        "Kalbsoberschale",
        "Rinderfilet"
      ],
      correctIndex: 2,
      explanation: "Original Wiener Schnitzel besteht ausschließlich aus Kalbsoberschale. Aus Schweinefleisch heißt es „Schnitzel Wiener Art“."
    },
    {
      id: "q-m12", topic: "fleisch", type: "single", difficulty: "klausur",
      question: "Wofür steht der Begriff „PSE“ im Steckbrief zum Schweinefleisch?",
      options: [
        "Für ein besonders zartes Premium-Reifeverfahren.",
        "Für einen Fleischfehler, bei dem das Fleisch blass und wässrig ist.",
        "Für eine spezielle Gewürzmischung für Sauerfleisch.",
        "Für die Altersklasse von Spanferkeln unter 6 Wochen."
      ],
      correctIndex: 1,
      explanation: "Gutes Schweinefleisch ist mittel- bis hellrot. Blasses, wässriges Fleisch weist auf den PSE-Fleischfehler (Pale, Soft, Exudative) hin."
    },

    // SAUCEN & FONDS (12 questions)
    {
      id: "q-s1", topic: "saucen-fonds", type: "single", difficulty: "basis",
      question: "Wie lange sollte eine weiße Grundsauce (Béchamel oder Velouté) mindestens auskochen?",
      options: ["ca. 5 Minuten", "ca. 10 Minuten", "mind. 30 Minuten", "ca. 3–4 Stunden"],
      correctIndex: 2,
      explanation: "Weiße Grundsaucen werden mindestens 30 Minuten ausgekocht, damit der Mehlgeschmack verschwindet und die Bindung optimal ist."
    },
    {
      id: "q-s2", topic: "saucen-fonds", type: "single", difficulty: "klausur",
      question: "Welche Sauce entsteht, wenn Kalbsvelouté mit Kalbs-/Champignonfond, Liaison, Salz, Zitrone, Cayenne und Butterflocken verfeinert wird?",
      options: [
        "Weißweinsauce (Sauce vin blanc)",
        "Deutsche Sauce (Sauce allemande)",
        "Geflügelrahmsauce (Sauce suprême)",
        "Mornaysauce"
      ],
      correctIndex: 1,
      explanation: "Kalbsgrundsauce (Velouté de veau) + Liaison ergibt die Deutsche Sauce (Sauce allemande), z. B. für Kalbsblankett oder Königspastete."
    },
    {
      id: "q-s3", topic: "saucen-fonds", type: "single", difficulty: "basis",
      question: "Aus welchen Zutaten besteht eine klassische Mornaysauce?",
      options: [
        "Demiglace + Madeira + Speck",
        "Béchamel + Liaison + geriebener Käse",
        "Hollandaise + Blutorangensaft",
        "Mayonnaise + Kapern + Sardellen"
      ],
      correctIndex: 1,
      explanation: "Mornaysauce ist eine Ableitung der Béchamelsauce, verfeinert mit Liaison und geriebenem Käse — klassisch zum Gratinieren (z. B. Blumenkohl, Fisch Florentiner Art)."
    },
    {
      id: "q-s4", topic: "saucen-fonds", type: "multi", difficulty: "klausur",
      question: "Was können Ursachen dafür sein, dass eine weiße Grundsauce eine unsaubere Farbe oder dunkle Punkte hat? (Mehrere Antworten möglich)",
      options: [
        "Die Roux wurde zu heiß oder zu lange angeschwitzt.",
        "Es wurden dunkle Gewürze verwendet.",
        "Milch oder Fond sind angebrannt.",
        "Die Sauce wurde am Ende durch ein Tuch passiert."
      ],
      correctIndices: [0, 1, 2],
      explanation: "Zu dunkle Roux, dunkle Gewürze (z. B. schwarzer Pfeffer), Anbrennen oder zu wenig Rühren führen zu unsauberer Farbe. Passieren macht die Sauce hingegen glatt und sauber."
    },
    {
      id: "q-s5", topic: "saucen-fonds", type: "single", difficulty: "klausur",
      question: "In welchem Verhältnis stehen Sellerie/Karotten zu Zwiebeln im Mirepoix für eine Grand Jus?",
      options: [
        "1/2 Sellerie & Karotten : 1/2 Zwiebeln",
        "2/3 Sellerie & Karotten : 1/3 Zwiebeln",
        "1/3 Sellerie & Karotten : 2/3 Zwiebeln",
        "Ausschließlich Zwiebeln ohne Wurzelgemüse"
      ],
      correctIndex: 2,
      explanation: "Für 1 l Grand Jus: 150 g Mirepoix = 25 g Sellerie + 25 g Karotten (1/3) und 100 g Zwiebeln (2/3)."
    },
    {
      id: "q-s6", topic: "saucen-fonds", type: "single", difficulty: "klausur",
      question: "Warum bewahrt man die Zwiebeln beim Ansatz einer Grand Jus getrennt vom restlichen Mirepoix auf?",
      options: [
        "Damit sie nicht vorzeitig zu stark angeröstet werden und verbrennen.",
        "Weil Zwiebeln erst nach dem Passieren zugegeben werden.",
        "Weil Zwiebeln sonst das Fett der Kalbsknochen auflösen.",
        "Damit der Fond eine helle Farbe behält."
      ],
      correctIndex: 0,
      explanation: "Zwiebeln bräunen deutlich schneller als Sellerie und Karotten und würden bitter werden, wenn sie von Anfang an mitgeröstet werden."
    },
    {
      id: "q-s7", topic: "saucen-fonds", type: "single", difficulty: "klausur",
      question: "Welche Demiglace-Ableitung passt klassisch zu gebratenem Entrecôte, Rumpsteak oder Roastbeef?",
      options: ["Sauce Robert", "Sauce Bordelaise", "Malteser Sauce", "Cumberlandsauce"],
      correctIndex: 1,
      explanation: "Sauce Bordelaise (Reduktion mit zerdrücktem Pfeffer, Schalotten, Thymian und rotem Bordeaux) ist der Klassiker zu Entrecôte, Rumpsteak, Roastbeef und Hochrippe."
    },
    {
      id: "q-s8", topic: "saucen-fonds", type: "single", difficulty: "basis",
      question: "Wodurch unterscheidet sich Sauce Béarnaise von Sauce Hollandaise?",
      options: [
        "Béarnaise wird kalt mit Öl statt warmer Butter aufgeschlagen.",
        "Béarnaise enthält eine Reduktion mit Estragon, Kerbel und Weißwein.",
        "Hollandaise wird mit brauner Roux gebunden.",
        "Béarnaise enthält kein Eigelb."
      ],
      correctIndex: 1,
      explanation: "Beide sind warm aufgeschlagene Buttersaucen; sie unterscheiden sich in den Gewürzen/Kräutern der Reduktion (Estragon und Kerbel bei der Béarnaise)."
    },
    {
      id: "q-s9", topic: "saucen-fonds", type: "single", difficulty: "klausur",
      question: "Warum darf eine Sauce Hollandaise nicht direkt auf der Herdplatte warmgehalten werden?",
      options: [
        "Weil die Butter sonst wieder fest wird.",
        "Weil das Eigelb bei zu hoher Hitze gerinnt und die Emulsion sich trennt.",
        "Weil der Essig sonst bitter wird.",
        "Weil sie sonst Klumpen aus Mehl bildet."
      ],
      correctIndex: 1,
      explanation: "Bei direkter Hitze überschreitet die Sauce die Gerinnungstemperatur des Eigelbs — sie gerinnt und scheidet sich."
    },
    {
      id: "q-s10", topic: "saucen-fonds", type: "single", difficulty: "klausur",
      question: "Welche Sauce entsteht, wenn Sauce Hollandaise mit dem Saft von Blutorangen verfeinert wird?",
      options: ["Choron-Sauce", "Cédar-Sauce", "Malteser Sauce", "Sauce Robert"],
      correctIndex: 2,
      explanation: "Malteser Sauce = Hollandaise + Blutorangensaft (klassisch zu Spargel). Choron-Sauce = Béarnaise + Tomatenpüree."
    },
    {
      id: "q-s11", topic: "saucen-fonds", type: "single", difficulty: "klausur",
      question: "Woran erkennst du beim Aufschlagen einer Mayonnaise, dass die Emulsion instabil wird („droht abzuhauen“)?",
      options: [
        "Sie wird schneeweiß und sehr fest.",
        "Es stellt sich ein starkes Glänzen ein.",
        "Sie beginnt stark zu schäumen.",
        "Sie riecht plötzlich nach Senf."
      ],
      correctIndex: 1,
      explanation: "Ein starkes Glänzen zeigt, dass sich freies Öl absetzt und die Emulsion zu brechen droht."
    },
    {
      id: "q-s12", topic: "saucen-fonds", type: "single", difficulty: "basis",
      question: "Zu welchen Speisen wird die kalte Cumberlandsauce klassischerweise serviert?",
      options: [
        "Zu gedünsteten Seezungenröllchen",
        "Zu kaltem Wildbraten, Wildpastete oder kaltem Filet Wellington",
        "Zu Senfeiern und Rahmspinat",
        "Zu gebratener Scholle Finkenwerder Art"
      ],
      correctIndex: 1,
      explanation: "Cumberlandsauce (Johannisbeergelee, Zitrusschalen-Julienne in Rotwein, Meerrettich, Senfpulver, Cayenne) ist der Klassiker zu kaltem Wild, Pasteten und Terrinen."
    },

    // FACHRECHNEN (12 questions — mix of numeric and conceptual)
    {
      id: "q-r1", topic: "fachrechnen", type: "numeric", difficulty: "basis",
      question: "Ein Koch kauft 40 kg Möhren (Rohmenge) ein. Nach dem Schälen und Tournieren bleiben 31 kg Reinmenge übrig. Wie hoch ist der Materialverlust in %?",
      answer: 22.5, unit: "%", tolerance: 0.1, placeholder: "z. B. 22,5",
      explanation: "Verlust = 40 kg − 31 kg = 9 kg. Dreisatz: (9 kg × 100 %) ÷ 40 kg = 22,5 %."
    },
    {
      id: "q-r2", topic: "fachrechnen", type: "numeric", difficulty: "basis",
      question: "Du rechnest bei einem 1,5 kg schweren Braten (Rohgewicht) mit 5 % Garverlust. Wie schwer ist der Braten nach dem Garen in kg?",
      answer: 1.425, unit: "kg", tolerance: 0.01, placeholder: "z. B. 1,425",
      explanation: "Reinmenge = 95 % von 1,5 kg → 1,5 kg × 0,95 = 1,425 kg."
    },
    {
      id: "q-r3", topic: "fachrechnen", type: "numeric", difficulty: "klausur",
      question: "Ein 300 g schweres Steak wiegt nach dem Braten noch 288 g. Wie hoch ist der Garverlust in %?",
      answer: 4, unit: "%", tolerance: 0.1, placeholder: "z. B. 4",
      explanation: "Verlust = 300 g − 288 g = 12 g. (12 g × 100 %) ÷ 300 g = 4 %."
    },
    {
      id: "q-r4", topic: "fachrechnen", type: "numeric", difficulty: "klausur",
      question: "Für 2.000 Gäste brauchst du je 120 g fertige Pommes Frites (= 240 kg Reinmenge). Der Putzverlust beträgt 25 %. Wie viel kg Kartoffeln (Rohmenge) musst du bestellen?",
      answer: 320, unit: "kg", tolerance: 0.5, placeholder: "z. B. 320",
      explanation: "240 kg entsprechen 75 % (100 % − 25 %). Rohmenge = (240 kg × 100) ÷ 75 = 320 kg."
    },
    {
      id: "q-r5", topic: "fachrechnen", type: "numeric", difficulty: "klausur",
      question: "Ein unausgelöstes Roastbeef wiegt 11,500 kg. Nach dem Auslösen und Parieren wiegt es noch 7,130 kg. Wie viel % betragen die Abgänge?",
      answer: 38, unit: "%", tolerance: 0.1, placeholder: "z. B. 38",
      explanation: "Abgänge = 11,500 kg − 7,130 kg = 4,370 kg. (4,370 × 100) ÷ 11,500 = 38 %."
    },
    {
      id: "q-r6", topic: "fachrechnen", type: "numeric", difficulty: "klausur",
      question: "Du hast 6,500 kg Schweinekotelett mit 4,5 % Parierverlust. Wie viele ganze Portionen à 180 g kannst du daraus schneiden?",
      answer: 34, unit: "Portionen", tolerance: 0.01, placeholder: "ganze Zahl",
      explanation: "Reinmenge = 6.500 g × 0,955 = 6.207,5 g. 6.207,5 g ÷ 180 g = 34,48 → abgerundet 34 ganze Portionen."
    },
    {
      id: "q-r7", topic: "fachrechnen", type: "numeric", difficulty: "basis",
      question: "Der Nettopreis beträgt 80,50 € bei 19 % Mehrwertsteuer. Wie hoch ist der Bruttopreis in €?",
      answer: 95.8, unit: "€", tolerance: 0.02, placeholder: "z. B. 95,80",
      explanation: "Bruttopreis = 80,50 € × 1,19 = 95,795 € ≈ 95,80 €."
    },
    {
      id: "q-r8", topic: "fachrechnen", type: "numeric", difficulty: "klausur",
      question: "Bei 7 % Mehrwertsteuer beträgt der Steuerbetrag genau 14,00 €. Wie hoch ist der Nettopreis in €?",
      answer: 200, unit: "€", tolerance: 0.05, placeholder: "z. B. 200,00",
      explanation: "7 % = 14,00 € → 1 % = 2,00 € → 100 % (Nettopreis) = 200,00 €."
    },
    {
      id: "q-r9", topic: "fachrechnen", type: "numeric", difficulty: "klausur",
      question: "Du kaufst 4,5 kg Rindfleisch für 110,25 € brutto (7 % MwSt). Wie hoch ist der Nettoeinkaufspreis für 1 kg Rindfleisch in €?",
      answer: 22.9, unit: "€/kg", tolerance: 0.05, placeholder: "z. B. 22,90",
      explanation: "Gesamt-Netto = 110,25 € ÷ 1,07 = 103,037 € ≈ 103,04 €. Pro kg: 103,04 € ÷ 4,5 kg = 22,897 € ≈ 22,90 €/kg."
    },
    {
      id: "q-r10", topic: "fachrechnen", type: "numeric", difficulty: "basis",
      question: "Bruttopreis: 151,94 €, Nettopreis: 142,00 €. Welcher Mehrwertsteuersatz (in %) wurde angewendet?",
      answer: 7, unit: "%", tolerance: 0.1, placeholder: "7 oder 19",
      explanation: "MwSt = 151,94 € − 142,00 € = 9,94 €. (9,94 ÷ 142,00) × 100 = 7 %."
    },
    {
      id: "q-r11", topic: "fachrechnen", type: "single", difficulty: "basis",
      question: "Welcher Wert entspricht bei der Materialverlustberechnung IMMER 100 %?",
      options: ["Die Reinmenge", "Der Verlust", "Die Rohmenge", "Die Portionsgröße"],
      correctIndex: 2,
      explanation: "Die Rohmenge (eingekaufte Menge) bildet immer die Basis von 100 %."
    },
    {
      id: "q-r12", topic: "fachrechnen", type: "single", difficulty: "klausur",
      question: "Wie rechnest du einen Bruttopreis (inkl. 19 % MwSt) korrekt in den Nettopreis um?",
      options: [
        "Brutto × 0,81",
        "Brutto ÷ 1,19",
        "Brutto − 19 % vom Brutto",
        "Brutto × 1,19"
      ],
      correctIndex: 1,
      explanation: "Der Bruttopreis entspricht 119 %. Um auf 100 % (Netto) zu kommen, teilt man durch 1,19."
    }
  ],

  glossary: [
    { term: "À point", topic: "fleisch", definition: "Französische Bezeichnung für die Garstufe „Medium“ (rosa auf den Punkt) bei ca. 57 °C Kerntemperatur." },
    { term: "ASC-Siegel", topic: "fisch", definition: "Aquaculture Stewardship Council — Nachhaltigkeitssiegel für Fisch aus verantwortungsvoll betriebenen Aquakulturen." },
    { term: "Baumkurre", topic: "fisch", definition: "Schweres Grundschleppnetz (häufig beim Schollenfang), das über den Meeresboden gezogen wird und Lebensräume schädigen kann." },
    { term: "Béchamelsauce", topic: "saucen-fonds", definition: "Weiße Grundsauce aus heller Roux und Milch (oder 50/50 Milch & Fond), gewürzt mit Muskat, Lorbeer, weißem Pfeffer, Salz; mind. 30 Min. auskochen." },
    { term: "Beizen", topic: "fisch", definition: "Haltbarmachen und Aromatisieren ohne Hitze, z. B. Graved Lachs mit Salz, Zucker und Dill." },
    { term: "Bien cuit", topic: "fleisch", definition: "Französisch für „durchgebraten“ (Well Done), Kerntemperatur mindestens 75 °C." },
    { term: "Bleu", topic: "fleisch", definition: "Französisch für „blau / nahezu roh“ (Rare), Kerntemperatur ca. 45 °C." },
    { term: "Braisière", topic: "saucen-fonds", definition: "Großes, flaches Schmor- und Bratgeschirr, ideal zum gleichmäßigen Anrösten von Knochen und Mirepoix." },
    { term: "Bruttopreis", topic: "fachrechnen", definition: "Preis inklusive Mehrwertsteuer (entspricht 107 % bei 7 % MwSt bzw. 119 % bei 19 % MwSt)." },
    { term: "Carotinoide", topic: "fisch", definition: "Natürliche Farbstoffe aus Krebstieren, die dem Lachsfleisch seine typische rosa bis rote Färbung verleihen." },
    { term: "Choron-Sauce", topic: "saucen-fonds", definition: "Ableitung der Sauce Béarnaise, verfeinert mit Tomatenpüree/Tomatenmus (z. B. zu Tournedos Choron)." },
    { term: "Cumberlandsauce", topic: "saucen-fonds", definition: "Kalte Spezialitätensauce aus Johannisbeergelee, blanchierten Zitrusschalen-Julienne in Rotwein, Orangensaft, Meerrettich, Senfpulver und Cayenne — klassisch zu kaltem Wild." },
    { term: "Degraissieren", topic: "saucen-fonds", definition: "Entfetten von Fonds, Brühen oder Saucen durch Abschöpfen des aufsteigenden Fetts." },
    { term: "Demiglace", topic: "saucen-fonds", definition: "Braune Kraftsauce (Grundsauce), kräftiger als Grand Jus, mit Rinderknochen, Tomatenmark, Wein, braunem Fond und brauner Roux/Mehl gebunden." },
    { term: "Dry Aging", topic: "fleisch", definition: "Trockenreifung von Fleisch über mehrere Wochen offen an der Luft — intensives Aroma, aber höherer Gewichtsverlust und Preis." },
    { term: "Emulsion", topic: "saucen-fonds", definition: "Feine Verteilung zweier nicht mischbarer Flüssigkeiten (z. B. Fett und Wasser) mithilfe eines Emulgators (Lecithin im Eigelb bei Hollandaise & Mayonnaise)." },
    { term: "Farce", topic: "fisch", definition: "Fein zerkleinerte Masse aus Fisch (z. B. Lachs oder Zander), Sahne und ggf. Eiweiß — muss dauerhaft sehr kalt verarbeitet werden." },
    { term: "Färse", topic: "fleisch", definition: "Weibliches Rind, das noch nicht gekalbt hat; liefert fein marmoriertes, zartes und aromatisches Steakfleisch." },
    { term: "FCR-Wert", topic: "fisch", definition: "Feed Conversion Ratio (Futterverwertung): Kilogramm Futter pro 1 kg Zuwachs. Beim Lachs sehr effizient (ca. 1,2)." },
    { term: "Fettflosse", topic: "fisch", definition: "Kleine, strahlenlose Flosse zwischen Rücken- und Schwanzflosse — typisches Erkennungsmerkmal der Salmoniden (Lachsfische)." },
    { term: "Fond blanc", topic: "saucen-fonds", definition: "Helle Grundbrühe (Fisch-, Kalbs-, Geflügel- oder Gemüsefond) — Basis für Veloutés." },
    { term: "Garverlust", topic: "fachrechnen", definition: "Gewichtsverlust beim Kochen, Braten oder Grillen (vor allem durch verdunstendes Wasser). Formel: Rohmenge − Garverlust = Reinmenge." },
    { term: "Glacieren (Fond)", topic: "saucen-fonds", definition: "Mehrfaches Ablöschen und Wiedereinkochen des Röstansatzes bei Grand Jus / Demiglace zur Farb- und Aromaintensivierung." },
    { term: "Goldbutt", topic: "fisch", definition: "Anderer Name für die Scholle wegen ihrer rötlich-orangefarbenen Punkte auf der braunen Oberseite." },
    { term: "Grand Jus", topic: "saucen-fonds", definition: "Große braune Grundbrühe aus gerösteten Kalbsknochen, Mirepoix und Gewürzbeutel (3–4 Std. gekocht); weitgehend neutral und vielseitig einsetzbar." },
    { term: "Graved Lachs", topic: "fisch", definition: "Mit Salz, Zucker und Dill ohne Hitze gebeizter Lachs (weichere Konsistenz, frisch-würziger Geschmack)." },
    { term: "HACCP-Farbcode", topic: "fisch", definition: "Farbcodierung für Schneidbretter zur Vermeidung von Kreuzkontaminationen — Blau steht für Fisch und Meeresfrüchte." },
    { term: "Intramuskuläres Fett", topic: "fleisch", definition: "Marmorierung: feine Fettäderchen im Muskelgewebe, die beim Garen für Saftigkeit, Aroma und Zartheit sorgen." },
    { term: "Kasslernacken", topic: "fleisch", definition: "Gepökelter und leicht geräucherter Schweinenacken, klassisch zu Grünkohl serviert." },
    { term: "Kollagen", topic: "fleisch", definition: "Strukturprotein im Bindegewebe. Wandelt sich bei langem Schmoren/Kochen ab ca. 60 °C in zarte Gelatine um." },
    { term: "Liaison", topic: "saucen-fonds", definition: "Bindung/Verfeinerung aus 3 Eigelb und ¼ l Sahne. Nach dem Einrühren darf die Sauce nicht mehr kochen." },
    { term: "Maillard-Reaktion", topic: "fleisch", definition: "Bräunungsreaktion zwischen Eiweißbausteinen und Zuckerbestandteilen ab ca. 140 °C — sorgt für Kruste und Röstaromen." },
    { term: "Maischolle", topic: "fisch", definition: "Im Mai gefangene Scholle; oft noch geschwächt von der Laichzeit (Jan.–April) und daher wässriger als Sommer-/Herbstschollen." },
    { term: "Malteser Sauce", topic: "saucen-fonds", definition: "Ableitung der Sauce Hollandaise, verfeinert mit Blutorangensaft (klassisch zu Spargel)." },
    { term: "Mirepoix", topic: "saucen-fonds", definition: "Röstgemüse aus Sellerie, Karotten (1/3) und Zwiebeln (2/3), walnussgroß geschnitten für braune Fonds/Saucen." },
    { term: "Mornaysauce", topic: "saucen-fonds", definition: "Ableitung der Béchamelsauce mit Liaison und geriebenem Käse, ideal zum Gratinieren." },
    { term: "MSC-Siegel", topic: "fisch", definition: "Marine Stewardship Council — Nachhaltigkeitssiegel für verantwortungsvoll gefangenen Wildfisch." },
    { term: "Nettopreis", topic: "fachrechnen", definition: "Preis ohne Mehrwertsteuer — entspricht in der Prozentrechnung immer 100 %." },
    { term: "Parüren", topic: "fachrechnen", definition: "Abschnitte von Fett, Sehnen und Häuten beim Parieren von Fleisch (Teil des Materialverlusts; oft für Fonds nutzbar)." },
    { term: "PSE-Fleischfehler", topic: "fleisch", definition: "Pale, Soft, Exudative — blasses, weiches, wässriges Schweinefleisch (Qualitätsmangel)." },
    { term: "Reduktion", topic: "saucen-fonds", definition: "Stark eingekochte, konzentrierte Würzflüssigkeit (z. B. aus Essig, Schalotten, Pfefferkörnern für Hollandaise/Béarnaise)." },
    { term: "Reinmenge", topic: "fachrechnen", definition: "Verwertbare, geputzte bzw. gegarte Menge nach Abzug des Material- oder Garverlusts." },
    { term: "Rohmenge", topic: "fachrechnen", definition: "Eingekaufte Ausgangsmenge vor dem Putzen, Parieren oder Garen — entspricht immer 100 %." },
    { term: "Roux", topic: "saucen-fonds", definition: "Mehlschwitze aus Fett (Butter) und Mehl zum Binden von Grundsaucen (hell für Velouté/Béchamel, braun für Demiglace)." },
    { term: "Saignant", topic: "fleisch", definition: "Französisch für „englisch“ (Medium Rare), Kerntemperatur ca. 50 °C." },
    { term: "Salmoniden", topic: "fisch", definition: "Familie der Lachsfische (Lachs, Forelle, Meerforelle, Saibling) mit typischer Fettflosse." },
    { term: "Sauce allemande", topic: "saucen-fonds", definition: "Deutsche Sauce: Kalbsvelouté verfeinert mit Kalbs-/Champignonfond, Liaison, Zitrone, Cayenne und Butterflocken." },
    { term: "Sauce Bordelaise", topic: "saucen-fonds", definition: "Ableitung der Demiglace mit Reduktion aus zerdrücktem Pfeffer, Schalotten, Thymian und rotem Bordeaux." },
    { term: "Tournieren", topic: "fachrechnen", definition: "In gleichmäßige, ansehnliche Form schneiden von Gemüse (z. B. Möhren, Kartoffeln) — erzeugt Putzverlust." },
    { term: "Velouté", topic: "saucen-fonds", definition: "Samtsauce — weiße Grundsauce aus hellem Fond (Fond blanc) und heller Mehlschwitze (Roux blanc)." },
    { term: "Wet Aging", topic: "fleisch", definition: "Vakuumreifung von Fleisch im Beutel — wirtschaftlich, wenig Gewichtsverlust, zartes Fleisch mit mildem Aroma." }
  ]
};
