(() => {
  'use strict';
  const $ = (selector, root) => (root || document).querySelector(selector);
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  let cameraScanner = null;
  let cameraStartPromise = null;
  let recognized = {};
  let sourceInfo = {};
  let sourceProductMeta = {};
  let importValidation = {state:'uncertain',message:'Noch keine Produktprüfung durchgeführt.'};
  let selectedImageFiles = [];
  let ocrRunning = false;
  let ocrRunId = 0;
  let lastAnalyzedMethod = 'barcode';
  let analysisMessage = '';

  let activeImportMethod = null;
  const importMethodNodes = {
    barcode: {status:'#beanImportStatus', ready:'Bereit – Barcode eingeben oder Code mit der Kamera scannen.'},
    website: {status:'#beanImportStatusWebsite', ready:'Bereit – Webadresse eingeben und auslesen.'},
    ocr: {status:'#beanImportStatusOcr', ready:'Bereit – Fotos oder Bilddateien hinzufügen.'}
  };
  function setActiveImportMethod(method) {
    const next = importMethodNodes[method] ? method : 'barcode';
    if (activeImportMethod !== next) {
      Object.keys(importMethodNodes).forEach(key => {
        const item = importMethodNodes[key];
        const statusNode = $(item.status);
        if (statusNode) statusNode.textContent = item.ready;
      });
      activeImportMethod = next;
    }
    Object.keys(importMethodNodes).forEach(key => {
      const item = importMethodNodes[key];
      const visible = key === activeImportMethod;
      const statusNode = $(item.status);
      if (statusNode) statusNode.style.display = visible ? 'block' : 'none';
    });
  }
  function status(message, method = 'barcode') {
    setActiveImportMethod(method);
    const node = $(importMethodNodes[method] ? importMethodNodes[method].status : importMethodNodes.barcode.status);
    if (node) node.textContent = message;
  }
  function currentImportMethod() {
    const type = String(sourceInfo.type || '');
    if (type === 'Foto/Bilddateien') return 'ocr';
    if (/^(Webseite|Webseitentext)/.test(type) || (type === 'QR-Code' && /^https?:\/\//i.test(sourceInfo.reference || ''))) return 'website';
    if (type) return 'barcode';
    return lastAnalyzedMethod || 'barcode';
  }
  async function stopCamera() {
    const scanner = cameraScanner;
    const starting = cameraStartPromise;
    cameraScanner = null;
    const reader = $('#beanImportReader');
    const cameraBack = $('#beanImportCameraBack');
    if (reader) reader.style.display = 'none';
    if (cameraBack) cameraBack.hidden = true;
    if (scanner) {
      if (starting) { try { await starting; } catch (error) {} }
      try { if (scanner.isScanning) await scanner.stop(); } catch (error) {}
      try { scanner.clear(); } catch (error) {}
    }
    if (cameraStartPromise === starting) cameraStartPromise = null;
    if (reader) { reader.innerHTML = ''; reader.style.display = 'none'; }
  }
  function closeDialog() {
    ocrRunId++;
    ocrRunning = false;
    stopCamera();
    $('#beanImportWarning')?.remove();
    $('#beanImportDialog')?.remove();
  }
  function openDialog() {
    closeDialog();
    const modal = document.createElement('div');
    modal.id = 'beanImportDialog';
    modal.style.cssText = 'position:fixed;inset:0;z-index:10020;background:rgba(0,0,0,.62);display:flex;align-items:flex-start;justify-content:center;padding:12px;overflow:auto';
    modal.innerHTML =
      '<section style="background:var(--card,#fff);color:var(--fg,#222);border:1px solid var(--bd,#ccc);border-radius:14px;padding:16px;width:min(680px,100%);margin:auto;max-height:calc(100vh - 24px);overflow:auto">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><h2 style="margin:0">Bohnen importieren</h2><button type="button" data-bi-close>Schließen</button></div>' +
      '<p class="m">Barcode, QR-Code, Webseite oder Verpackungsfoto verwenden. Baristiq prüft zuerst, ob die Angaben plausibel zu Kaffee gehören. Bei fremden oder unklaren Produkten erscheint ein Warnhinweis. Du entscheidest, ob du trotzdem fortfahren möchtest.</p>' +
      '<div class="c"><b>1. Barcode oder QR-Code</b>' +
      '<div class="row bean-import-code-actions"><button type="button" id="beanImportScan" class="p">Code mit Kamera scannen</button><button type="button" id="beanImportManualBarcodeToggle">Barcode manuell eingeben</button></div>' +
      '<div id="beanImportManualBarcodeEntry" hidden><label>Barcode (EAN/GTIN)<input id="beanImportBarcode" inputmode="numeric" autocomplete="off" placeholder="Barcode-Ziffern eingeben"></label><div class="row"><button type="button" id="beanImportBarcodeLookup">Produktdaten suchen</button></div></div>' +
      '<div id="beanImportReader" style="display:none;width:100%;max-width:520px;margin:12px auto;overflow:hidden;border-radius:8px"></div>' +
      '<button type="button" id="beanImportCameraBack" hidden style="margin:8px 0 10px;padding:10px 16px;min-height:44px">Zurück</button>' +
      '<div id="beanImportStatus" data-bean-import-status role="status" aria-live="polite" style="display:block;margin:10px 0;padding:12px 14px;border:1px solid var(--bd,#999);border-radius:9px;background:var(--card,#fff);color:var(--fg,#222);font-size:16px;font-weight:700;line-height:1.45;min-height:24px"></div>' +
      '' +
      '<div class="m">Die Kamera erkennt automatisch, ob es sich um einen QR-Code oder einen Strichcode handelt. QR-Codes werden ausschließlich mit der Kamera gelesen.</div></div>' +
      '<div class="c"><b>2. Webseite oder kopierter Webseitentext</b>' +
      '<label>Produkt-Webseite<input id="beanImportUrl" type="text" inputmode="url" autocomplete="url" autocapitalize="none" spellcheck="false" placeholder="www.roesterei.de oder roesterei.de"></label>' +
      '<div class="row"><button type="button" id="beanImportFetch">Webseite auslesen</button></div>' +
      '<div id="beanImportStatusWebsite" data-bean-import-status role="status" aria-live="polite" style="display:block;margin:10px 0;padding:12px 14px;border:1px solid var(--bd,#999);border-radius:9px;background:var(--card,#fff);color:var(--fg,#222);font-size:16px;font-weight:700;line-height:1.45;min-height:24px">Bereit – Webadresse eingeben und auslesen.</div>' +
      '' +
      '<label>Alternativ: Text von der Webseite hier einfügen<textarea id="beanImportPastedText" rows="4" placeholder="Produktbeschreibung kopieren und hier einfügen"></textarea></label>' +
      '<button type="button" id="beanImportPastedAnalyze">Eingefügten Webseitentext prüfen</button>' +
      '</div>' +
      '<style>#beanImportDialog #beanImportImages{font:inherit;font-size:inherit;max-width:100%}#beanImportDialog #beanImportImages::file-selector-button{font:inherit;min-height:44px;padding:8px 12px;margin-right:10px}</style>' +
      '<div class="c"><b>3. Fotos oder Bilddateien erfassen</b>' +
      '<label>Ein oder mehrere Fotos oder Bilddateien hinzufügen<input id="beanImportImages" type="file" accept="image/*" multiple></label>' +
      '<div class="m">Du kannst mehrere Ansichten nacheinander hinzufügen, zum Beispiel Vorderseite, Rückseite und Seitenansicht. Die Erkennung startet erst, wenn du sie ausdrücklich auslöst.</div>' +
      '<div id="beanImportFileSelection" hidden style="margin-top:10px"><div id="beanImportFileNames" style="display:grid;gap:7px"></div></div>' +
      '<div class="m">Die Texterkennung läuft lokal im Browser. Die Bilder werden nicht an einen KI-Dienst oder OCR-Server übertragen. Beim ersten Einsatz wird die OCR-Programmbibliothek samt Sprachdaten aus dem Internet geladen.</div>' +
      '<div class="row" style="display:flex;flex-wrap:nowrap;gap:8px;margin-top:10px">' +
      '<button type="button" id="beanImportOcr" disabled style="flex:1;min-width:0">Alle Fotos erkennen</button>' +
      '<button type="button" id="beanImportClearFiles" disabled style="flex:1;min-width:0">Alle Fotos verwerfen</button>' +
      '</div>' +
      '<div class="m" style="margin-top:7px">Du kannst alle ausgewählten Fotos gemeinsam erkennen lassen oder die gesamte Auswahl verwerfen. Die Texterkennung läuft lokal im Browser; die Bilder werden nicht an einen OCR-Server übertragen. Beim ersten Einsatz wird die Programmbibliothek samt Sprachdaten aus dem Internet geladen.</div>' +
      '<div id="beanImportStatusOcr" data-bean-import-status role="status" aria-live="polite" style="display:block;margin:10px 0;padding:12px 14px;border:1px solid var(--bd,#999);border-radius:9px;background:var(--card,#fff);color:var(--fg,#222);font-size:16px;font-weight:700;line-height:1.45;min-height:24px">Bereit – Fotos oder Bilddateien hinzufügen.</div>' +
      '</div>' +
      '<div class="c"><b>Über OCR – Analyse erkannte Daten</b><textarea id="beanImportText" rows="7" placeholder="Hier erscheinen erkannte Texte. Du kannst sie auch direkt bearbeiten oder einfügen."></textarea>' +
      '<div id="beanImportPreview" class="c" hidden></div>' +
      '<div class="row"><button type="button" id="beanImportAnalyze" class="p">Angaben erkennen</button><button type="button" id="beanImportOcrBack">Zurück</button></div></div>' +
      '<div class="row" style="justify-content:flex-end"><button type="button" data-bi-close>Abbrechen</button><button type="button" id="beanImportApply" class="p" disabled>In Bohnenformular übernehmen</button></div>' +
      '</section>';
    document.body.appendChild(modal);
    recognized = {};
    analysisMessage = '';
    sourceInfo = {};
    sourceProductMeta = {};
    selectedImageFiles = [];
    ocrRunning = false;
    importValidation = {state:'uncertain',message:'Noch keine Produktprüfung durchgeführt.'};
    renderImageSelection();
    activeImportMethod = null;
    lastAnalyzedMethod = 'barcode';
    setActiveImportMethod('barcode');
    const analyzeButton = $('#beanImportAnalyze', modal);
    if (analyzeButton) analyzeButton.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      const method = currentImportMethod();
      try {
        status('Angaben werden geprüft …', method);
        analyzeText(method);
      } catch (error) {
        console.error('Baristiq Bohnenimport: Angaben erkennen fehlgeschlagen', error);
        recognized = {};
        importValidation = {state:'uncertain',message:'Die Angaben konnten nicht ausgewertet werden. Bitte prüfe den Text und versuche es erneut.'};
        analysisMessage = 'Die Angaben konnten nicht ausgewertet werden. Bitte prüfe den Text und versuche es erneut.';
        renderPreview(method);
        if (method === 'ocr') status('Texterkennung abgeschlossen.', 'ocr');
        else {
          status('Prüfung abgeschlossen.', method);
          $('#beanImportWarning')?.scrollIntoView({block:'nearest',behavior:'smooth'});
        }
      }
    });
    $('#beanImportText', modal).addEventListener('input', () => {
      const method = currentImportMethod();
      setActiveImportMethod(method);
      lastAnalyzedMethod = method;
      recognized = {};
      analysisMessage = '';
      importValidation = {state:'uncertain',message:'Der Text wurde geändert. Bitte „Angaben erkennen“ erneut betätigen.'};
      $('#beanImportApply', modal).disabled = true;
      const preview = $('#beanImportPreview');
      if (preview) { preview.innerHTML = ''; preview.hidden = true; }
      status('Text geändert – bereit zur erneuten Prüfung.', method);
    });
    $('#beanImportPastedText', modal).addEventListener('input', () => { recognized = {}; importValidation = {state:'uncertain',message:'Eingefügter Text geändert – bitte mit der Schaltfläche prüfen.'}; $('#beanImportApply', modal).disabled = true; });
  }

  function renderImageSelection() {
    const selection = $('#beanImportFileSelection');
    const names = $('#beanImportFileNames');
    const input = $('#beanImportImages');
    const clear = $('#beanImportClearFiles');
    const recognize = $('#beanImportOcr');
    if (selection) selection.hidden = selectedImageFiles.length === 0;
    if (names) {
      names.innerHTML = selectedImageFiles.map((file, index) =>
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid var(--bd);border-radius:8px;padding:7px 9px">' +
        '<span class="m" style="min-width:0;overflow-wrap:anywhere">' + esc(file.name) + '</span>' +
        '<button type="button" data-bi-remove-image="' + index + '"' + (ocrRunning ? ' disabled' : '') + ' style="flex:0 0 auto;font-size:12px;padding:5px 8px">Einzeln entfernen</button></div>'
      ).join('');
    }
    if (input) input.disabled = ocrRunning;
    if (clear) clear.disabled = ocrRunning || selectedImageFiles.length === 0;
    if (recognize) {
      recognize.disabled = ocrRunning || selectedImageFiles.length === 0;
      recognize.textContent = ocrRunning ? 'Erkennung läuft …' : 'Alle Fotos erkennen';
    }
  }

  function resetPhotoRecognition() {
    recognized = {};
    analysisMessage = '';
    sourceProductMeta = {};
    importValidation = {state:'uncertain',message:'Noch keine Produktprüfung durchgeführt.'};
    const text = $('#beanImportText');
    const preview = $('#beanImportPreview');
    const apply = $('#beanImportApply');
    if (text) text.value = '';
    if (preview) preview.hidden = true;
    if (apply) apply.disabled = true;
    $('#beanImportWarning')?.remove();
    sourceInfo = {};
  }

  function loadScript(url) {
    return new Promise((resolve, reject) => {
      if (window.Tesseract) return resolve(window.Tesseract);
      const existing = document.querySelector('script[data-bean-ocr]');
      if (existing) {
        existing.addEventListener('load', () => resolve(window.Tesseract), {once:true});
        existing.addEventListener('error', reject, {once:true});
        return;
      }
      const script = document.createElement('script');
      script.src = url;
      script.async = true;
      script.dataset.beanOcr = '1';
      script.onload = () => window.Tesseract ? resolve(window.Tesseract) : reject(new Error('OCR-Bibliothek konnte nicht initialisiert werden.'));
      script.onerror = () => reject(new Error('OCR-Bibliothek konnte nicht geladen werden.'));
      document.head.appendChild(script);
    });
  }

  function normalizeText(text) {
    return String(text || '').replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').replace(/\r/g, '\n');
  }
  function capture(text, patterns) {
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match[1]) return match[1].trim().replace(/[.,;:]+$/, '');
    }
    return '';
  }
  function parseBeanText(raw) {
    const text = normalizeText(raw);
    const result = {};
    const lines = text.split(/\n+/).map(line => line.trim()).filter(Boolean);
    const title = capture(text, [
      /(?:Produktname|Kaffee|Coffee|Name|Sorte)\s*[:\-]\s*([^\n]{2,100})/i
    ]);
    if (title) result.name = title;
    else if (lines.length && lines[0].length <= 100 && !/\b(100\s*%|arabica|robusta|röstung|roast|herkunft|origin)\b/i.test(lines[0])) result.name = lines[0];

    const roaster = capture(text, [/(?:Röster|Rösterei|Hersteller|Marke|Roasted by|Roaster|Brand)\s*[:\-]\s*([^\n]{2,100})/i]);
    if (roaster) result.roaster = roaster;

    let arabica = capture(text, [/(?:Arabica(?:[- ]Anteil)?|Arabica content)\s*[:\-]?\s*(\d{1,3}(?:[.,]\d+)?)\s*%/i, /(\d{1,3}(?:[.,]\d+)?)\s*%\s*Arabica\b/i]);
    let robusta = capture(text, [/(?:Robusta(?:[- ]Anteil)?|Robusta content)\s*[:\-]?\s*(\d{1,3}(?:[.,]\d+)?)\s*%/i, /(\d{1,3}(?:[.,]\d+)?)\s*%\s*Robusta\b/i]);
    if (arabica && Number(arabica.replace(',','.')) <= 100) result.ara = arabica.replace(',','.');
    if (robusta && Number(robusta.replace(',','.')) <= 100) result.rob = robusta.replace(',','.');

    const roast = capture(text, [/(?:Röstgrad|Röstung|Roast level|Roasting)\s*[:\-]\s*(hell|mittel|dunkel|light|medium|dark)/i]);
    if (roast) {
      const value = roast.toLowerCase();
      result.roast = /hell|light/.test(value) ? 'Hell' : /mittel|medium/.test(value) ? 'Mittel' : 'Dunkel';
    }
    const country = capture(text, [/(?:Ursprungsland|Herkunft(?:sland)?|Origin|Country)\s*[:\-]\s*([^\n,;]{2,70})/i]);
    if (country) result.country = country;
    const region = capture(text, [/(?:Region|Anbaugebiet|Growing region|Region of origin)\s*[:\-]\s*([^\n;]{2,100})/i]);
    if (region) result.region = region;
    const farm = capture(text, [/(?:Farm|Finca|Produzent|Producer|Kooperative|Cooperative)\s*[:\-]\s*([^\n;]{2,100})/i]);
    if (farm) result.farm = farm;
    const variety = capture(text, [/(?:Varietät|Varietät(?:en)?|Variety|Cultivar)\s*[:\-]\s*([^\n;]{2,100})/i]);
    if (variety) result.variety = variety;
    const processing = capture(text, [/(?:Aufbereitung|Processing|Process)\s*[:\-]\s*([^\n;]{2,100})/i]);
    if (processing) result.processing = processing;
    const roastDate = capture(text, [/(?:Röstdatum|Roast date)\s*[:\-]\s*(\d{4}-\d{2}-\d{2}|\d{1,2}[./-]\d{1,2}[./-]\d{2,4})/i]);
    if (roastDate) {
      const iso = roastDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      const de = roastDate.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})$/);
      if (iso) result.roastDate = roastDate;
      else if (de) result.roastDate = de[3].length === 2 ? '20' + de[3] + '-' + de[2].padStart(2,'0') + '-' + de[1].padStart(2,'0') : de[3] + '-' + de[2].padStart(2,'0') + '-' + de[1].padStart(2,'0');
    }
    return result;
  }

  function hasProductIdentity(raw) {
    const text = normalizeText(raw);
    const explicit = capture(text, [/(?:Produktname|Kaffee|Coffee|Name|Sorte)\s*[:\-]\s*([^\n]{2,100})/i]);
    const firstLine = text.split(/\n+/).map(line => line.trim()).find(Boolean) || '';
    const candidate = (explicit || firstLine).replace(/[.,;:]+$/, '').trim();
    if (!candidate || !/[A-Za-zÄÖÜäöüß]{2,}/i.test(candidate)) return false;
    const words = candidate.toLocaleLowerCase('de-DE').match(/[a-zäöüß0-9]+/g) || [];
    const generic = new Set(['100','arabica','robusta','kaffee','coffee','espresso','bohnen','bohne','röstung','röstgrad','herkunft','origin','roast','roasting','weight','netto','inhalt','ingredients','barcode','ean','gtin']);
    if (!words.some(word => !generic.has(word))) return false;
    if (/^(?:\d+(?:[.,]\d+)?\s*(?:g|kg|ml|l)|\d{8,14})$/i.test(candidate)) return false;
    return true;
  }

  function classifyBeanSource(raw, meta) {
    const text = normalizeText([
      raw || '',
      meta?.name || '',
      meta?.categories || '',
      Array.isArray(meta?.categoriesTags) ? meta.categoriesTags.join(' ') : '',
      meta?.ingredients || '',
      meta?.labels || ''
    ].join(' ')).toLocaleLowerCase('de-DE');
    const categories = normalizeText([
      meta?.categories || '',
      Array.isArray(meta?.categoriesTags) ? meta.categoriesTags.join(' ') : ''
    ].join(' ')).toLocaleLowerCase('de-DE');
    const hasCoffeeCategory = /kaffee|coffee|espresso|arabica|robusta/.test(categories);
    const hasNonCoffeeCategory = /waschmittel|detergent|schokolade|chocolate|süsswaren|confectionery|snack|shampoo|kosmetik|cosmetic|reiniger|cleaning|pet food|tierfutter/.test(categories);
    const strongCoffee = /\b(?:arabica|robusta|kaffeebohnen?|coffee beans?|whole bean coffee|gemahlener kaffee|ground coffee|röstgrad|röstdatum|roast date|rösterei|roastery|roaster)\b/i.test(text);
    const generalCoffee = /\b(?:kaffee|coffee|espresso|café)\b/i.test(text);
    const nonCoffee = /\b(?:waschmittel|spülmittel|detergent|shampoo|zahnpasta|toothpaste|schokolade|chocolate|gummibärchen|süßigkeit|candy|snack|reiniger|cleaner|hund|katzenfutter|dog food|cat food)\b/i.test(text);
    if ((hasNonCoffeeCategory && !strongCoffee) || (nonCoffee && !strongCoffee && !hasCoffeeCategory)) {
      return {state:'rejected',message:'Die erkannten Produktdaten sprechen eher dafür, dass es sich nicht um Kaffee handelt. Bitte prüfe die Produktzuordnung.'};
    }
    if (hasCoffeeCategory || strongCoffee || generalCoffee) {
      return {state:'coffee',message:'Kaffee-Bezug erkannt. Bitte die einzelnen Angaben weiterhin mit der Verpackung bzw. Originalquelle vergleichen.'};
    }
    return {state:'uncertain',message:'Die Angaben enthalten keinen eindeutigen Hinweis auf Kaffee oder Kaffeebohnen. Bitte prüfe die Produktzuordnung und die erkannten Angaben.'};
  }


  function renderPreview(method = 'barcode') {
    setActiveImportMethod(method);
    const box = $('#beanImportPreview');
    const apply = $('#beanImportApply');
    if (!box || !apply) return;
    const labels = {name:'Name/Sorte',roaster:'Röster',ara:'Arabica-Anteil',rob:'Robusta-Anteil',roast:'Röstgrad',country:'Ursprungsland',region:'Region/Anbaugebiet',farm:'Farm/Produzent',variety:'Varietät',processing:'Aufbereitung',roastDate:'Röstdatum'};
    const keys = Object.keys(recognized);
    const summaryMarkup = method === 'ocr' && analysisMessage
      ? '<div class="m" style="margin-bottom:8px">' + esc(analysisMessage) + '</div>'
      : '';
    const textField = $('#beanImportText');
    if (method === 'ocr' && textField && box.previousElementSibling !== textField) {
      textField.insertAdjacentElement('afterend', box);
    }
    box.hidden = false;
    document.querySelectorAll('[data-bean-import-warning]').forEach(node => { node.innerHTML = ''; });
    const warningStates = importValidation.state !== 'coffee';
    const warningTitle = importValidation.state === 'rejected' ? 'Produkt möglicherweise keine Kaffeebohne' : 'Kaffee-Zuordnung nicht eindeutig';
    const warningReason = importValidation.message || (importValidation.state === 'rejected'
      ? 'Die erkannten Produktdaten sprechen eher dagegen, dass es sich um Kaffeebohnen handelt.'
      : 'Baristiq kann anhand der erkannten Angaben nicht sicher bestätigen, dass es sich um Kaffeebohnen handelt.');
    let warningMarkup = '';
    if (warningStates) {
      warningMarkup =
        '<div id="beanImportWarning" role="alert" style="margin:12px 0 6px;padding:' + '11px 13px' + ';border:' + '1px solid var(--bd)' + ';border-left-width:' + '3px' + ';border-radius:9px;background:color-mix(in srgb,var(--ac) ' + '7%' + ',var(--card));color:var(--fg);font-size:' + '14px' + ';font-weight:' + '400' + ';line-height:1.5">' +
          '<div style="font-size:' + '15px' + ';font-weight:750;margin-bottom:6px">' + esc(warningTitle) + '</div>' +
          '<div>' + esc(warningReason) + '</div>' +
          '<div style="margin-top:7px">Bitte prüfe die Angaben. Möchtest du sie trotzdem übernehmen?</div>' +
          '<div style="display:flex;justify-content:flex-start;flex-wrap:wrap;gap:8px;margin-top:11px">' +
            '<button type="button" id="beanImportWarningBack" style="font-size:' + '14px' + ';padding:8px 12px">Zurück</button>' +
            '<button type="button" id="beanImportWarningContinue" class="p" style="font-size:' + '14px' + ';padding:8px 12px">Trotzdem übernehmen</button>' +
          '</div>' +
        '</div>';
    }
    box.innerHTML = summaryMarkup + '<b>Erkannte Angaben – bitte vor dem Speichern kontrollieren</b>' +
      (keys.length ? keys.map(key => '<div class="record-view-row"><b>' + esc(labels[key] || key) + '</b><span>' + esc(recognized[key]) + '</span></div>').join('') :
      '<div class="m">Es wurden noch keine eindeutig zuordenbaren Bohnenangaben erkannt. Du kannst den Text ergänzen oder die Bohne manuell erfassen.</div>') +
      '<div class="m">Die Erkennung ist eine Lesehilfe. Werte werden nicht automatisch ergänzt oder geraten.</div>' + warningMarkup;
    apply.disabled = !keys.length;
    if (method === 'ocr') {
      requestAnimationFrame(() => {
        if (box.isConnected && !box.hidden) box.scrollIntoView({block:'end',behavior:'smooth'});
      });
    }
  }
  async function lookupBarcode() {
    const code = ($('#beanImportBarcode')?.value || '').replace(/\D/g, '');
    if (!/^(8|12|13|14)$/.test(String(code.length)) || !code) {
      status('Bitte einen gültigen Barcode mit 8, 12, 13 oder 14 Ziffern eingeben.');
      return;
    }
    recognized = {};
    sourceProductMeta = {};
    importValidation = {state:'uncertain',message:'Produktdaten werden geprüft.'};
    $('#beanImportText').value = '';
    $('#beanImportPreview').hidden = true;
    $('#beanImportApply').disabled = true;
    status('Suche Produktdaten zum Barcode …');
    try {
      const response = await fetch('https://world.openfoodfacts.org/api/v2/product/' + encodeURIComponent(code) + '.json?fields=product_name,brands,origins,labels,ingredients_text,quantity,categories,categories_tags');
      if (!response.ok) throw new Error('Produktdatenquelle antwortet nicht.');
      const data = await response.json();
      if (data.status !== 1 || !data.product) {
        status('Zu diesem Barcode wurden keine Produktdaten gefunden. QR-Code, Webseite oder Verpackungsfoto verwenden.');
        return;
      }
      const p = data.product;
      sourceProductMeta = {name:p.product_name || '',categories:p.categories || '',categoriesTags:p.categories_tags || [],ingredients:p.ingredients_text || '',labels:p.labels || ''};
      const text = [
        p.product_name || '', p.brands ? 'Röster: ' + p.brands : '',
        p.origins ? 'Herkunft: ' + p.origins : '', p.labels || '',
        p.ingredients_text || '', p.categories ? 'Produktkategorien: ' + p.categories : '', p.quantity || ''
      ].filter(Boolean).join('\n');
      $('#beanImportText').value = text;
      sourceInfo = {type:'Barcode',reference:code};
      status('Produktdatensatz gefunden. Prüfe zuerst, ob es sich um Kaffee handelt …');
      analyzeText();
    } catch (error) {
      status('Die Barcode-Suche war nicht möglich: ' + error.message + '. Du kannst die Ziffern trotzdem als Suchhinweis verwenden oder andere Importwege nutzen.');
    }
  }

  function analyzeText(method) {
    const report = message => {
      analysisMessage = message;
      if (method === 'ocr') status('Texterkennung abgeschlossen.', 'ocr');
      else status(message, method);
    };
    if (!method) method = currentImportMethod();
    lastAnalyzedMethod = method;
    const raw = $('#beanImportText')?.value || '';
    recognized = parseBeanText(raw);
    if (sourceInfo.type === 'Foto/Bilddateien' && !hasProductIdentity(raw)) {
      recognized = {};
      importValidation = {state:'uncertain',message:'Keine eindeutige Produktbezeichnung erkannt. Bitte ein Foto mit gut lesbarem Produktnamen hinzufügen oder den Namen im Textfeld ergänzen und erneut prüfen.'};
      report('Prüfung abgeschlossen. Bitte das Ergebnis unten beachten.');
      renderPreview(method);
      if (method !== 'ocr') $('#beanImportWarning')?.scrollIntoView({block:'nearest',behavior:'smooth'});
      return;
    }
    importValidation = classifyBeanSource(raw, sourceProductMeta);
    if (importValidation.state === 'rejected' || importValidation.state === 'uncertain') {
      report('Prüfung abgeschlossen. Bitte das Ergebnis unten beachten.');
      renderPreview(method);
      if (method !== 'ocr') $('#beanImportWarning')?.scrollIntoView({block:'nearest',behavior:'smooth'});
    } else {
      report(Object.keys(recognized).length ? Object.keys(recognized).length + ' Angaben erkannt. ' + importValidation.message : 'Kaffee-Bezug erkannt, aber noch keine Bohnenfelder eindeutig zugeordnet. Bitte Text ergänzen.');
      renderPreview(method);
    }
  }

  async function fetchWebsite() {
    let url = ($('#beanImportUrl')?.value || '').trim();
    if (!url) {
      status('Bitte die Webadresse eingeben.', 'website');
      return;
    }
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(url)) url = 'https://' + url;
    if (!/^https?:\/\//i.test(url)) {
      status('Bitte eine gültige Webadresse mit http:// oder https:// eingeben.', 'website');
      return;
    }
    $('#beanImportUrl').value = url;
    sourceInfo = {type:'Webseite',reference:url};
    sourceProductMeta = {};
    status('Versuche, die Produktseite direkt auszulesen …', 'website');
    try {
      const response = await fetch(url, {method:'GET',mode:'cors'});
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const title = doc.querySelector('meta[property="og:title"]')?.content || doc.title || '';
      const description = doc.querySelector('meta[name="description"]')?.content || doc.querySelector('meta[property="og:description"]')?.content || '';
      const bodyText = (doc.body?.innerText || doc.body?.textContent || '').slice(0, 30000);
      $('#beanImportText').value = [title, description, bodyText].filter(Boolean).join('\n');
      analyzeText('website');
    } catch (error) {
      const node = $('#beanImportStatusWebsite');
      if (node) {
        node.textContent = 'Die Webseite lässt sich aus Baristiq nicht direkt auslesen (häufig durch Browser-Sicherheitsregeln/CORS). Bitte einen Screenshot erstellen oder den Produkttext kopieren und unten einfügen.';
        const actions = document.createElement('div');
        actions.style.cssText = 'display:flex;justify-content:flex-start;margin-top:9px';
        const back = document.createElement('button');
        back.type = 'button';
        back.id = 'beanImportWebsiteBack';
        back.textContent = 'Zurück';
        back.style.cssText = 'font-size:13px;padding:6px 10px';
        actions.appendChild(back);
        node.appendChild(actions);
      }
    }
  }

  async function runOcr() {
    const files = selectedImageFiles.slice();
    if (!files.length) {
      status('Bitte zuerst Fotos oder Bilddateien hinzufügen.', 'ocr');
      return;
    }
    const runId = ++ocrRunId;
    ocrRunning = true;
    renderImageSelection();
    status('Lade die lokale OCR-Bibliothek. Die Bilder bleiben auf diesem Gerät …', 'ocr');
    try {
      const Tesseract = await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
      if (runId !== ocrRunId) return;
      let combined = '';
      for (let i = 0; i < files.length; i++) {
        if (runId !== ocrRunId) return;
        status('Lese Bild ' + (i + 1) + ' von ' + files.length + ' lokal im Browser aus …', 'ocr');
        const result = await Tesseract.recognize(files[i], 'deu+eng', {
          logger: message => {
            if (runId === ocrRunId && message.status === 'recognizing text' && message.progress) status('Texterkennung: Bild ' + (i + 1) + ' von ' + files.length + ' · ' + Math.round(message.progress * 100) + ' %', 'ocr');
          }
        });
        if (runId !== ocrRunId) return;
        combined += (combined ? '\n\n' : '') + (result.data?.text || '');
      }
      if (runId !== ocrRunId) return;
      const textField = $('#beanImportText');
      if (!textField) return;
      textField.value = combined;
      recognized = {};
      analysisMessage = '';
      sourceProductMeta = {};
      sourceInfo = {type:'Foto/Bilddateien',reference:files.map(file => file.name).join(', ')};
      lastAnalyzedMethod = 'ocr';
      importValidation = {state:'uncertain',message:'Der erkannte Text wurde noch nicht als Produkt geprüft.'};
      const preview = $('#beanImportPreview');
      const apply = $('#beanImportApply');
      if (preview) { preview.innerHTML = ''; preview.hidden = true; }
      if (apply) apply.disabled = true;
      $('#beanImportWarning')?.remove();
      status('Texterkennung abgeschlossen. Bitte den erkannten Text prüfen oder korrigieren und anschließend „Angaben erkennen“ wählen.', 'ocr');
    } catch (error) {
      if (runId !== ocrRunId) return;
      status('Texterkennung konnte nicht gestartet werden: ' + error.message + '. Prüfe die Internetverbindung und versuche es erneut.', 'ocr');
    } finally {
      if (runId === ocrRunId) {
        ocrRunning = false;
        renderImageSelection();
      }
    }
  }

  async function startCameraScan() {
    const Html5Qrcode = window.Html5Qrcode;
    if (!navigator.mediaDevices?.getUserMedia) { status('Dieser Browser stellt keinen Kamerazugriff bereit. Bitte Baristiq über HTTPS öffnen und die Kamera-Berechtigung in iOS prüfen.'); return; }
    if (!Html5Qrcode) { status('Der Kamera-Scanner ist noch nicht geladen. Bitte kurz warten und erneut versuchen.'); return; }
    const reader = $('#beanImportReader');
    if (!reader) { status('Der Kamera-Bereich wurde nicht gefunden.'); return; }
    reader.style.display = 'block';
    const cameraBack = $('#beanImportCameraBack');
    if (cameraBack) cameraBack.hidden = false;
    status('Bitte den Kamerazugriff erlauben. Danach den Code in den Rahmen halten …');
    try {
      if (cameraScanner) await stopCamera();
      const formats = window.Html5QrcodeSupportedFormats || {};
      const supportedFormats = [formats.QR_CODE,formats.EAN_13,formats.EAN_8,formats.UPC_A,formats.UPC_E,formats.CODE_128].filter(value => value !== undefined);
      const scanner = new Html5Qrcode('beanImportReader',{verbose:false,formatsToSupport:supportedFormats.length?supportedFormats:undefined,useBarCodeDetectorIfSupported:false});
      cameraScanner = scanner;
      const startPromise = scanner.start({facingMode:'environment'},{fps:10,qrbox:{width:260,height:170},aspectRatio:1.777},async decodedText => {
        if (cameraScanner !== scanner) return;
        const value = String(decodedText || '').trim();
        sourceProductMeta = {};
        await stopCamera();
        const isDigits = value.length >= 8 && value.length <= 14 && [...value].every(ch => ch >= '0' && ch <= '9');
        if (isDigits) {
          const barcodeField = $('#beanImportBarcode');
          if (barcodeField) barcodeField.value = value;
          sourceInfo={type:'Barcode',reference:value};
          status('Barcode erkannt: '+value+'. Produktsuche läuft …');
          await lookupBarcode();
        } else {
          sourceInfo={type:'QR-Code',reference:value};
          if(/^https?:\/\//i.test(value)){ $('#beanImportUrl').value=value; status('QR-Code erkannt. Webadresse übernommen. Bitte „Webseite auslesen“ wählen.', 'website'); }
          else { $('#beanImportText').value=value; analyzeText(); status('QR-Code erkannt. Inhalt übernommen. Bitte die erkannten Angaben prüfen.'); }
        }
      },() => {});
      cameraStartPromise = startPromise;
      await startPromise;
      if (cameraStartPromise === startPromise) cameraStartPromise = null;
      if (cameraScanner === scanner) status('Kamera aktiv. Code in den Rahmen halten …');
    } catch (error) { await stopCamera(); status('Kamera konnte nicht gestartet werden: '+(error?.message||'Bitte Kamerazugriff erlauben. Prüfe die Kamera-Berechtigung für Safari bzw. die verwendete App in den iOS-Einstellungen.')+' Du kannst alternativ den Barcode manuell eingeben.'); }
  }
  function showImportWarning() {
    renderPreview(lastAnalyzedMethod);
    if (lastAnalyzedMethod !== 'ocr') $('#beanImportWarning')?.scrollIntoView({block:'nearest',behavior:'smooth'});
  }

  function applyToBeanForm(warningConfirmed = false) {
    if (!Object.keys(recognized).length) return;
    if (importValidation.state !== 'coffee' && !warningConfirmed) { showImportWarning(); return; }
    const values = Object.assign({}, recognized);
    const meta = {source:sourceInfo.type || 'Manuelle Texterfassung',reference:sourceInfo.reference || '',importedAt:new Date().toISOString()};
    closeDialog();
    if (typeof entForm !== 'function') {
      status('Das Bohnenformular konnte nicht geöffnet werden.');
      return;
    }
    entForm('beans');
    const form = $('#ef');
    if (!form) return;
    Object.keys(values).forEach(key => {
      const field = form.elements[key];
      if (field && values[key] !== '') field.value = values[key];
    });
    const hidden = document.createElement('input');
    hidden.type = 'hidden';
    hidden.name = 'importMeta';
    hidden.value = JSON.stringify(meta);
    form.appendChild(hidden);
    const note = form.elements.note;
    if (note && !note.value) note.value = 'Importquelle: ' + meta.source + (meta.reference ? ' · ' + meta.reference : '') + '. Bitte Angaben anhand der Originalquelle prüfen.';
    const heading = document.createElement('div');
    heading.className = 'm';
    heading.textContent = 'Importvorschlag aus ' + meta.source + '. Bitte alle übernommenen Werte kontrollieren und fehlende Angaben ergänzen.';
    form.insertBefore(heading, form.querySelector('.row'));
  }

  document.addEventListener('click', async event => {
    try {
      const rawTarget = event.target instanceof Element ? event.target : event.target?.parentElement;
      const target = rawTarget?.closest('button') || rawTarget;
      if (!target) return;
    if (target.closest('[data-a="bean-import-open"]')) { openDialog(); return; }
    if (target.closest('[data-bi-close]')) { closeDialog(); return; }
    if (target.id === 'beanImportBarcodeLookup') { lookupBarcode(); return; }
    if (target.id === 'beanImportManualBarcodeToggle') { const entry=$('#beanImportManualBarcodeEntry'); if(entry){ await stopCamera(); entry.hidden=!entry.hidden; if(!entry.hidden) $('#beanImportBarcode')?.focus(); } return; }
    if (target.id === 'beanImportScan') { startCameraScan(); return; }
    if (target.id === 'beanImportCameraBack') { await stopCamera(); return; }
    if (target.id === 'beanImportFetch') { fetchWebsite(); return; }
    if (target.id === 'beanImportWebsiteBack') {
      const url = $('#beanImportUrl');
      const pasted = $('#beanImportPastedText');
      const text = $('#beanImportText');
      const preview = $('#beanImportPreview');
      const apply = $('#beanImportApply');
      if (url) url.value = '';
      if (pasted) pasted.value = '';
      if (text) text.value = '';
      recognized = {};
      sourceInfo = {};
      sourceProductMeta = {};
      importValidation = {state:'uncertain',message:'Noch keine Produktprüfung durchgeführt.'};
      if (preview) { preview.innerHTML = ''; preview.hidden = true; }
      if (apply) apply.disabled = true;
      const warning = $('#beanImportWarningWebsite');
      if (warning) warning.innerHTML = '';
      status('Bereit – Webadresse eingeben und auslesen.', 'website');
      return;
    }
    if (target.id === 'beanImportPastedAnalyze') {
      const pasted = ($('#beanImportPastedText')?.value || '').trim();
      if (!pasted) { status('Bitte zuerst den Produkttext in das Textfeld einfügen.', 'website'); return; }
      $('#beanImportText').value = pasted;
      sourceProductMeta = {};
      sourceInfo = {type:'Webseitentext (manuell eingefügt)',reference:($('#beanImportUrl')?.value || '').trim()};
      analyzeText('website');
      return;
    }
    if (target.id === 'beanImportClearFiles') {
      if (ocrRunning) return;
      selectedImageFiles = [];
      resetPhotoRecognition();
      renderImageSelection();
      status('Alle Fotos entfernt. Du kannst eine neue Auswahl zusammenstellen.', 'ocr');
      return;
    }
    const removeImage = target.closest('[data-bi-remove-image]');
    if (removeImage) {
      if (ocrRunning) return;
      const index = Number(removeImage.getAttribute('data-bi-remove-image'));
      if (Number.isInteger(index) && index >= 0 && index < selectedImageFiles.length) {
        const removed = selectedImageFiles.splice(index, 1)[0];
        resetPhotoRecognition();
        renderImageSelection();
        status('„' + removed.name + '“ entfernt. ' + selectedImageFiles.length + ' weitere ' + (selectedImageFiles.length === 1 ? 'Datei ist' : 'Dateien sind') + ' noch ausgewählt.', 'ocr');
      }
      return;
    }
    if (target.id === 'beanImportOcrBack') {
      if (ocrRunning) return;
      selectedImageFiles = [];
      const input = $('#beanImportImages');
      const text = $('#beanImportText');
      const preview = $('#beanImportPreview');
      const apply = $('#beanImportApply');
      if (input) input.value = '';
      if (text) text.value = '';
      resetPhotoRecognition();
      if (preview) { preview.innerHTML = ''; preview.hidden = true; }
      if (apply) apply.disabled = true;
      const warning = $('#beanImportWarningOcr');
      if (warning) warning.innerHTML = '';
      renderImageSelection();
      lastAnalyzedMethod = 'barcode';
      status('Bereit – Fotos oder Bilddateien hinzufügen.', 'ocr');
      return;
    }
    if (target.id === 'beanImportOcr') { runOcr(); return; }
    if (target.id === 'beanImportWarningBack') {
      await stopCamera();
      const method = lastAnalyzedMethod;
      recognized = {};
      sourceInfo = {};
      sourceProductMeta = {};
      importValidation = {state:'uncertain',message:'Noch keine Produktprüfung durchgeführt.'};
      const text = $('#beanImportText');
      const preview = $('#beanImportPreview');
      const apply = $('#beanImportApply');
      if (text) text.value = '';
      if (preview) { preview.innerHTML = ''; preview.hidden = true; }
      if (apply) apply.disabled = true;
      document.querySelectorAll('[data-bean-import-warning]').forEach(node => { node.innerHTML = ''; });
      if (method === 'barcode') {
        const barcode = $('#beanImportBarcode');
        if (barcode) barcode.value = '';
        status('Bereit – Barcode eingeben oder Code mit der Kamera scannen.');
      } else if (method === 'website') {
        const url = $('#beanImportUrl');
        const pasted = $('#beanImportPastedText');
        if (url) url.value = '';
        if (pasted) pasted.value = '';
        status('Bereit – Webadresse eingeben und auslesen.', 'website');
      } else if (method === 'ocr') {
        selectedImageFiles = [];
        const input = $('#beanImportImages');
        if (input) input.value = '';
        renderImageSelection();
        status('Bereit – Fotos oder Bilddateien hinzufügen.', 'ocr');
      }
      lastAnalyzedMethod = 'barcode';
      return;
    }
    if (target.id === 'beanImportWarningContinue') { applyToBeanForm(true); return; }
    if (target.id === 'beanImportApply') { applyToBeanForm(); return; }
    } catch (error) {
      console.error('Baristiq Bohnenimport: Klickaktion fehlgeschlagen', error);
      recognized = {};
      const preview = $('#beanImportPreview');
      const apply = $('#beanImportApply');
      if (preview) { preview.innerHTML = ''; preview.hidden = true; }
      if (apply) apply.disabled = true;
      const method = sourceInfo.type === 'Foto/Bilddateien' || lastAnalyzedMethod === 'ocr' ? 'ocr' : /^(Webseite|Webseitentext)/.test(sourceInfo.type || '') || lastAnalyzedMethod === 'website' ? 'website' : 'barcode';
      status('Die Aktion konnte nicht abgeschlossen werden. Bitte prüfe den erkannten Text und versuche es erneut.', method);
    }
  });
  document.addEventListener('change', event => {
    if (event.target?.id !== 'beanImportImages') return;
    const input = event.target;
    const incoming = Array.from(input.files || []);
    input.value = '';
    if (!incoming.length || ocrRunning) return;
    const known = new Set(selectedImageFiles.map(file => file.name + '|' + file.size + '|' + file.lastModified));
    const added = incoming.filter(file => {
      const key = file.name + '|' + file.size + '|' + file.lastModified;
      if (known.has(key)) return false;
      known.add(key);
      return true;
    });
    if (added.length) {
      selectedImageFiles.push(...added);
      resetPhotoRecognition();
      renderImageSelection();
      status(selectedImageFiles.length + (selectedImageFiles.length === 1 ? ' Foto/Bilddatei gesammelt. Du kannst weitere hinzufügen oder jetzt alle gemeinsam erkennen lassen.' : ' Fotos/Bilddateien gesammelt. Du kannst weitere hinzufügen oder jetzt alle gemeinsam erkennen lassen.'), 'ocr');
    } else {
      status('Diese Datei ist bereits in der Auswahl enthalten.', 'ocr');
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && $('#beanImportDialog')) closeDialog();
  });
})();