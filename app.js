/* =========================================================
   Dr. Comercial · BARROER — aplicació
   Web estàtica per a GitHub Pages. Les dades viuen al navegador
   (localStorage). Exporta a Excel o fes còpia .json per moure-les.
   ========================================================= */
(function () {
  'use strict';

  const CFG = window.DRC_CONFIG || {};
  const SEED = window.DRC_SEED || { version: 0, items: [] };

  const K = {
    data: 'drc_barroer_items_v1',
    seedv: 'drc_barroer_seed_version',
    deleted: 'drc_barroer_deleted_ids',
    session: 'drc_barroer_session',
    log: 'drc_barroer_access_log',
    key: 'drc_barroer_gemini_key',
    model: 'drc_barroer_gemini_model',
    ui: 'drc_barroer_ui'
  };

  /* ---------------- Catàlegs ---------------- */
  const ESTATS = [
    { id: 'per-contactar', nom: 'Per contactar', nivell: 0 },
    { id: 'contactat', nom: 'Contactat', nivell: 1 },
    { id: 'mostra', nom: 'Mostra enviada', nivell: 2 },
    { id: 'negociacio', nom: 'En negociació', nivell: 3 },
    { id: 'client', nom: 'Client', nivell: 4 },
    { id: 'descartat', nom: 'Descartat', nivell: -1 }
  ];
  const ESTAT = Object.fromEntries(ESTATS.map(e => [e.id, e]));
  const TIPUS = ['Distribuïdor gourmet', 'Distribuïdor HORECA', 'Oleoteca', 'Botiga gourmet', 'Concept store', 'Vinoteca', 'Lots i regals', 'Plataforma online', 'Agrobotiga', 'Gran magatzem', 'Altres'];
  const CANALS = ['HORECA', 'Botigues', 'Online', "Regal d'empresa", 'Consumidor final'];
  const PRIORITATS = ['Alta', 'Mitjana', 'Baixa'];
  const INT_TIPUS = ['Trucada', 'Email', 'Visita', 'Mostra', 'Reunió', 'Missatge', 'Nota'];
  const PROVINCIES = ['Barcelona', 'Girona', 'Lleida', 'Tarragona'];
  const PROV_CAP = { Barcelona: [41.3874, 2.1686], Girona: [41.9794, 2.8214], Lleida: [41.6176, 0.62], Tarragona: [41.1189, 1.2445] };

  // comarca: [província, lat capital, lng capital]
  const COMARQUES = {
    'Alt Camp': ['Tarragona', 41.2861, 1.2497], 'Alt Empordà': ['Girona', 42.2654, 2.9581], 'Alt Penedès': ['Barcelona', 41.3462, 1.6987],
    'Alt Urgell': ['Lleida', 42.358, 1.4559], 'Alta Ribagorça': ['Lleida', 42.4078, 0.7403], 'Anoia': ['Barcelona', 41.5789, 1.6171],
    'Aran': ['Lleida', 42.7019, 0.7956], 'Bages': ['Barcelona', 41.723, 1.8266], 'Baix Camp': ['Tarragona', 41.1561, 1.1069],
    'Baix Ebre': ['Tarragona', 40.8126, 0.5216], 'Baix Empordà': ['Girona', 41.96, 3.0386], 'Baix Llobregat': ['Barcelona', 41.3833, 2.045],
    'Baix Penedès': ['Tarragona', 41.2186, 1.535], 'Barcelonès': ['Barcelona', 41.3874, 2.1686], 'Berguedà': ['Barcelona', 42.105, 1.8456],
    'Cerdanya': ['Girona', 42.4317, 1.9283], 'Conca de Barberà': ['Tarragona', 41.3756, 1.1617], 'Garraf': ['Barcelona', 41.2242, 1.7253],
    'Garrigues': ['Lleida', 41.5222, 0.8686], 'Garrotxa': ['Girona', 42.1817, 2.489], 'Gironès': ['Girona', 41.9794, 2.8214],
    'Lluçanès': ['Barcelona', 42.0089, 2.03], 'Maresme': ['Barcelona', 41.5381, 2.4447], 'Moianès': ['Barcelona', 41.8108, 2.0961],
    'Montsià': ['Tarragona', 40.7131, 0.5806], 'Noguera': ['Lleida', 41.7904, 0.805], 'Osona': ['Barcelona', 41.9301, 2.2549],
    'Pallars Jussà': ['Lleida', 42.1667, 0.8947], 'Pallars Sobirà': ['Lleida', 42.4131, 1.1306], "Pla d'Urgell": ['Lleida', 41.6314, 0.895],
    "Pla de l'Estany": ['Girona', 42.1167, 2.7667], 'Priorat': ['Tarragona', 41.1453, 0.8197], "Ribera d'Ebre": ['Tarragona', 41.0917, 0.6431],
    'Ripollès': ['Girona', 42.2011, 2.1906], 'Segarra': ['Lleida', 41.6706, 1.2717], 'Segrià': ['Lleida', 41.6176, 0.62],
    'Selva': ['Girona', 41.8597, 2.6681], 'Solsonès': ['Lleida', 41.9939, 1.5175], 'Tarragonès': ['Tarragona', 41.1189, 1.2445],
    'Terra Alta': ['Tarragona', 41.0528, 0.4372], 'Urgell': ['Lleida', 41.6469, 1.1394], 'Vallès Occidental': ['Barcelona', 41.5463, 2.1086],
    'Vallès Oriental': ['Barcelona', 41.6083, 2.2875]
  };
  const COMARCA_NAMES = Object.keys(COMARQUES).sort((a, b) => a.localeCompare(b, 'ca'));

  const LLOCS_RAW = [
    ['Barcelona', 41.3874, 2.1686], ["L'Hospitalet de Llobregat", 41.3597, 2.0997], ['Badalona', 41.45, 2.2474], ['Terrassa', 41.5632, 2.0089],
    ['Sabadell', 41.5463, 2.1086], ['Mataró', 41.5381, 2.4447], ['Santa Coloma de Gramenet', 41.4515, 2.208], ['Cornellà de Llobregat', 41.355, 2.07],
    ['Sant Boi de Llobregat', 41.3436, 2.0367], ['Sant Cugat del Vallès', 41.472, 2.0844], ['Rubí', 41.4933, 2.0329], ['Manresa', 41.723, 1.8266],
    ['Vilanova i la Geltrú', 41.2242, 1.7253], ['Viladecans', 41.314, 2.014], ['Castelldefels', 41.28, 1.9767], ['Granollers', 41.6083, 2.2875],
    ['Mollet del Vallès', 41.5394, 2.2133], ['El Prat de Llobregat', 41.3264, 2.0947], ['Cerdanyola del Vallès', 41.4917, 2.1408],
    ['Sant Feliu de Llobregat', 41.3833, 2.045], ['Esplugues de Llobregat', 41.3767, 2.0886], ['Gavà', 41.3047, 2.0011], ['Igualada', 41.5789, 1.6171],
    ['Vic', 41.9301, 2.2549], ['Vilafranca del Penedès', 41.3462, 1.6987], ['Sitges', 41.237, 1.8059], ['Martorell', 41.4744, 1.93],
    ['Sant Andreu de la Barca', 41.4469, 1.9706], ['Esparreguera', 41.5361, 1.8706], ['Berga', 42.105, 1.8456], ['Manlleu', 42.0, 2.2833],
    ['Calella', 41.6139, 2.6556], ['Arenys de Mar', 41.5817, 2.5497], ['Premià de Mar', 41.4922, 2.3622], ['El Masnou', 41.48, 2.3189],
    ['Vilassar de Mar', 41.5061, 2.3922], ['Argentona', 41.5536, 2.4017], ['Pineda de Mar', 41.6272, 2.6911], ['Malgrat de Mar', 41.6464, 2.7414],
    ['Cardedeu', 41.64, 2.3586], ['La Garriga', 41.68, 2.2833], ["Sant Sadurní d'Anoia", 41.4256, 1.7856], ['Sant Fruitós de Bages', 41.75, 1.8667],
    ['Moià', 41.8108, 2.0961], ['Prats de Lluçanès', 42.0089, 2.03], ['Ripollet', 41.4969, 2.1575], ['Montcada i Reixac', 41.4833, 2.1833],
    ['Sant Joan Despí', 41.3667, 2.0667], ['Molins de Rei', 41.4142, 2.0161],
    ['Girona', 41.9794, 2.8214], ['Figueres', 42.2654, 2.9581], ['Blanes', 41.6741, 2.7903], ['Lloret de Mar', 41.6996, 2.8456], ['Olot', 42.1817, 2.489],
    ['Salt', 41.975, 2.7894], ['Palafrugell', 41.9174, 3.1631], ['Sant Feliu de Guíxols', 41.7833, 3.0333], ['Palamós', 41.8458, 3.1289],
    ['Banyoles', 42.1167, 2.7667], ['Roses', 42.2619, 3.1758], ["Castell-Platja d'Aro", 41.8167, 3.0667], ["Platja d'Aro", 41.8178, 3.067],
    ['Tossa de Mar', 41.7197, 2.9317], ["La Bisbal d'Empordà", 41.96, 3.0386], ['Fonteta', 41.9395, 3.061], ['Begur', 41.9547, 3.2072],
    ['Cadaqués', 42.2886, 3.2775], ["L'Escala", 42.125, 3.1311], ['Torroella de Montgrí', 42.0428, 3.1272], ['Llançà', 42.3636, 3.1528],
    ['Capmany', 42.3747, 2.9214], ['Vilamalla', 42.2167, 2.9667], ['Bordils', 42.0436, 2.9097], ['Sils', 41.8083, 2.7442], ['Hostalric', 41.7481, 2.6361],
    ['Santa Coloma de Farners', 41.8597, 2.6681], ['Cassà de la Selva', 41.8878, 2.8753], ['Ripoll', 42.2011, 2.1906], ['Puigcerdà', 42.4317, 1.9283],
    ['Besalú', 42.1989, 2.6992], ['Peralada', 42.3083, 3.0083],
    ['Lleida', 41.6176, 0.62], ['Torrefarrera', 41.6736, 0.6067], ['Balaguer', 41.7904, 0.805], ['Tàrrega', 41.6469, 1.1394], ['Mollerussa', 41.6314, 0.895],
    ["La Seu d'Urgell", 42.358, 1.4559], ['Les Borges Blanques', 41.5222, 0.8686], ['Cervera', 41.6706, 1.2717], ['Solsona', 41.9939, 1.5175],
    ['Tremp', 42.1667, 0.8947], ['Sort', 42.4131, 1.1306], ['Vielha', 42.7019, 0.7956], ['Arbeca', 41.5414, 0.9244], ['Alcarràs', 41.5631, 0.5244],
    ['Agramunt', 41.7864, 1.0997], ['Bellpuig', 41.6261, 1.0122],
    ['Tarragona', 41.1189, 1.2445], ['Reus', 41.1561, 1.1069], ['Tortosa', 40.8126, 0.5216], ['El Vendrell', 41.2186, 1.535], ['Cambrils', 41.0667, 1.0597],
    ['Salou', 41.0764, 1.1417], ['Valls', 41.2861, 1.2497], ['Amposta', 40.7131, 0.5806], ['Calafell', 41.2, 1.5667], ['Vila-seca', 41.11, 1.145],
    ['Alforja', 41.2117, 0.9739], ['Falset', 41.1453, 0.8197], ['Gandesa', 41.0528, 0.4372], ["Móra d'Ebre", 41.0917, 0.6431], ['Montblanc', 41.3756, 1.1617],
    ['Deltebre', 40.7194, 0.7181], ["L'Ametlla de Mar", 40.8833, 0.8], ['La Ràpita', 40.6181, 0.5939], ['Ulldecona', 40.5967, 0.4472],
    ['Torredembarra', 41.1458, 1.3972], ['Constantí', 41.1544, 1.2147], ['Godall', 40.6528, 0.4669], ['Cornudella de Montsant', 41.2644, 0.905]
  ];

  /* ---------------- Utilitats ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[·'’`´]/g, ' ').replace(/[^a-z0-9@./ -]/g, ' ').replace(/\s+/g, ' ').trim();
  const str = v => (v === null || v === undefined) ? '' : String(v).trim();
  const uid = () => 'b-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const nowISO = () => new Date().toISOString();
  function todayISO() { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  const MESOS = ['gen.', 'febr.', 'març', 'abr.', 'maig', 'juny', 'jul.', 'ag.', 'set.', 'oct.', 'nov.', 'des.'];
  function fmtDate(iso, short) {
    if (!iso) return '';
    const [y, m, d] = String(iso).slice(0, 10).split('-');
    if (!d) return iso;
    const sameYear = +y === new Date().getFullYear();
    return `${+d} ${MESOS[+m - 1]}${short && sameYear ? '' : ' ' + y}`;
  }
  function fmtTime(iso) { try { return new Date(iso).toLocaleString('ca-ES', { dateStyle: 'short', timeStyle: 'short' }); } catch (e) { return iso; } }
  function toArr(v) { if (Array.isArray(v)) return v; if (v === null || v === undefined || v === '') return []; return String(v).split(/\s*[,;|\n]\s*/).filter(Boolean); }
  function clampInt(v, a, b, d) { const n = parseInt(v, 10); return isNaN(n) ? d : Math.max(a, Math.min(b, n)); }
  const num = v => (v === null || v === undefined || v === '' || isNaN(+v)) ? null : +v;
  function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
  function loadJSON(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast("No s'ha pogut desar al navegador: " + e.message, true); return false; } }
  function hashCode(s) { let h = 0; for (let i = 0; i < s.length; i++) { h = ((h << 5) - h + s.charCodeAt(i)) | 0; } return h; }

  let toastTimer;
  function toast(msg, isError) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.toggle('is-error', !!isError);
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), isError ? 5200 : 2600);
  }

  const LLOCS = {};
  const placeKey = s => norm(String(s || '').replace(/\(.*?\)/g, '')).replace(/^(l |la |el |les |els )/, '').trim();
  LLOCS_RAW.forEach(([n, la, ln]) => { LLOCS[placeKey(n)] = [la, ln]; });

  /* ---------------- Normalització ---------------- */
  function matchFrom(list, v) {
    const n = norm(v); if (!n) return '';
    return list.find(x => norm(x) === n) || list.find(x => norm(x).startsWith(n) || n.startsWith(norm(x))) || '';
  }
  function matchTipus(v) {
    const n = norm(v); if (!n) return 'Altres';
    const exact = matchFrom(TIPUS, v); if (exact) return exact;
    if (/oleotec|oli|aceite|olive/.test(n)) return 'Oleoteca';
    if (/horeca|hostel|restaura/.test(n)) return 'Distribuïdor HORECA';
    if (/distrib|majorista|mayorista|import|wholesal/.test(n)) return 'Distribuïdor gourmet';
    if (/concept|disseny|diseno|design/.test(n)) return 'Concept store';
    if (/vinotec|enotec|celler|bodega|vins|vinos|wine/.test(n)) return 'Vinoteca';
    if (/lot|regal|cistell|cesta|gift/.test(n)) return 'Lots i regals';
    if (/online|marketplace|plataforma|ecommerce/.test(n)) return 'Plataforma online';
    if (/agrobotig|cooperativ/.test(n)) return 'Agrobotiga';
    if (/magatzem|corte ingles/.test(n)) return 'Gran magatzem';
    if (/botig|tienda|colmado|delicat|gourmet|shop|xarcut|formatg/.test(n)) return 'Botiga gourmet';
    return 'Altres';
  }
  function matchCanal(v) {
    const n = norm(v); if (!n) return '';
    const exact = matchFrom(CANALS, v); if (exact) return exact;
    if (/horeca|restaura|hostel|bar/.test(n)) return 'HORECA';
    if (/botig|tienda|retail|comer/.test(n)) return 'Botigues';
    if (/online|web|ecom/.test(n)) return 'Online';
    if (/regal|empresa|lot|gift|corporat/.test(n)) return "Regal d'empresa";
    if (/final|particular|consum/.test(n)) return 'Consumidor final';
    return '';
  }
  function matchEstat(v) {
    const n = norm(v); if (!n) return '';
    const e = ESTATS.find(x => norm(x.nom) === n || x.id === n);
    if (e) return e.id;
    if (/negoci/.test(n)) return 'negociacio';
    if (/mostra|muestra|sample/.test(n)) return 'mostra';
    if (/client/.test(n)) return 'client';
    if (/descart/.test(n)) return 'descartat';
    if (/contactat|contactado/.test(n)) return 'contactat';
    return '';
  }
  function matchComarca(v) {
    const n = placeKey(v); if (!n) return '';
    return COMARCA_NAMES.find(c => placeKey(c) === n) || str(v);
  }
  function matchProv(v) {
    const n = norm(v); if (!n) return '';
    if (/girona|gerona/.test(n)) return 'Girona';
    if (/lleida|lerida/.test(n)) return 'Lleida';
    if (/tarragona/.test(n)) return 'Tarragona';
    if (/barcelona/.test(n)) return 'Barcelona';
    return '';
  }
  function cleanUrl(u) {
    u = str(u); if (!u) return '';
    if (/^https?:\/\//i.test(u)) return u;
    if (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(u)) return 'https://' + u;
    return u;
  }
  function igHandle(u) {
    if (!u) return '';
    const s = String(u).trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '');
    return s.split(/[/?#\s]/)[0].toLowerCase();
  }
  function cleanIg(u) { const h = igHandle(u); return h && /^[a-z0-9._]+$/.test(h) ? `https://www.instagram.com/${h}/` : str(u); }
  function cleanDate(v) {
    v = str(v); if (!v) return '';
    let m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
    m = v.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})/);
    if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; }
    const d = new Date(v); if (!isNaN(d)) { d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
    return '';
  }
  const truthy = v => v === true || /^(si|sí|yes|true|1|x|verificat|verificado)$/i.test(str(v));

  function normalizeItem(o, origen) {
    const t = nowISO();
    const comarca = matchComarca(o.comarca);
    const provincia = matchProv(o.provincia) || (COMARQUES[comarca] ? COMARQUES[comarca][0] : '');
    return {
      id: str(o.id) || uid(),
      nom: str(o.nom),
      tipus: TIPUS.includes(o.tipus) ? o.tipus : matchTipus(o.tipus),
      canals: [...new Set(toArr(o.canals).map(matchCanal).filter(Boolean))],
      estat: ESTAT[o.estat] ? o.estat : (matchEstat(o.estat) || 'per-contactar'),
      prioritat: PRIORITATS.includes(o.prioritat) ? o.prioritat : (matchFrom(PRIORITATS, o.prioritat) || 'Mitjana'),
      encaix: clampInt(o.encaix, 1, 5, 3),
      ciutat: str(o.ciutat), comarca, provincia,
      adreca: str(o.adreca), web: cleanUrl(o.web), instagram: cleanIg(o.instagram),
      email: str(o.email), telefon: str(o.telefon), contacte: str(o.contacte),
      focus: str(o.focus), motiu_encaix: str(o.motiu_encaix),
      seguent_pas: str(o.seguent_pas), data_seguiment: cleanDate(o.data_seguiment),
      notes: str(o.notes),
      fonts: [...new Set(toArr(o.fonts).map(str).filter(Boolean))],
      origen: str(o.origen) || origen || 'Manual',
      verificat: truthy(o.verificat),
      interaccions: Array.isArray(o.interaccions) ? o.interaccions.filter(x => x && (x.text || x.tipus)) : [],
      lat: num(o.lat), lng: num(o.lng),
      creat: str(o.creat) || t,
      actualitzat: str(o.actualitzat) || t
    };
  }

  /* ---------------- Estat de l'app ---------------- */
  const ui0 = loadJSON(K.ui, {});
  const state = {
    items: [],
    user: null,
    view: ['llista', 'taula', 'pipeline', 'mapa'].includes(ui0.view) ? ui0.view : 'llista',
    sort: ui0.sort || 'encaix',
    tableSort: { key: 'encaix', dir: -1 },
    f: { q: '', prov: '', tipus: '', comarca: '', encaix: 0, estat: '', due: false },
    openId: null,
    ai: { tab: 'captura', image: null, result: null, cands: null, busy: false },
    models: []
  };
  const persistUI = () => saveJSON(K.ui, { view: state.view, sort: state.sort });
  const byId = id => state.items.find(i => i.id === id);

  function initData() {
    let items = loadJSON(K.data, null);
    const deleted = new Set(loadJSON(K.deleted, []));
    if (!Array.isArray(items)) {
      items = SEED.items.map(s => normalizeItem(Object.assign({}, s, { origen: 'Recerca inicial' })));
      saveJSON(K.seedv, SEED.version);
    } else {
      items = items.map(i => normalizeItem(i));
      const sv = +loadJSON(K.seedv, 0);
      if (SEED.version > sv) {
        const ids = new Set(items.map(i => i.id));
        SEED.items.forEach(s => { if (!ids.has(s.id) && !deleted.has(s.id)) items.push(normalizeItem(Object.assign({}, s, { origen: 'Recerca inicial' }))); });
        saveJSON(K.seedv, SEED.version);
      }
    }
    state.items = items;
    persist();
  }
  function persist() { saveJSON(K.data, state.items); }
  function touch(it) { it.actualitzat = nowISO(); }
  function isDue(it) { return !!it.data_seguiment && it.data_seguiment <= todayISO() && it.estat !== 'client' && it.estat !== 'descartat'; }

  /* ---------------- Hash de contrasenyes ---------------- */
  const SHA_K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  function sha256js(text) {
    const bytes = new TextEncoder().encode(text);
    const l = bytes.length, bitLen = l * 8;
    const total = Math.ceil((l + 9) / 64) * 64;
    const m = new Uint8Array(total); m.set(bytes); m[l] = 0x80;
    const dv = new DataView(m.buffer);
    dv.setUint32(total - 4, bitLen >>> 0); dv.setUint32(total - 8, Math.floor(bitLen / 0x100000000));
    let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const W = new Uint32Array(64);
    for (let i = 0; i < total; i += 64) {
      for (let t = 0; t < 16; t++) W[t] = dv.getUint32(i + t * 4);
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(W[t - 15], 7) ^ rotr(W[t - 15], 18) ^ (W[t - 15] >>> 3);
        const s1 = rotr(W[t - 2], 17) ^ rotr(W[t - 2], 19) ^ (W[t - 2] >>> 10);
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + SHA_K[t] + W[t]) >>> 0;
        const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H = [H[0] + a, H[1] + b, H[2] + c, H[3] + d, H[4] + e, H[5] + f, H[6] + g, H[7] + h].map(x => x >>> 0);
    }
    return H.map(x => x.toString(16).padStart(8, '0')).join('');
  }
  async function sha256hex(text) {
    try {
      if (window.crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (e) { /* fallback */ }
    return sha256js(text);
  }
  const hashPass = (user, pass) => sha256hex(`${String(user).trim().toLowerCase()}:${pass}:barroer`);

  /* ---------------- Accés ---------------- */
  function deviceLabel() {
    const ua = navigator.userAgent;
    const os = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Mac/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : 'Altres';
    const br = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Navegador';
    return `${os}, ${br}`;
  }
  function logAccess(user, ok, detail) {
    const log = loadJSON(K.log, []);
    log.unshift({ t: nowISO(), user, ok, detail: detail || '', device: deviceLabel() });
    saveJSON(K.log, log.slice(0, 200));
  }
  function readSession() {
    const raw = localStorage.getItem(K.session) || sessionStorage.getItem(K.session);
    if (!raw) return null;
    try {
      const s = JSON.parse(raw);
      if (!s || !s.user || (s.exp && Date.now() > s.exp)) return null;
      const u = (CFG.users || []).find(x => x.user.toLowerCase() === s.user.toLowerCase());
      if (!u || u.hash !== s.hash) return null; // contrasenya canviada a config.js
      return { user: u.user, nom: u.nom || u.user };
    } catch (e) { return null; }
  }
  async function handleLogin(ev) {
    ev.preventDefault();
    const user = $('#auth-user').value.trim();
    const pass = $('#auth-pass').value;
    const remember = $('#auth-remember').checked;
    const err = $('#auth-error');
    const u = (CFG.users || []).find(x => x.user.toLowerCase() === user.toLowerCase());
    const h = await hashPass(user, pass);
    if (!u || u.hash !== h) {
      err.textContent = 'Usuari o contrasenya incorrectes.';
      err.hidden = false;
      logAccess(user || '(buit)', false, 'Contrasenya incorrecta');
      $('#auth-pass').select();
      return;
    }
    const days = CFG.sessionDays || 30;
    const sess = JSON.stringify({ user: u.user, hash: u.hash, exp: remember ? Date.now() + days * 864e5 : 0 });
    (remember ? localStorage : sessionStorage).setItem(K.session, sess);
    logAccess(u.user, true, 'Entrada');
    err.hidden = true;
    $('#auth-pass').value = '';
    startApp({ user: u.user, nom: u.nom || u.user });
  }
  function logout() {
    localStorage.removeItem(K.session); sessionStorage.removeItem(K.session);
    if (state.user) logAccess(state.user.user, true, 'Sortida');
    state.user = null;
    closeDrawer(); closeModal();
    $('#app').hidden = true; $('#auth').hidden = false;
    $('#auth-user').focus();
  }

  /* ---------------- Peces visuals ---------------- */
  function gauge(estat) {
    const e = ESTAT[estat] || ESTATS[0];
    const h = e.nivell > 0 ? e.nivell * 3.55 : 0;
    const cls = estat === 'client' ? ' is-client' : estat === 'descartat' ? ' is-descartat' : '';
    return `<svg class="gauge${cls}" viewBox="0 0 16 23" role="img" aria-label="${esc(e.nom)}">` +
      (h ? `<rect class="g-fill" x="2" y="${(21.4 - h).toFixed(2)}" width="12" height="${h.toFixed(2)}"/>` : '') +
      `<path class="g-body" d="M6 1.2h4v2.8H6z"/><path class="g-body" d="M5 4h6l3 3.2v14.2H2V7.2z"/></svg>`;
  }
  const fit = n => `<span class="fit" role="img" aria-label="Encaix ${n} de 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
  function placeLine(it) { return [it.ciutat, it.comarca && it.comarca !== it.ciutat ? it.comarca : ''].filter(Boolean).join(', '); }

  /* ---------------- Filtres ---------------- */
  function filtered(opts = {}) {
    const f = state.f;
    const words = norm(f.q).split(' ').filter(Boolean);
    const arr = state.items.filter(it => {
      if (f.prov && it.provincia !== f.prov) return false;
      if (f.tipus && it.tipus !== f.tipus) return false;
      if (f.comarca && it.comarca !== f.comarca) return false;
      if (f.encaix && it.encaix < f.encaix) return false;
      if (!opts.ignoreEstat) {
        if (f.estat && it.estat !== f.estat) return false;
        if (f.due && !isDue(it)) return false;
      }
      if (words.length) {
        const hay = norm([it.nom, it.ciutat, it.comarca, it.provincia, it.tipus, it.focus, it.motiu_encaix, it.notes, it.contacte, it.canals.join(' '), it.seguent_pas].join(' '));
        if (!words.every(w => hay.includes(w))) return false;
      }
      return true;
    });
    return opts.noSort ? arr : sortItems(arr, state.sort);
  }
  const PRI_W = { Alta: 0, Mitjana: 1, Baixa: 2 };
  function sortItems(arr, mode) {
    const byName = (a, b) => a.nom.localeCompare(b.nom, 'ca');
    const s = arr.slice();
    if (mode === 'nom') s.sort(byName);
    else if (mode === 'seguiment') s.sort((a, b) => (a.data_seguiment || '9999') .localeCompare(b.data_seguiment || '9999') || b.encaix - a.encaix || byName(a, b));
    else if (mode === 'recents') s.sort((a, b) => String(b.actualitzat).localeCompare(String(a.actualitzat)));
    else s.sort((a, b) => (a.estat === 'descartat') - (b.estat === 'descartat') || b.encaix - a.encaix || PRI_W[a.prioritat] - PRI_W[b.prioritat] || byName(a, b));
    return s;
  }
  const filtersActive = () => { const f = state.f; return !!(f.q || f.prov || f.tipus || f.comarca || f.encaix || f.estat || f.due); };
  function clearFilters() {
    state.f = { q: '', prov: '', tipus: '', comarca: '', encaix: 0, estat: '', due: false };
    $('#q').value = '';
    renderFiltersUI(); render();
  }

  /* ---------------- Render principal ---------------- */
  function renderFiltersUI() {
    $('#f-prov').innerHTML = ['', ...PROVINCIES].map(p => `<button type="button" data-prov="${p}" aria-pressed="${state.f.prov === p}">${p || 'Totes'}</button>`).join('');
    $('#f-tipus').innerHTML = `<option value="">Tots els tipus</option>` + TIPUS.map(t => `<option ${state.f.tipus === t ? 'selected' : ''}>${esc(t)}</option>`).join('');
    const present = [...new Set(state.items.filter(i => i.comarca && (!state.f.prov || i.provincia === state.f.prov)).map(i => i.comarca))].sort((a, b) => a.localeCompare(b, 'ca'));
    if (state.f.comarca && !present.includes(state.f.comarca)) state.f.comarca = '';
    $('#f-comarca').innerHTML = `<option value="">Totes les comarques</option>` + present.map(c => `<option ${state.f.comarca === c ? 'selected' : ''}>${esc(c)}</option>`).join('');
    $('#f-encaix').innerHTML = [[0, 'Qualsevol encaix'], [3, 'Encaix 3 o més'], [4, 'Encaix 4 o més'], [5, 'Només encaix 5']]
      .map(([v, l]) => `<option value="${v}" ${state.f.encaix === v ? 'selected' : ''}>${l}</option>`).join('');
    $('#f-sort').innerHTML = [['encaix', 'Ordenar per encaix'], ['seguiment', 'Ordenar per seguiment'], ['nom', 'Ordenar per nom'], ['recents', 'Ordenar per últims canvis']]
      .map(([v, l]) => `<option value="${v}" ${state.sort === v ? 'selected' : ''}>${l}</option>`).join('');
    $('#views').innerHTML = [['llista', 'Llista'], ['taula', 'Taula'], ['pipeline', 'Pipeline'], ['mapa', 'Mapa']]
      .map(([v, l]) => `<button type="button" role="tab" data-view="${v}" aria-selected="${state.view === v}">${l}</button>`).join('');
  }

  function renderPipeline() {
    const base = filtered({ ignoreEstat: true, noSort: true });
    const due = base.filter(isDue).length;
    const html = ESTATS.map(e => {
      const n = base.filter(i => i.estat === e.id).length;
      return `<button type="button" class="pipe" data-estat="${e.id}" aria-pressed="${state.f.estat === e.id}">${gauge(e.id)}<span class="pipe-name">${e.nom}</span><span class="pipe-n">${n}</span></button>`;
    }).join('') + `<button type="button" class="pipe pipe-alert" data-due="1" aria-pressed="${state.f.due}"><span class="pipe-name">Seguiments pendents</span><span class="pipe-n">${due}</span></button>`;
    $('#pipeline').innerHTML = html;
  }

  function render() {
    renderPipeline();
    const list = filtered();
    const total = state.items.length;
    $('#count').innerHTML = (list.length === total ? `${total} distribuïdors` : `${list.length} de ${total} distribuïdors`) +
      (filtersActive() ? ` <button type="button" class="linkish" id="btn-clear">Treure filtres</button>` : '');
    if (state.view === 'taula') renderTable(list);
    else if (state.view === 'pipeline') renderBoard();
    else if (state.view === 'mapa') renderMap(list);
    else renderList(list);
  }

  function emptyHTML() {
    return `<div class="empty"><p>Cap distribuïdor amb aquests filtres.</p>
      ${filtersActive() ? '<button type="button" class="btn" id="btn-clear-2">Treure filtres</button> ' : ''}
      <button type="button" class="btn btn-primary" data-act="open-ia">Buscar-ne amb IA</button></div>`;
  }

  function renderList(list) {
    const main = $('#main');
    if (!list.length) { main.innerHTML = `<div class="ledger">${emptyHTML()}</div>`; return; }
    main.innerHTML = `<div class="ledger">${list.map(rowHTML).join('')}</div>`;
  }
  function rowHTML(it) {
    const due = isDue(it);
    const tags = [];
    if (it.origen === 'IA' && !it.verificat) tags.push('<span class="tag tag-ia">IA</span>');
    else if (!it.verificat) tags.push('<span class="tag">Per verificar</span>');
    const meta = [it.tipus, it.canals.join(', ')].filter(Boolean).join(' / ');
    const right = it.data_seguiment ? `${due ? 'Toca ' : ''}${fmtDate(it.data_seguiment, true)}` : esc(ESTAT[it.estat].nom);
    return `<div class="row${state.openId === it.id ? ' is-open' : ''}" role="button" tabindex="0" data-open="${it.id}">
      ${gauge(it.estat)}
      <div><div class="row-name">${esc(it.nom)}${tags.length ? `<span class="tags">${tags.join('')}</span>` : ''}</div><div class="row-meta">${esc(meta)}</div></div>
      <div class="row-place">${it.ciutat ? `<b>${esc(it.ciutat)}</b>` : '<b>Sense ciutat</b>'}${it.comarca && it.comarca !== it.ciutat ? `<br>${esc(it.comarca)}` : ''}</div>
      ${fit(it.encaix)}
      <div class="row-date${due ? ' is-due' : ''}">${right}</div>
    </div>`;
  }

  const TABLE_COLS = [
    ['nom', 'Nom'], ['tipus', 'Tipus'], ['estat', 'Estat'], ['encaix', 'Encaix'], ['prioritat', 'Prioritat'],
    ['ciutat', 'Ciutat'], ['comarca', 'Comarca'], ['web', 'Web'], ['telefon', 'Telèfon'], ['data_seguiment', 'Seguiment']
  ];
  function renderTable(list) {
    const main = $('#main');
    if (!list.length) { main.innerHTML = `<div class="table-wrap">${emptyHTML()}</div>`; return; }
    const { key, dir } = state.tableSort;
    const sorted = list.slice().sort((a, b) => {
      let va = a[key], vb = b[key];
      if (key === 'estat') { va = ESTAT[a.estat].nivell; vb = ESTAT[b.estat].nivell; }
      if (key === 'prioritat') { va = PRI_W[a.prioritat]; vb = PRI_W[b.prioritat]; }
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
      return String(va || '').localeCompare(String(vb || ''), 'ca') * dir;
    });
    main.innerHTML = `<div class="table-wrap"><table class="grid"><thead><tr>${TABLE_COLS.map(([k, l]) =>
      `<th data-sort="${k}" ${k === key ? `aria-sort="${dir > 0 ? 'ascending' : 'descending'}"` : ''}>${l}</th>`).join('')}</tr></thead><tbody>${sorted.map(it => `
      <tr data-open="${it.id}">
        <td class="nom">${esc(it.nom)}</td><td>${esc(it.tipus)}</td><td>${esc(ESTAT[it.estat].nom)}</td><td>${fit(it.encaix)}</td>
        <td>${esc(it.prioritat)}</td><td>${esc(it.ciutat)}</td><td>${esc(it.comarca)}</td>
        <td>${it.web ? `<a href="${esc(it.web)}" target="_blank" rel="noopener" data-stop>${esc(domainOf(it.web) || it.web)}</a>` : ''}</td>
        <td>${it.telefon ? `<a href="tel:${esc(it.telefon.replace(/\s/g, ''))}" data-stop>${esc(it.telefon)}</a>` : ''}</td>
        <td class="${isDue(it) ? 'row-date is-due' : ''}">${fmtDate(it.data_seguiment, true)}</td>
      </tr>`).join('')}</tbody></table></div>`;
  }

  function renderBoard() {
    const base = filtered({ ignoreEstat: true });
    $('#main').innerHTML = `<div class="board">${ESTATS.map(e => {
      const items = base.filter(i => i.estat === e.id);
      return `<section class="col" data-col="${e.id}" aria-label="${esc(e.nom)}">
        <div class="col-head">${gauge(e.id)}<span>${e.nom}</span><span class="n">${items.length}</span></div>
        <div class="col-body">${items.map(it => `<div class="card" draggable="true" tabindex="0" role="button" data-open="${it.id}" data-drag="${it.id}">
          <div class="card-name">${esc(it.nom)}</div>
          <div class="card-meta"><span>${esc(it.ciutat || it.tipus)}</span>${fit(it.encaix)}</div></div>`).join('')}</div>
      </section>`;
    }).join('')}</div>
    <p class="map-note">Arrossega una fitxa a una altra columna per canviar-ne l'estat. Al mòbil, canvia l'estat des de la fitxa.</p>`;
  }

  let map = null;
  function coordsFor(it) {
    if (typeof it.lat === 'number' && typeof it.lng === 'number') return [it.lat, it.lng];
    let c = LLOCS[placeKey(it.ciutat)];
    if (!c && COMARQUES[it.comarca]) c = COMARQUES[it.comarca].slice(1);
    if (!c && PROV_CAP[it.provincia] && it.ciutat) c = PROV_CAP[it.provincia];
    if (!c) return null;
    const h = hashCode(it.id);
    return [c[0] + ((h % 100) / 100) * 0.006, c[1] + (((h >> 8) % 100) / 100) * 0.008];
  }
  function renderMap(list) {
    const main = $('#main');
    main.innerHTML = `<div class="map-wrap"><div id="map" role="region" aria-label="Mapa de distribuïdors"></div><p class="map-note" id="map-note"></p></div>`;
    if (map) { map.remove(); map = null; }
    if (!window.L) { $('#map').innerHTML = `<div class="empty"><p>El mapa no s'ha pogut carregar. Revisa la connexió i torna a obrir la vista.</p></div>`; return; }
    map = L.map('map', { zoomControl: true }).setView([41.75, 1.75], 8);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd', maxZoom: 19
    }).addTo(map);
    const pts = []; let missing = 0;
    list.forEach(it => {
      const c = coordsFor(it);
      if (!c) { missing++; return; }
      const lv = ESTAT[it.estat].nivell;
      const cls = it.estat === 'descartat' ? 'ld' : lv > 0 ? 'l' + lv : '';
      const icon = L.divIcon({ className: '', html: `<div class="pin ${cls}"></div>`, iconSize: [18, 18], iconAnchor: [9, 9], popupAnchor: [0, -8] });
      L.marker(c, { icon, title: it.nom, keyboard: true }).addTo(map)
        .bindPopup(`<b>${esc(it.nom)}</b><br>${esc(it.tipus)}<br>${esc(placeLine(it))}<br>${esc(ESTAT[it.estat].nom)}<br><button type="button" class="linkish" data-open="${it.id}">Obrir fitxa</button>`);
      pts.push(c);
    });
    if (pts.length) map.fitBounds(pts, { padding: [36, 36], maxZoom: 12 });
    $('#map-note').textContent = `${pts.length} al mapa${missing ? `, ${missing} sense ubicació` : ''}. Ubicació aproximada per municipi. El farcit del punt indica l'estat.`;
    setTimeout(() => map && map.invalidateSize(), 60);
  }

  /* ---------------- Fitxa (calaix) ---------------- */
  function openDrawer(id) {
    const it = byId(id); if (!it) return;
    state.openId = id;
    renderDrawer();
    $('#drawer').hidden = false; $('#scrim').hidden = false;
    $('#drawer').scrollTop = 0;
    $$('.row.is-open').forEach(r => r.classList.remove('is-open'));
    const row = $(`.row[data-open="${CSS.escape(id)}"]`); if (row) row.classList.add('is-open');
    setTimeout(() => { const c = $('#d-close'); if (c) c.focus({ preventScroll: true }); }, 30);
  }
  function closeDrawer() {
    if (!state.openId) return;
    const id = state.openId;
    state.openId = null;
    $('#drawer').hidden = true; $('#scrim').hidden = true;
    $$('.row.is-open').forEach(r => r.classList.remove('is-open'));
    const row = $(`[data-open="${CSS.escape(id)}"]`); if (row) row.focus({ preventScroll: true });
  }
  function opt(list, v) { return list.map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join(''); }
  function renderDrawer() {
    const it = byId(state.openId); if (!it) { closeDrawer(); return; }
    const tel = it.telefon.replace(/[^\d+]/g, '');
    const mapsQ = encodeURIComponent([it.nom, it.adreca, it.ciutat].filter(Boolean).join(', '));
    const ints = it.interaccions.slice().sort((a, b) => String(b.data).localeCompare(String(a.data)));
    $('#drawer').innerHTML = `
      <div class="d-head">
        <div class="d-head-top">
          <div>
            <div class="d-title">${esc(it.nom || 'Sense nom')}</div>
            <div class="d-sub">${esc(it.tipus)}${placeLine(it) ? ', ' + esc(placeLine(it)) : ''}</div>
          </div>
          <button type="button" class="btn btn-quiet" id="d-close">Tancar</button>
        </div>
        <div class="d-links">
          ${it.web ? `<a href="${esc(it.web)}" target="_blank" rel="noopener">Web</a>` : ''}
          ${it.instagram ? `<a href="${esc(it.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ''}
          ${tel ? `<a href="tel:${esc(tel)}">Trucar</a>` : ''}
          ${it.email ? `<a href="mailto:${esc(it.email)}">Email</a>` : ''}
          <a href="https://www.google.com/maps/search/?api=1&query=${mapsQ}" target="_blank" rel="noopener">Mapa</a>
        </div>
        <div class="d-saved" id="d-saved"></div>
      </div>
      <div class="d-body">
        <section class="d-section">
          <h3>Estat</h3>
          <div class="states">${ESTATS.map(e => `<button type="button" class="state-btn" data-set-estat="${e.id}" aria-pressed="${it.estat === e.id}">${gauge(e.id)}${e.nom}</button>`).join('')}</div>
        </section>

        <section class="d-section">
          <h3>Seguiment</h3>
          <div class="grid2">
            <label class="field full"><span>Següent pas</span><input data-f="seguent_pas" value="${esc(it.seguent_pas)}" placeholder="Ex.: enviar mostra i fitxa de preus"></label>
            <label class="field"><span>Data de seguiment</span><input type="date" data-f="data_seguiment" value="${esc(it.data_seguiment)}"></label>
            <label class="field"><span>Prioritat</span><select data-f="prioritat">${opt(PRIORITATS, it.prioritat)}</select></label>
            <div class="field full"><span>Encaix amb BARROER</span><div class="fit-pick" role="group" aria-label="Encaix">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-set-fit="${n}" class="${n <= it.encaix ? 'on' : ''}" aria-pressed="${n === it.encaix}">${n}</button>`).join('')}</div></div>
          </div>
        </section>

        <section class="d-section">
          <h3>Diari de contactes</h3>
          ${ints.length ? `<ul class="timeline">${ints.map(x => `<li><div class="tl-head"><b>${esc(x.tipus)}</b><span>${fmtDate(x.data)}</span>${x.autor ? `<span>${esc(x.autor)}</span>` : ''}<button type="button" class="tl-del" data-del-int="${esc(x.id)}">Esborrar</button></div><div class="tl-text">${esc(x.text)}</div></li>`).join('')}</ul>` : '<p class="hint">Encara no hi ha cap contacte registrat.</p>'}
          <div class="add-int">
            <label class="field"><span>Data</span><input type="date" id="int-data" value="${todayISO()}"></label>
            <label class="field"><span>Tipus</span><select id="int-tipus">${opt(INT_TIPUS, 'Trucada')}</select></label>
            <label class="field wide"><span>Què ha passat</span><textarea id="int-text" rows="2" placeholder="Ex.: parlat amb la Marta, vol tastar-lo abans de Nadal"></textarea></label>
          </div>
          <button type="button" class="btn btn-dark btn-sm" id="int-add">Afegir al diari</button>
        </section>

        <section class="d-section">
          <h3>Dades</h3>
          <div class="grid2">
            <label class="field full"><span>Nom</span><input data-f="nom" value="${esc(it.nom)}"></label>
            <label class="field"><span>Tipus</span><select data-f="tipus">${opt(TIPUS, it.tipus)}</select></label>
            <label class="field"><span>Província</span><select data-f="provincia"><option value="">Sense província</option>${opt(PROVINCIES, it.provincia)}</select></label>
            <div class="field full"><span>Canals</span><div class="chips">${CANALS.map(c => `<button type="button" class="chip" data-toggle-canal="${esc(c)}" aria-pressed="${it.canals.includes(c)}">${esc(c)}</button>`).join('')}</div></div>
            <label class="field"><span>Ciutat</span><input data-f="ciutat" value="${esc(it.ciutat)}"></label>
            <label class="field"><span>Comarca</span><input data-f="comarca" value="${esc(it.comarca)}" list="dl-comarques"></label>
            <label class="field full"><span>Adreça</span><input data-f="adreca" value="${esc(it.adreca)}"></label>
            <label class="field"><span>Web</span><input data-f="web" value="${esc(it.web)}" inputmode="url"></label>
            <label class="field"><span>Instagram</span><input data-f="instagram" value="${esc(it.instagram)}" placeholder="@usuari"></label>
            <label class="field"><span>Email</span><input data-f="email" type="email" value="${esc(it.email)}"></label>
            <label class="field"><span>Telèfon</span><input data-f="telefon" type="tel" value="${esc(it.telefon)}"></label>
            <label class="field full"><span>Persona de contacte</span><input data-f="contacte" value="${esc(it.contacte)}" placeholder="Nom i càrrec"></label>
          </div>
          <datalist id="dl-comarques">${COMARCA_NAMES.map(c => `<option value="${esc(c)}">`).join('')}</datalist>
        </section>

        <section class="d-section">
          <h3>Per què BARROER</h3>
          <label class="field"><span>Què porten</span><textarea data-f="focus" rows="3">${esc(it.focus)}</textarea></label>
          <label class="field"><span>Per què encaixa</span><textarea data-f="motiu_encaix" rows="2">${esc(it.motiu_encaix)}</textarea></label>
          <label class="field"><span>Notes</span><textarea data-f="notes" rows="3">${esc(it.notes)}</textarea></label>
        </section>

        <section class="d-section">
          <h3>Fonts</h3>
          ${it.fonts.length ? `<ol class="sources">${it.fonts.map(u => /^https?:/i.test(u) ? `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(domainOf(u) || u)}</a></li>` : `<li>${esc(u)}</li>`).join('')}</ol>` : '<p class="hint">Sense fonts.</p>'}
          <label class="field" style="margin-top:10px"><span>Editar fonts (una per línia)</span><textarea data-f="fonts" rows="2">${esc(it.fonts.join('\n'))}</textarea></label>
          <label class="check"><input type="checkbox" data-f="verificat" ${it.verificat ? 'checked' : ''}><span>Dades verificades</span></label>
          <p class="hint">Origen: ${esc(it.origen)}. Creat el ${fmtDate(it.creat)}. Últim canvi: ${fmtTime(it.actualitzat)}.</p>
        </section>
      </div>
      <div class="d-foot">
        <button type="button" class="btn btn-danger" id="d-delete">Eliminar</button>
        <button type="button" class="btn" id="d-enrich">Completar amb IA</button>
      </div>`;
  }
  function markSaved() {
    const el = $('#d-saved');
    if (el) el.textContent = 'Desat a les ' + new Date().toLocaleTimeString('ca-ES', { hour: '2-digit', minute: '2-digit' });
  }
  function updateField(it, f, el) {
    let v = el.type === 'checkbox' ? el.checked : el.value;
    if (f === 'fonts') v = toArr(v).map(str).filter(Boolean);
    else if (f === 'web') v = cleanUrl(v);
    else if (f === 'instagram') v = cleanIg(v);
    else if (f === 'comarca') { v = matchComarca(v); if (COMARQUES[v] && !it.provincia) it.provincia = COMARQUES[v][0]; }
    if (f === 'ciutat' || f === 'comarca') { it.lat = null; it.lng = null; }
    it[f] = v;
    touch(it); persist(); markSaved();
    if (f === 'nom') { const t = $('.d-title'); if (t) t.textContent = v || 'Sense nom'; }
    if (['fonts', 'web', 'instagram', 'comarca', 'provincia', 'tipus', 'ciutat'].includes(f)) { const y = $('#drawer').scrollTop; renderDrawer(); $('#drawer').scrollTop = y; markSaved(); }
    if (f === 'comarca' || f === 'provincia') renderFiltersUI();
    render();
  }
  function setEstat(it, estat, silent) {
    if (it.estat === estat) return;
    it.estat = estat; touch(it); persist();
    if (!silent) toast(`${it.nom}: ${ESTAT[estat].nom}`);
  }
  function addInteraction(it) {
    const text = $('#int-text').value.trim();
    const tipus = $('#int-tipus').value;
    const data = $('#int-data').value || todayISO();
    if (!text) { toast('Escriu què ha passat abans d\'afegir-ho.', true); $('#int-text').focus(); return; }
    it.interaccions.push({ id: uid(), data, tipus, text, autor: state.user ? state.user.nom : '' });
    const lv = ESTAT[it.estat].nivell;
    if (tipus === 'Mostra' && lv >= 0 && lv < 2) setEstat(it, 'mostra', true);
    else if (tipus !== 'Nota' && it.estat === 'per-contactar') setEstat(it, 'contactat', true);
    touch(it); persist();
    const y = $('#drawer').scrollTop; renderDrawer(); $('#drawer').scrollTop = y; markSaved();
    render();
    toast('Afegit al diari.');
  }
  function deleteItem(it) {
    if (!confirm(`Eliminar «${it.nom}»? No es pot desfer.`)) return;
    state.items = state.items.filter(x => x.id !== it.id);
    if (/^s-/.test(it.id)) { const d = new Set(loadJSON(K.deleted, [])); d.add(it.id); saveJSON(K.deleted, [...d]); }
    persist(); closeDrawer(); renderFiltersUI(); render();
    toast('Eliminat.');
  }

  /* ---------------- Duplicats i fusions ---------------- */
  const STOP = new Set('sl sa slu scp sccl sll cb s.l s.a distribucions distribuciones distribucio distribucion grup grupo botiga tienda the la el els les los las de del dels i y and'.split(' '));
  const GENERIC_DOMAINS = /(^|\.)(instagram\.com|facebook\.com|google\.[a-z.]+|linktr\.ee|elcorteingles\.es|wix\.com|proveedores\.com|paginasamarillas\.es)$/;
  const nameKey = s => norm(s).replace(/[@./-]/g, ' ').split(' ').filter(w => w && !STOP.has(w)).join(' ');
  function domainOf(u) {
    try { if (!u) return ''; const x = new URL(/^https?:/i.test(u) ? u : 'https://' + u); return x.hostname.replace(/^www\./, '').toLowerCase(); } catch (e) { return ''; }
  }
  function findDup(c, excludeId) {
    const nk = nameKey(c.nom), dm = domainOf(c.web), ig = igHandle(c.instagram);
    for (const it of state.items) {
      if (it.id === excludeId) continue;
      if (dm && !GENERIC_DOMAINS.test(dm) && dm === domainOf(it.web)) return { item: it, by: 'la web' };
      if (ig && ig === igHandle(it.instagram)) return { item: it, by: "l'Instagram" };
      const k = nameKey(it.nom);
      if (nk && k && (nk === k || (nk.length >= 6 && k.length >= 6 && (nk.includes(k) || k.includes(nk))))) return { item: it, by: 'el nom' };
    }
    return null;
  }
  const MERGE_FIELDS = ['tipus', 'ciutat', 'comarca', 'provincia', 'adreca', 'web', 'instagram', 'email', 'telefon', 'contacte', 'focus', 'motiu_encaix'];
  function mergeEmpty(target, src) {
    let n = 0;
    MERGE_FIELDS.forEach(f => {
      const v = src[f];
      const empty = !target[f] || (f === 'tipus' && target[f] === 'Altres');
      if (empty && v && !(f === 'tipus' && v === 'Altres')) { target[f] = v; n++; }
    });
    if (src.canals && src.canals.length && !target.canals.length) { target.canals = src.canals.slice(); n++; }
    const hadCity = !!target.ciutat;
    const fonts = new Set(target.fonts); (src.fonts || []).forEach(u => fonts.add(u));
    target.fonts = [...fonts];
    if (!hadCity && target.ciutat) { target.lat = null; target.lng = null; }
    touch(target);
    return n;
  }

  /* ---------------- IA (Google Gemini) ---------------- */
  const GEM = 'https://generativelanguage.googleapis.com/v1beta';
  function geminiErr(j, status) {
    const msg = (j && j.error && j.error.message) || '';
    if (status === 400 && /api key/i.test(msg)) return 'La clau de Gemini no és vàlida. Revisa-la a Configuració.';
    if (status === 400 || status === 403) return msg ? `Gemini ha rebutjat la petició: ${msg}` : 'Gemini ha rebutjat la petició. Revisa la clau.';
    if (status === 429) return "Has arribat al límit gratuït de Gemini. Espera un minut i torna-ho a provar.";
    if (status >= 500) return 'Gemini no respon ara mateix. Torna-ho a provar d\'aquí a una estona.';
    return msg || `Error ${status} de Gemini.`;
  }
  async function listModels(key) {
    const r = await fetch(`${GEM}/models?pageSize=1000&key=${encodeURIComponent(key)}`);
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(geminiErr(j, r.status));
    return (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace(/^models\//, ''));
  }
  function pickBest(names) {
    const bad = /(image|tts|audio|live|embed|vision|learnlm|robotics|computer|nano|gemma|aqa|veo|imagen|native|thinking|exp-\d)/i;
    const g = names.filter(n => /^gemini-/i.test(n) && !bad.test(n));
    if (g.includes('gemini-flash-latest')) return 'gemini-flash-latest';
    const ver = n => { const m = n.match(/gemini-(\d+(?:\.\d+)?)/); return m ? parseFloat(m[1]) : 0; };
    const tier = n => /flash-lite/.test(n) ? 1 : /flash/.test(n) ? 3 : /pro/.test(n) ? 2 : 0;
    const stable = n => /preview|exp/.test(n) ? 0 : 1;
    return g.sort((a, b) => (tier(b) === 3) - (tier(a) === 3) || ver(b) - ver(a) || tier(b) - tier(a) || stable(b) - stable(a) || a.length - b.length)[0] || '';
  }
  async function getModel(key, force) {
    const manual = localStorage.getItem(K.model);
    if (manual && !force) return manual;
    const cached = sessionStorage.getItem('drc_auto_model');
    if (cached && !force) return cached;
    const names = await listModels(key);
    state.models = names;
    const best = pickBest(names);
    if (!best) throw new Error('Aquesta clau no té cap model Gemini de text disponible.');
    sessionStorage.setItem('drc_auto_model', best);
    return best;
  }
  function parseLooseJSON(text) {
    if (!text) return null;
    let t = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
    try { return JSON.parse(t); } catch (e) { /* segueix */ }
    const a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { /* segueix */ } }
    const c = t.indexOf('['), d = t.lastIndexOf(']');
    if (c >= 0 && d > c) { try { return JSON.parse(t.slice(c, d + 1)); } catch (e) { /* res */ } }
    return null;
  }
  async function gemini({ prompt, image, search }) {
    const key = localStorage.getItem(K.key);
    if (!key) { const e = new Error('Falta la clau de Gemini.'); e.code = 'NO_KEY'; throw e; }
    let model = await getModel(key);
    const parts = [{ text: prompt }];
    if (image) parts.push({ inlineData: { mimeType: image.mime, data: image.b64 } });
    const body = withSearch => {
      const b = { contents: [{ role: 'user', parts }], generationConfig: { temperature: 0.2 } };
      if (withSearch) b.tools = [{ google_search: {} }];
      else b.generationConfig.responseMimeType = 'application/json';
      return JSON.stringify(b);
    };
    const post = (m, b) => fetch(`${GEM}/models/${encodeURIComponent(m)}:generateContent?key=${encodeURIComponent(key)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: b });
    let searched = !!search;
    let res = await post(model, body(searched));
    if (res.status === 404 && !localStorage.getItem(K.model)) {
      sessionStorage.removeItem('drc_auto_model');
      model = await getModel(key, true);
      res = await post(model, body(searched));
    }
    if (!res.ok && searched && res.status === 400) {
      searched = false;
      res = await post(model, body(false));
    }
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(geminiErr(j, res.status));
    const cand = j.candidates && j.candidates[0];
    if (!cand) throw new Error(j.promptFeedback && j.promptFeedback.blockReason ? `La IA ha bloquejat la resposta (${j.promptFeedback.blockReason}).` : 'La IA no ha retornat cap resposta.');
    const text = ((cand.content && cand.content.parts) || []).filter(p => !p.thought).map(p => p.text || '').join('').trim();
    const data = parseLooseJSON(text);
    if (!data) throw new Error('La resposta de la IA no té el format esperat. Torna-ho a provar.');
    const gm = cand.groundingMetadata || {};
    const webSources = (gm.groundingChunks || []).map(c => c.web).filter(Boolean).map(w => w.title || w.uri);
    return { data, model, searched, webSources: [...new Set(webSources)] };
  }

  const SCHEMA = `{
  "nom": "nom comercial",
  "tipus": "un d'aquests: ${TIPUS.join(' | ')}",
  "canals": ["valors de: ${CANALS.join(' | ')}"],
  "ciutat": "municipi",
  "comarca": "comarca oficial de Catalunya",
  "provincia": "Barcelona | Girona | Lleida | Tarragona",
  "adreca": "",
  "web": "URL completa",
  "instagram": "URL completa del perfil",
  "email": "",
  "telefon": "",
  "contacte": "persona de contacte, si surt",
  "focus": "què venen i a qui, una o dues frases en català",
  "encaix": 1,
  "motiu_encaix": "una frase en català, seca i concreta, de per què encaixa o no amb BARROER",
  "fonts": ["URLs on has trobat les dades"]
}`;
  const RULES = `Regles: respon en català. No inventis cap dada: si un camp no surt a la font o no el pots confirmar, deixa'l buit (""). "encaix" és un enter de 1 a 5. Retorna NOMÉS JSON, sense cap text abans ni després.`;

  function promptExtract(kind, text, search) {
    const src = kind === 'image'
      ? "la imatge adjunta (pot ser una captura d'Instagram, d'una web, una targeta de visita, un catàleg o la façana d'una botiga)"
      : `aquest text:\n"""\n${text}\n"""`;
    return `Ets l'assistent comercial de BARROER. Context: ${CFG.briefIA || ''}

Analitza ${src} i extreu les dades d'UN sol negoci (distribuïdor, botiga, oleoteca o empresa de lots).
${search ? "Si hi falten dades (web, ciutat, comarca, Instagram, què venen), busca-les a Google i fes servir només el que hi trobis. Inclou a \"fonts\" les URLs que has consultat." : ''}
Retorna un objecte JSON amb aquestes claus:
${SCHEMA}
${RULES}`;
  }
  function promptDiscover({ prov, comarca, tipus, n, extra }) {
    const zona = comarca ? `la comarca ${comarca}` : prov ? `la província de ${prov}` : 'tot Catalunya';
    const tipusTxt = tipus || 'distribuïdors gourmet, distribuïdors HORECA que treballin petit productor, oleoteques, botigues gourmet, concept stores, vinoteques amb gourmet i empreses de lots de regal';
    const existents = state.items.map(i => i.nom).slice(0, 400).join('; ');
    return `Ets l'assistent comercial de BARROER. Context: ${CFG.briefIA || ''}

Busca a Google ${n} negocis reals de ${zona} (Catalunya) que puguin vendre o distribuir BARROER. Tipus que interessen: ${tipusTxt}.
${extra ? `Criteri extra: ${extra}.` : ''}
Prioritza els que tenen sensibilitat pel producte local, artesà i de petit productor.
No incloguis cap d'aquests, que ja els tenim: ${existents}.
Només negocis que existeixin ara i que puguis confirmar amb una font web. Si tens indicis que un negoci ha tancat, no l'incloguis.
Retorna un JSON amb aquesta forma: {"candidats": [ ...objectes amb aquestes claus... ]}
${SCHEMA}
${RULES}`;
  }

  /* ---------------- Modal genèric ---------------- */
  let modalKind = null;
  function openModal(html, kind) {
    const m = $('#modal');
    m.innerHTML = `<div class="dialog">${html}</div>`;
    m.hidden = false;
    modalKind = kind;
    setTimeout(() => { const f = m.querySelector('[autofocus]') || m.querySelector('input, textarea, select, button'); if (f) f.focus(); }, 30);
  }
  function closeModal() { $('#modal').hidden = true; $('#modal').innerHTML = ''; modalKind = null; }
  const dialogHead = (title) => `<div class="dialog-head"><h2>${title}</h2><button type="button" class="btn btn-quiet" data-act="close-modal">Tancar</button></div>`;

  /* ---------------- Alta manual ---------------- */
  function openAddManual(prefill) {
    const p = prefill || {};
    openModal(`${dialogHead('Afegir a mà')}
      <form id="add-form" class="dialog-body">
        <div class="grid2">
          <label class="field full"><span>Nom</span><input name="nom" required autofocus value="${esc(p.nom || '')}"></label>
          <label class="field"><span>Tipus</span><select name="tipus">${opt(TIPUS, p.tipus || 'Botiga gourmet')}</select></label>
          <label class="field"><span>Província</span><select name="provincia"><option value="">Sense província</option>${opt(PROVINCIES, p.provincia || '')}</select></label>
          <label class="field"><span>Ciutat</span><input name="ciutat" value="${esc(p.ciutat || '')}"></label>
          <label class="field"><span>Comarca</span><input name="comarca" list="dl-comarques-add" value="${esc(p.comarca || '')}"></label>
          <label class="field"><span>Web</span><input name="web" inputmode="url"></label>
          <label class="field"><span>Instagram</span><input name="instagram" placeholder="@usuari"></label>
          <label class="field full"><span>Notes</span><textarea name="notes" rows="2"></textarea></label>
        </div>
        <datalist id="dl-comarques-add">${COMARCA_NAMES.map(c => `<option value="${esc(c)}">`).join('')}</datalist>
        <div id="add-dup"></div>
        <div class="dialog-foot" style="padding:8px 0 0">
          <button type="button" class="btn btn-quiet" data-act="close-modal">Cancel·lar</button>
          <button type="submit" class="btn btn-dark">Crear fitxa</button>
        </div>
      </form>`, 'add');
  }
  function submitAddManual(form, force) {
    const fd = Object.fromEntries(new FormData(form).entries());
    if (!fd.nom.trim()) return;
    const cand = normalizeItem(Object.assign({}, fd, { origen: 'Manual', verificat: true }));
    const dup = !force && findDup(cand);
    if (dup) {
      $('#add-dup').innerHTML = `<div class="notice warn">Ja tens <b>${esc(dup.item.nom)}</b> (coincideix ${dup.by}).
        <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn btn-sm" data-open-close="${dup.item.id}">Obrir l'existent</button><button type="button" class="btn btn-sm btn-quiet" id="add-force">Crear igualment</button></div></div>`;
      return;
    }
    state.items.unshift(cand); persist(); closeModal(); renderFiltersUI(); render(); openDrawer(cand.id);
    toast('Fitxa creada.');
  }

  /* ---------------- Afegir amb IA ---------------- */
  function keyNotice() {
    return `<div class="notice">Per fer servir la IA cal una clau de Google Gemini. És gratuïta i es guarda només en aquest navegador.
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
        <input type="password" id="inline-key" placeholder="Enganxa la clau (comença per AIza)" style="flex:1;min-width:200px;border:1px solid var(--linia);border-radius:7px;padding:8px 10px">
        <button type="button" class="btn btn-dark btn-sm" data-act="save-inline-key">Desar clau</button>
      </div>
      <p class="hint" style="margin:8px 0 0">La pots crear a <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener">aistudio.google.com/app/apikey</a> amb el teu compte de Google.</p></div>`;
  }
  function openAI(tab) {
    if (tab) state.ai.tab = tab;
    state.ai.result = null; state.ai.cands = null; state.ai.busy = false;
    openModal(`${dialogHead('Afegir amb IA')}
      <div class="tabs" role="tablist">
        ${[['captura', 'Captura o foto'], ['text', 'Text o enllaç'], ['descobrir', 'Descobrir nous']].map(([v, l]) => `<button type="button" role="tab" data-ai-tab="${v}" aria-selected="${state.ai.tab === v}">${l}</button>`).join('')}
      </div>
      <div class="dialog-body" id="ai-body"></div>`, 'ai');
    renderAIBody();
  }
  function renderAIBody() {
    const body = $('#ai-body'); if (!body) return;
    const a = state.ai;
    const needKey = !localStorage.getItem(K.key);
    let html = needKey ? keyNotice() : '';
    if (a.tab === 'captura') {
      html += `<p class="hint">Una captura d'un perfil d'Instagram, una web, una targeta de visita o la foto d'un aparador. Pots arrossegar-la, triar-la o enganxar-la amb Ctrl+V / ⌘+V.</p>
        <div class="drop" id="ai-drop" tabindex="0" role="button" aria-label="Tria una imatge">
          ${a.image ? `<p><b>Imatge a punt.</b> Clica per canviar-la.</p><img src="${a.image.url}" alt="Imatge que llegirà la IA">` : `<p><b>Deixa la imatge aquí</b></p><p class="hint" style="margin:0">o clica per triar-la</p>`}
        </div>
        <label class="check" style="margin-top:12px"><input type="checkbox" id="ai-search" checked><span>Completar les dades que faltin amb una cerca a Google</span></label>
        <button type="button" class="btn btn-primary" id="ai-run-image" ${a.image && !a.busy ? '' : 'disabled'}>Llegir amb IA</button>`;
    } else if (a.tab === 'text') {
      html += `<label class="field"><span>Bio d'Instagram, signatura d'un correu, text d'una web, un enllaç o només el nom i la ciutat</span>
        <textarea id="ai-text" rows="5" placeholder="Ex.: Colmado Múrria, Barcelona&#10;Ex.: https://www.instagram.com/olisal.bcn/"></textarea></label>
        <label class="check"><input type="checkbox" id="ai-search" checked><span>Buscar a Google per completar i verificar</span></label>
        <button type="button" class="btn btn-primary" id="ai-run-text" ${a.busy ? 'disabled' : ''}>Analitzar</button>`;
    } else {
      const comarques = COMARCA_NAMES;
      html += `<p class="hint">La IA busca a Google negocis nous que encaixin amb BARROER i que encara no tens a la llista.</p>
        <div class="grid2">
          <label class="field"><span>Província</span><select id="disc-prov"><option value="">Tot Catalunya</option>${opt(PROVINCIES, '')}</select></label>
          <label class="field"><span>Comarca</span><select id="disc-comarca"><option value="">Totes</option>${comarques.map(c => `<option>${esc(c)}</option>`).join('')}</select></label>
          <label class="field"><span>Tipus</span><select id="disc-tipus"><option value="">Tots els que encaixen</option>${opt(TIPUS.filter(t => t !== 'Altres'), '')}</select></label>
          <label class="field"><span>Quants</span><select id="disc-n"><option>5</option><option selected>8</option><option>12</option></select></label>
          <label class="field full"><span>Criteri extra (opcional)</span><input id="disc-extra" placeholder="Ex.: que facin lots de Nadal; amb aparador de disseny; que ja venguin olis catalans"></label>
        </div>
        <button type="button" class="btn btn-primary" id="ai-run-disc" ${a.busy ? 'disabled' : ''}>Buscar candidats</button>`;
    }
    html += `<div id="ai-status"></div><div id="ai-result"></div>`;
    body.innerHTML = html;
    if (a.result) renderAIResult();
    if (a.cands) renderCands();
  }
  function aiStatus(msg, isError) {
    const el = $('#ai-status'); if (!el) return;
    el.innerHTML = msg ? `<div class="status${isError ? ' is-error' : ''}">${isError ? '' : '<span class="spinner" aria-hidden="true"></span>'}<span>${esc(msg)}</span></div>` : '';
  }
  function aiFail(e) {
    state.ai.busy = false;
    if (e.code === 'NO_KEY') { aiStatus('Primer desa la clau de Gemini.', true); const k = $('#inline-key'); if (k) k.focus(); }
    else aiStatus(e.message || String(e), true);
    $$('#ai-body button.btn-primary').forEach(b => { b.disabled = false; });
  }
  async function readImage(file) {
    if (!file || !/^image\//.test(file.type)) throw new Error('Aquest fitxer no és una imatge.');
    const dataUrl = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => rej(fr.error); fr.readAsDataURL(file); });
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("No s'ha pogut llegir la imatge.")); i.src = dataUrl; });
    const max = 1600, s = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const url = c.toDataURL('image/jpeg', 0.86);
    return { url, b64: url.split(',')[1], mime: 'image/jpeg' };
  }
  async function setAIImage(file) {
    try { state.ai.image = await readImage(file); state.ai.result = null; renderAIBody(); }
    catch (e) { toast(e.message, true); }
  }
  async function runExtract(kind) {
    const a = state.ai;
    const search = $('#ai-search') ? $('#ai-search').checked : true;
    let text = '';
    if (kind === 'text') { text = ($('#ai-text').value || '').trim(); if (!text) { aiStatus('Escriu o enganxa alguna cosa per analitzar.', true); return; } a.lastText = text; }
    a.busy = true; a.result = null; a.cands = null;
    $$('#ai-body button.btn-primary').forEach(b => { b.disabled = true; });
    $('#ai-result').innerHTML = '';
    aiStatus(search ? 'La IA està llegint i buscant a Google…' : 'La IA està llegint…');
    try {
      const r = await gemini({ prompt: promptExtract(kind, text, search), image: kind === 'image' ? a.image : null, search });
      let d = r.data; if (Array.isArray(d)) d = d[0]; if (d && d.candidats) d = d.candidats[0];
      if (!d || !d.nom) throw new Error("La IA no ha trobat cap negoci identificable. Prova amb una captura més clara o afegeix el nom i la ciutat.");
      const item = normalizeItem(Object.assign({}, d, { origen: 'IA', verificat: false, estat: 'per-contactar' }));
      if (r.webSources.length) item.notes = `Fonts consultades per la IA: ${r.webSources.join(', ')}`;
      a.result = { item, dup: findDup(item), model: r.model, searched: r.searched };
      a.busy = false; aiStatus('');
      $$('#ai-body button.btn-primary').forEach(b => { b.disabled = false; });
      renderAIResult();
    } catch (e) { aiFail(e); }
  }
  function renderAIResult() {
    const r = state.ai.result; const el = $('#ai-result'); if (!r || !el) return;
    const it = r.item;
    el.innerHTML = `
      ${r.dup ? `<div class="notice warn">Sembla que ja tens <b>${esc(r.dup.item.nom)}</b> (coincideix ${r.dup.by}). Pots completar-la amb aquestes dades o crear-ne una de nova.</div>` : ''}
      ${!r.searched ? '<div class="notice">Resultat sense cerca a Google: revisa les dades abans de confiar-hi.</div>' : ''}
      <form id="ai-form" style="margin-top:14px">
        <div class="grid2">
          <label class="field full"><span>Nom</span><input name="nom" value="${esc(it.nom)}" required></label>
          <label class="field"><span>Tipus</span><select name="tipus">${opt(TIPUS, it.tipus)}</select></label>
          <label class="field"><span>Encaix (1-5)</span><select name="encaix">${[1, 2, 3, 4, 5].map(n => `<option ${n === it.encaix ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
          <label class="field"><span>Ciutat</span><input name="ciutat" value="${esc(it.ciutat)}"></label>
          <label class="field"><span>Comarca</span><input name="comarca" value="${esc(it.comarca)}" list="dl-comarques-ai"></label>
          <label class="field"><span>Web</span><input name="web" value="${esc(it.web)}"></label>
          <label class="field"><span>Instagram</span><input name="instagram" value="${esc(it.instagram)}"></label>
          <label class="field"><span>Email</span><input name="email" value="${esc(it.email)}"></label>
          <label class="field"><span>Telèfon</span><input name="telefon" value="${esc(it.telefon)}"></label>
          <label class="field full"><span>Què porten</span><textarea name="focus" rows="2">${esc(it.focus)}</textarea></label>
          <label class="field full"><span>Per què encaixa</span><textarea name="motiu_encaix" rows="2">${esc(it.motiu_encaix)}</textarea></label>
        </div>
        <datalist id="dl-comarques-ai">${COMARCA_NAMES.map(c => `<option value="${esc(c)}">`).join('')}</datalist>
        ${it.fonts.length ? `<p class="hint">Fonts: ${it.fonts.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(domainOf(u) || u)}</a>`).join(', ')}</p>` : ''}
        <p class="hint">Model: ${esc(r.model)}.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">
          ${r.dup ? `<button type="button" class="btn" data-act="ai-merge">Completar «${esc(r.dup.item.nom)}»</button>` : ''}
          <button type="submit" class="btn btn-dark">${r.dup ? 'Crear-ne una de nova' : 'Afegir a la llista'}</button>
        </div>
      </form>`;
  }
  function aiFormItem() {
    const r = state.ai.result; const fd = Object.fromEntries(new FormData($('#ai-form')).entries());
    return normalizeItem(Object.assign({}, r.item, fd, { id: r.item.id, origen: 'IA', verificat: false, fonts: r.item.fonts, canals: r.item.canals, notes: r.item.notes }));
  }
  function aiSaveNew() {
    const item = aiFormItem();
    state.items.unshift(item); persist(); closeModal(); renderFiltersUI(); render(); openDrawer(item.id);
    toast('Afegit des de la IA. Revisa les dades.');
  }
  function aiMerge() {
    const r = state.ai.result; const item = aiFormItem();
    const target = byId(r.dup.item.id); const n = mergeEmpty(target, item);
    persist(); closeModal(); render(); openDrawer(target.id);
    toast(n ? `Completats ${n} camps buits.` : 'No hi havia camps buits per completar.');
  }
  async function runDiscover() {
    const a = state.ai;
    const params = { prov: $('#disc-prov').value, comarca: $('#disc-comarca').value, tipus: $('#disc-tipus').value, n: +$('#disc-n').value || 8, extra: $('#disc-extra').value.trim() };
    if (params.comarca && !params.prov && COMARQUES[params.comarca]) params.prov = COMARQUES[params.comarca][0];
    a.busy = true; a.cands = null; a.result = null;
    $$('#ai-body button.btn-primary').forEach(b => { b.disabled = true; });
    $('#ai-result').innerHTML = '';
    aiStatus('Buscant a Google. Pot trigar uns 20-40 segons…');
    try {
      const r = await gemini({ prompt: promptDiscover(params), search: true });
      let list = Array.isArray(r.data) ? r.data : (r.data.candidats || r.data.candidates || []);
      list = list.filter(x => x && x.nom).map(x => normalizeItem(Object.assign({}, x, { origen: 'IA', verificat: false, estat: 'per-contactar' })));
      if (!list.length) throw new Error('La IA no ha trobat candidats nous amb aquests criteris. Prova una altra zona o tipus.');
      a.cands = { list: list.map(item => ({ item, dup: findDup(item), on: !findDup(item) })), model: r.model, searched: r.searched, sources: r.webSources };
      a.busy = false; aiStatus('');
      $$('#ai-body button.btn-primary').forEach(b => { b.disabled = false; });
      renderCands();
    } catch (e) { aiFail(e); }
  }
  function renderCands() {
    const c = state.ai.cands; const el = $('#ai-result'); if (!c || !el) return;
    const nOn = c.list.filter(x => x.on).length;
    el.innerHTML = `
      ${!c.searched ? '<div class="notice warn">La cerca a Google no ha funcionat amb aquesta clau. Aquests resultats surten del coneixement del model i poden no existir: verifica\'ls tots.</div>' : ''}
      <ul class="cands">${c.list.map((x, i) => `
        <li class="cand${x.dup ? ' is-dup' : ''}">
          <input type="checkbox" data-cand="${i}" ${x.on ? 'checked' : ''} aria-label="Seleccionar ${esc(x.item.nom)}">
          <div>
            <div class="cand-name">${esc(x.item.nom)} ${x.dup ? `<span class="tag">Ja hi és: ${esc(x.dup.item.nom)}</span>` : ''}</div>
            <div class="cand-meta">${esc(x.item.tipus)}${placeLine(x.item) ? ', ' + esc(placeLine(x.item)) : ''}${x.item.web ? ` <a href="${esc(x.item.web)}" target="_blank" rel="noopener">${esc(domainOf(x.item.web))}</a>` : ''}</div>
            ${x.item.motiu_encaix ? `<div class="cand-why">${esc(x.item.motiu_encaix)}</div>` : ''}
          </div>
          ${fit(x.item.encaix)}
        </li>`).join('')}</ul>
      <p class="hint">Model: ${esc(c.model)}. Tot el que afegeixis queda marcat com a IA fins que el verifiquis.</p>
      <div style="display:flex;justify-content:flex-end"><button type="button" class="btn btn-dark" data-act="add-cands" ${nOn ? '' : 'disabled'}>Afegir seleccionats (${nOn})</button></div>`;
  }
  function addCands() {
    const c = state.ai.cands; if (!c) return;
    const sel = c.list.filter(x => x.on).map(x => x.item);
    if (!sel.length) return;
    sel.forEach(it => { if (c.sources && c.sources.length && !it.notes) it.notes = `Trobat amb IA. Fonts consultades: ${c.sources.slice(0, 6).join(', ')}`; state.items.unshift(it); });
    persist(); closeModal(); renderFiltersUI(); render();
    toast(`Afegits ${sel.length} distribuïdors. Queden marcats com a IA.`);
  }
  async function enrichItem(it) {
    const btn = $('#d-enrich');
    const text = [it.nom, it.ciutat, it.comarca, it.web, it.instagram].filter(Boolean).join(', ');
    if (btn) { btn.disabled = true; btn.textContent = 'Buscant…'; }
    try {
      const r = await gemini({ prompt: promptExtract('text', text, true), search: true });
      let d = r.data; if (Array.isArray(d)) d = d[0];
      const inc = normalizeItem(Object.assign({}, d, { origen: 'IA' }));
      const n = mergeEmpty(it, inc);
      if (!it.motiu_encaix && inc.motiu_encaix) { it.motiu_encaix = inc.motiu_encaix; }
      persist(); renderDrawer(); render();
      toast(n ? `IA: ${n} camps completats.` : 'La IA no ha trobat res nou per afegir.');
    } catch (e) {
      if (e.code === 'NO_KEY') { openSettings('ia'); toast('Primer desa la clau de Gemini.', true); }
      else toast(e.message, true);
    } finally { const b = $('#d-enrich'); if (b) { b.disabled = false; b.textContent = 'Completar amb IA'; } }
  }

  /* ---------------- Excel ---------------- */
  const XL = [
    ['id', 'ID'], ['nom', 'Nom'], ['tipus', 'Tipus'], ['canals', 'Canals'], ['estat', 'Estat'], ['prioritat', 'Prioritat'], ['encaix', 'Encaix (1-5)'],
    ['ciutat', 'Ciutat'], ['comarca', 'Comarca'], ['provincia', 'Província'], ['adreca', 'Adreça'], ['web', 'Web'], ['instagram', 'Instagram'],
    ['email', 'Email'], ['telefon', 'Telèfon'], ['contacte', 'Persona de contacte'], ['focus', 'Què porten'], ['motiu_encaix', 'Per què encaixa'],
    ['seguent_pas', 'Següent pas'], ['data_seguiment', 'Data de seguiment'], ['ultim', 'Últim contacte'], ['notes', 'Notes'], ['fonts', 'Fonts'],
    ['origen', 'Origen'], ['verificat', 'Verificat'], ['creat', 'Creat'], ['actualitzat', 'Actualitzat']
  ];
  const XL_W = { nom: 30, focus: 50, motiu_encaix: 44, notes: 40, fonts: 50, web: 30, instagram: 34, adreca: 30, seguent_pas: 30, ultim: 40 };
  function toRow(it) {
    const last = it.interaccions.slice().sort((a, b) => String(b.data).localeCompare(String(a.data)))[0];
    const row = {};
    XL.forEach(([k, l]) => {
      let v = it[k];
      if (k === 'canals') v = it.canals.join(', ');
      else if (k === 'estat') v = ESTAT[it.estat].nom;
      else if (k === 'fonts') v = it.fonts.join(' | ');
      else if (k === 'verificat') v = it.verificat ? 'Sí' : 'No';
      else if (k === 'creat' || k === 'actualitzat') v = String(v || '').slice(0, 10);
      else if (k === 'ultim') v = last ? `${last.data} ${last.tipus}: ${last.text}` : '';
      row[l] = v ?? '';
    });
    return row;
  }
  function exportExcel(list) {
    if (!window.XLSX) { toast("La llibreria d'Excel no s'ha carregat. Revisa la connexió.", true); return; }
    if (!list.length) { toast('No hi ha res per exportar amb aquests filtres.', true); return; }
    const ws = XLSX.utils.json_to_sheet(list.map(toRow), { header: XL.map(c => c[1]) });
    ws['!cols'] = XL.map(([k, l]) => ({ wch: XL_W[k] || Math.max(10, l.length + 2) }));
    if (ws['!ref']) ws['!autofilter'] = { ref: ws['!ref'] };
    const ints = [];
    list.forEach(it => it.interaccions.forEach(x => ints.push({ ID: it.id, Nom: it.nom, Data: x.data, Tipus: x.tipus, Text: x.text, Autor: x.autor || '' })));
    const ws2 = XLSX.utils.json_to_sheet(ints, { header: ['ID', 'Nom', 'Data', 'Tipus', 'Text', 'Autor'] });
    ws2['!cols'] = [{ wch: 14 }, { wch: 30 }, { wch: 12 }, { wch: 12 }, { wch: 60 }, { wch: 12 }];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Distribuïdors');
    XLSX.utils.book_append_sheet(wb, ws2, 'Interaccions');
    XLSX.writeFile(wb, `BARROER_Dr-Comercial_${todayISO()}.xlsx`);
    toast(`Excel exportat: ${list.length} distribuïdors.`);
  }
  const SYN = {
    id: ['id'], nom: ['nom', 'name', 'nombre', 'empresa', 'distribuidor', 'raosocial', 'razonsocial', 'company', 'negoci', 'negocio'],
    tipus: ['tipus', 'tipo', 'type', 'categoria', 'category'], canals: ['canals', 'canales', 'channels', 'canal'],
    estat: ['estat', 'estado', 'status'], prioritat: ['prioritat', 'prioridad', 'priority'],
    encaix: ['encaix', 'encaix15', 'fit', 'encaje', 'puntuacio', 'puntuacion', 'score'],
    ciutat: ['ciutat', 'ciudad', 'city', 'poblacio', 'poblacion', 'municipi', 'municipio', 'localitat', 'localidad', 'town'],
    comarca: ['comarca', 'region', 'regio'], provincia: ['provincia', 'province'],
    adreca: ['adreca', 'direccion', 'address', 'direccio', 'domicili', 'domicilio'],
    web: ['web', 'website', 'url', 'paginaweb', 'llocweb', 'sitioweb'], instagram: ['instagram', 'ig'],
    email: ['email', 'correu', 'correo', 'mail', 'correuelectronic', 'correoelectronico'],
    telefon: ['telefon', 'telefono', 'phone', 'tel', 'mobil', 'movil'],
    contacte: ['personadecontacte', 'contacte', 'contacto', 'personadecontacto', 'contact'],
    focus: ['queporten', 'focus', 'productes', 'productos', 'descripcio', 'descripcion', 'description'],
    motiu_encaix: ['perqueencaixa', 'motiuencaix', 'porqueencaja', 'motivo'],
    seguent_pas: ['seguentpas', 'siguientepaso', 'nextstep', 'proximpas'],
    data_seguiment: ['datadeseguiment', 'dataseguiment', 'fechaseguimiento', 'fechadeseguimiento', 'seguimiento', 'seguiment', 'followup'],
    notes: ['notes', 'notas', 'observacions', 'observaciones', 'comentaris', 'comentarios'],
    fonts: ['fonts', 'fuentes', 'sources'], origen: ['origen'], verificat: ['verificat', 'verificado', 'verified'],
    creat: ['creat', 'creado', 'created'], actualitzat: ['actualitzat', 'actualizado', 'updated']
  };
  const hk = s => norm(s).replace(/[^a-z0-9]/g, '');
  const HEAD = {}; Object.entries(SYN).forEach(([f, arr]) => arr.forEach(a => { HEAD[a] = f; }));
  async function importExcel(file) {
    if (!window.XLSX) { toast("La llibreria d'Excel no s'ha carregat. Revisa la connexió.", true); return; }
    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: 'array', cellDates: true });
      const sn = wb.SheetNames.find(n => /distrib/.test(norm(n))) || wb.SheetNames[0];
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { defval: '', raw: false, dateNF: 'yyyy-mm-dd' });
      let added = 0, updated = 0, skipped = 0;
      rows.forEach(r => {
        const o = {};
        Object.entries(r).forEach(([h, v]) => { const f = HEAD[hk(h)]; if (f && str(v) !== '') o[f] = v; });
        if (!o.nom) { skipped++; return; }
        const cand = normalizeItem(Object.assign({}, o, { origen: o.origen || 'Excel' }));
        const existing = (o.id && byId(str(o.id))) || (findDup(cand) || {}).item;
        if (existing) {
          Object.keys(o).forEach(f => { if (f !== 'id' && f !== 'creat') existing[f] = cand[f]; });
          if (o.ciutat) { existing.lat = null; existing.lng = null; }
          touch(existing); updated++;
        } else { if (!o.id) cand.id = uid(); state.items.push(cand); added++; }
      });
      let intsN = 0;
      const sn2 = wb.SheetNames.find(n => /interacc/.test(norm(n)));
      if (sn2) {
        XLSX.utils.sheet_to_json(wb.Sheets[sn2], { defval: '', raw: false, dateNF: 'yyyy-mm-dd' }).forEach(r => {
          const it = byId(str(r.ID || r.id)); const text = str(r.Text || r.text); if (!it || !text) return;
          const data = cleanDate(r.Data || r.data) || todayISO();
          if (it.interaccions.some(x => x.data === data && x.text === text)) return;
          it.interaccions.push({ id: uid(), data, tipus: matchFrom(INT_TIPUS, r.Tipus || r.tipus) || 'Nota', text, autor: str(r.Autor || r.autor) });
          intsN++;
        });
      }
      persist(); renderFiltersUI(); render();
      toast(`Importat: ${added} nous, ${updated} actualitzats${intsN ? `, ${intsN} contactes` : ''}${skipped ? `, ${skipped} files sense nom` : ''}.`);
    } catch (e) { toast("No s'ha pogut llegir l'Excel: " + e.message, true); }
  }

  /* ---------------- Còpia JSON ---------------- */
  function exportJSON() {
    const blob = new Blob([JSON.stringify({ app: 'dr-comercial-barroer', exportat: nowISO(), items: state.items }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `BARROER_Dr-Comercial_copia_${todayISO()}.json`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Còpia descarregada.');
  }
  async function importJSON(file) {
    try {
      const j = JSON.parse(await file.text());
      const items = Array.isArray(j) ? j : j.items;
      if (!Array.isArray(items)) throw new Error('El fitxer no té una llista de distribuïdors.');
      if (!confirm(`Substituir les ${state.items.length} fitxes d'aquest navegador per les ${items.length} de la còpia?`)) return;
      state.items = items.map(i => normalizeItem(i)); persist(); closeModal(); renderFiltersUI(); render();
      toast(`Còpia restaurada: ${items.length} fitxes.`);
    } catch (e) { toast("No s'ha pogut restaurar: " + e.message, true); }
  }

  /* ---------------- Configuració ---------------- */
  function openSettings(tab) {
    openModal(`${dialogHead('Configuració')}
      <div class="tabs" role="tablist">${[['ia', 'IA'], ['dades', 'Dades'], ['usuaris', 'Usuaris'], ['accessos', 'Accessos']].map(([v, l]) => `<button type="button" role="tab" data-set-tab="${v}" aria-selected="${(tab || 'ia') === v}">${l}</button>`).join('')}</div>
      <div class="dialog-body" id="set-body"></div>`, 'settings');
    renderSettings(tab || 'ia');
  }
  function renderSettings(tab) {
    $$('[data-set-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.setTab === tab));
    const body = $('#set-body'); if (!body) return;
    if (tab === 'ia') {
      const key = localStorage.getItem(K.key) || '';
      const manual = localStorage.getItem(K.model) || '';
      const models = state.models.filter(n => /^gemini-/.test(n));
      body.innerHTML = `
        <p class="hint">L'alta amb IA i la cerca de nous distribuïdors fan servir Google Gemini amb la teva clau. Té una quota gratuïta. La clau es guarda només en aquest navegador, mai a GitHub.</p>
        <label class="field"><span>Clau de Gemini</span><input type="password" id="set-key" value="${esc(key)}" placeholder="AIza…" autocomplete="off"></label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
          <button type="button" class="btn btn-dark btn-sm" data-act="save-key">Desar clau</button>
          <button type="button" class="btn btn-sm" data-act="test-key">Provar la clau</button>
          ${key ? '<button type="button" class="btn btn-sm btn-quiet" data-act="del-key">Esborrar clau</button>' : ''}
          <a class="btn btn-sm btn-quiet" href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener">Crear clau a Google AI Studio</a>
        </div>
        <label class="field"><span>Model</span><select id="set-model"><option value="">Automàtic (el Flash més recent)</option>${models.map(m => `<option ${m === manual ? 'selected' : ''}>${esc(m)}</option>`).join('')}${manual && !models.includes(manual) ? `<option selected>${esc(manual)}</option>` : ''}</select></label>
        <p class="hint" id="set-key-status">${models.length ? `${models.length} models disponibles amb aquesta clau.` : 'Prova la clau per veure els models disponibles.'}</p>`;
    } else if (tab === 'dades') {
      body.innerHTML = `
        <p class="hint">Les fitxes es guarden en aquest navegador. Per passar-les a un altre dispositiu, descarrega una còpia i restaura-la allà. L'Excel serveix per treballar-les fora de l'app i tornar-les a importar.</p>
        <div style="display:grid;gap:8px;max-width:420px">
          <button type="button" class="btn" data-act="export-all">Exportar tot a Excel (${state.items.length})</button>
          <button type="button" class="btn" data-act="export-json">Descarregar còpia de seguretat (.json)</button>
          <button type="button" class="btn" data-act="import-json">Restaurar una còpia</button>
          <button type="button" class="btn btn-danger" data-act="reset-seed">Tornar a la base inicial</button>
        </div>
        <p class="hint" style="margin-top:14px">Base inicial: ${SEED.items.length} distribuïdors (versió ${SEED.version}). Ara en tens ${state.items.length}.</p>`;
    } else if (tab === 'usuaris') {
      body.innerHTML = `
        <p class="hint">Usuaris actuals: ${(CFG.users || []).map(u => esc(u.nom || u.user)).join(', ') || 'cap'}.</p>
        <p class="hint">Aquesta web és estàtica: per afegir un usuari o canviar una contrasenya, genera la línia aquí i enganxa-la a <b>config.js</b>, dins de <i>users</i>. Després puja el fitxer a GitHub. Quan canvies una contrasenya, les sessions obertes amb l'antiga es tanquen.</p>
        <form id="gen-form" class="grid2">
          <label class="field"><span>Usuari</span><input name="u" required autocapitalize="none" spellcheck="false"></label>
          <label class="field"><span>Nom visible</span><input name="n" placeholder="Ex.: Pep"></label>
          <label class="field"><span>Contrasenya</span><input name="p" type="password" required minlength="8" autocomplete="new-password"></label>
          <label class="field"><span>Repeteix-la</span><input name="p2" type="password" required minlength="8" autocomplete="new-password"></label>
          <div class="full"><button type="submit" class="btn btn-dark btn-sm">Generar línia</button></div>
        </form>
        <div id="gen-out"></div>`;
    } else {
      const log = loadJSON(K.log, []);
      body.innerHTML = `<p class="hint">Entrades i intents en aquest dispositiu.</p>
        ${log.length ? `<table class="log"><thead><tr><th>Quan</th><th>Usuari</th><th>Resultat</th><th>Dispositiu</th></tr></thead><tbody>${log.slice(0, 60).map(l => `<tr><td>${esc(fmtTime(l.t))}</td><td>${esc(l.user)}</td><td>${l.ok ? esc(l.detail || 'Entrada') : '<b style="color:var(--alerta)">Fallat</b>'}</td><td>${esc(l.device)}</td></tr>`).join('')}</tbody></table>
        <button type="button" class="btn btn-sm btn-quiet" data-act="clear-log" style="margin-top:10px">Buidar registre</button>` : '<p class="hint">Encara no hi ha registres.</p>'}`;
    }
  }
  async function testKey() {
    const input = $('#set-key'); const key = (input ? input.value : localStorage.getItem(K.key) || '').trim();
    const st = $('#set-key-status');
    if (!key) { st.textContent = 'Primer enganxa una clau.'; return; }
    st.textContent = 'Comprovant…';
    try {
      const names = await listModels(key);
      localStorage.setItem(K.key, key);
      state.models = names;
      const best = pickBest(names);
      if (best) sessionStorage.setItem('drc_auto_model', best);
      renderSettings('ia');
      $('#set-key-status').textContent = `Clau correcta. Model automàtic: ${best || 'cap compatible'}.`;
    } catch (e) { st.textContent = e.message; }
  }

  /* ---------------- Esdeveniments ---------------- */
  function bind() {
    $('#auth-form').addEventListener('submit', handleLogin);
    $('#btn-logout').addEventListener('click', logout);
    $('#btn-ia').addEventListener('click', () => openAI());
    $('#btn-add').addEventListener('click', () => openAddManual());
    $('#btn-settings').addEventListener('click', () => openSettings('ia'));
    $('#btn-export').addEventListener('click', () => exportExcel(filtered()));
    $('#btn-import').addEventListener('click', () => $('#file-excel').click());
    $('#file-excel').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) importExcel(f); });
    $('#file-json').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) importJSON(f); });
    $('#file-image').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) setAIImage(f); });
    $('#btn-filters').addEventListener('click', e => { const open = $('#filters').classList.toggle('is-open'); e.currentTarget.setAttribute('aria-expanded', open); });

    $('#q').addEventListener('input', debounce(e => { state.f.q = e.target.value; render(); }, 140));
    $('#f-prov').addEventListener('click', e => { const b = e.target.closest('[data-prov]'); if (!b) return; state.f.prov = b.dataset.prov; renderFiltersUI(); render(); });
    $('#f-tipus').addEventListener('change', e => { state.f.tipus = e.target.value; render(); });
    $('#f-comarca').addEventListener('change', e => { state.f.comarca = e.target.value; render(); });
    $('#f-encaix').addEventListener('change', e => { state.f.encaix = +e.target.value; render(); });
    $('#f-sort').addEventListener('change', e => { state.sort = e.target.value; persistUI(); render(); });
    $('#views').addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (!b) return; state.view = b.dataset.view; persistUI(); renderFiltersUI(); render(); });
    $('#pipeline').addEventListener('click', e => {
      const b = e.target.closest('.pipe'); if (!b) return;
      if (b.dataset.due) { state.f.due = !state.f.due; if (state.f.due) state.f.estat = ''; }
      else { state.f.estat = state.f.estat === b.dataset.estat ? '' : b.dataset.estat; state.f.due = false; }
      render();
    });

    // Clics globals (llista, taula, mapa, calaix, modal)
    document.addEventListener('click', e => {
      const t = e.target;
      if (t.closest('[data-stop]')) return;
      if (t.closest('#btn-clear') || t.closest('#btn-clear-2')) { clearFilters(); return; }
      const oc = t.closest('[data-open-close]'); if (oc) { closeModal(); openDrawer(oc.dataset.openClose); return; }
      const act = t.closest('[data-act]');
      if (act) { handleAct(act.dataset.act, act); return; }
      if (t.closest('#drawer')) { handleDrawerClick(e); return; }
      if (t.closest('#modal')) { handleModalClick(e); return; }
      const th = t.closest('th[data-sort]');
      if (th) { const k = th.dataset.sort; state.tableSort = { key: k, dir: state.tableSort.key === k ? -state.tableSort.dir : (k === 'encaix' ? -1 : 1) }; render(); return; }
      const open = t.closest('[data-open]');
      if (open) { openDrawer(open.dataset.open); return; }
    });
    $('#scrim').addEventListener('click', closeDrawer);
    $('#modal').addEventListener('mousedown', e => { if (e.target.id === 'modal') closeModal(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { if (!$('#modal').hidden) closeModal(); else if (state.openId) closeDrawer(); return; }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.row, .card')) { e.preventDefault(); openDrawer(e.target.dataset.open); }
    });

    // Calaix: canvis de camps
    $('#drawer').addEventListener('change', e => {
      const el = e.target.closest('[data-f]'); if (!el) return;
      const it = byId(state.openId); if (!it) return;
      updateField(it, el.dataset.f, el);
    });

    // Modal: formularis i camps
    $('#modal').addEventListener('submit', e => {
      e.preventDefault();
      if (e.target.id === 'add-form') submitAddManual(e.target);
      else if (e.target.id === 'ai-form') aiSaveNew();
      else if (e.target.id === 'gen-form') generateUserLine(e.target);
    });
    $('#modal').addEventListener('change', e => {
      if (e.target.matches('[data-cand]')) { const c = state.ai.cands; c.list[+e.target.dataset.cand].on = e.target.checked; renderCands(); }
      if (e.target.id === 'set-model') { if (e.target.value) localStorage.setItem(K.model, e.target.value); else localStorage.removeItem(K.model); toast('Model desat.'); }
      if (e.target.id === 'disc-prov') {
        const p = e.target.value; const sel = $('#disc-comarca');
        sel.innerHTML = `<option value="">Totes</option>` + COMARCA_NAMES.filter(c => !p || COMARQUES[c][0] === p).map(c => `<option>${esc(c)}</option>`).join('');
      }
    });

    // Enganxar i arrossegar imatges a la IA
    document.addEventListener('paste', e => {
      if (modalKind !== 'ai' || state.ai.tab !== 'captura') return;
      const item = Array.from(e.clipboardData ? e.clipboardData.items : []).find(i => /^image\//.test(i.type));
      if (item) { e.preventDefault(); setAIImage(item.getAsFile()); }
    });
    $('#modal').addEventListener('dragover', e => { const d = e.target.closest('#ai-drop'); if (d) { e.preventDefault(); d.classList.add('is-over'); } });
    $('#modal').addEventListener('dragleave', e => { const d = e.target.closest('#ai-drop'); if (d) d.classList.remove('is-over'); });
    $('#modal').addEventListener('drop', e => { const d = e.target.closest('#ai-drop'); if (!d) return; e.preventDefault(); d.classList.remove('is-over'); const f = e.dataTransfer.files[0]; if (f) setAIImage(f); });
    $('#modal').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'ai-drop') { e.preventDefault(); $('#file-image').click(); } });

    // Kanban: arrossegar
    $('#main').addEventListener('dragstart', e => { const c = e.target.closest('[data-drag]'); if (!c) return; e.dataTransfer.setData('text/plain', c.dataset.drag); e.dataTransfer.effectAllowed = 'move'; c.classList.add('is-drag'); });
    $('#main').addEventListener('dragend', e => { const c = e.target.closest('[data-drag]'); if (c) c.classList.remove('is-drag'); $$('.col.is-over').forEach(x => x.classList.remove('is-over')); });
    $('#main').addEventListener('dragover', e => { const col = e.target.closest('[data-col]'); if (!col) return; e.preventDefault(); $$('.col.is-over').forEach(x => x !== col && x.classList.remove('is-over')); col.classList.add('is-over'); });
    $('#main').addEventListener('drop', e => {
      const col = e.target.closest('[data-col]'); if (!col) return; e.preventDefault();
      const it = byId(e.dataTransfer.getData('text/plain')); if (!it) return;
      setEstat(it, col.dataset.col); render();
    });
  }
  function handleDrawerClick(e) {
    const t = e.target; const it = byId(state.openId); if (!it) return;
    if (t.closest('#d-close')) { closeDrawer(); return; }
    const se = t.closest('[data-set-estat]');
    if (se) { setEstat(it, se.dataset.setEstat, true); $$('[data-set-estat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.setEstat === it.estat)); markSaved(); render(); return; }
    const sf = t.closest('[data-set-fit]');
    if (sf) { it.encaix = +sf.dataset.setFit; touch(it); persist(); $$('[data-set-fit]').forEach(b => { b.classList.toggle('on', +b.dataset.setFit <= it.encaix); b.setAttribute('aria-pressed', +b.dataset.setFit === it.encaix); }); markSaved(); render(); return; }
    const tc = t.closest('[data-toggle-canal]');
    if (tc) { const c = tc.dataset.toggleCanal; it.canals = it.canals.includes(c) ? it.canals.filter(x => x !== c) : [...it.canals, c]; touch(it); persist(); tc.setAttribute('aria-pressed', it.canals.includes(c)); markSaved(); render(); return; }
    const di = t.closest('[data-del-int]');
    if (di) { if (!confirm('Esborrar aquest contacte del diari?')) return; it.interaccions = it.interaccions.filter(x => x.id !== di.dataset.delInt); touch(it); persist(); const y = $('#drawer').scrollTop; renderDrawer(); $('#drawer').scrollTop = y; markSaved(); return; }
    if (t.closest('#int-add')) { addInteraction(it); return; }
    if (t.closest('#d-delete')) { deleteItem(it); return; }
    if (t.closest('#d-enrich')) { enrichItem(it); return; }
  }
  function handleModalClick(e) {
    const t = e.target;
    const tab = t.closest('[data-ai-tab]');
    if (tab) { state.ai.tab = tab.dataset.aiTab; state.ai.result = null; state.ai.cands = null; $$('[data-ai-tab]').forEach(b => b.setAttribute('aria-selected', b === tab)); renderAIBody(); return; }
    if (t.closest('#ai-drop')) { $('#file-image').click(); return; }
    if (t.closest('#ai-run-image')) { runExtract('image'); return; }
    if (t.closest('#ai-run-text')) { runExtract('text'); return; }
    if (t.closest('#ai-run-disc')) { runDiscover(); return; }
    if (t.closest('#add-force')) { submitAddManual($('#add-form'), true); return; }
    const st = t.closest('[data-set-tab]');
    if (st) { renderSettings(st.dataset.setTab); return; }
  }
  function handleAct(act) {
    switch (act) {
      case 'close-modal': closeModal(); break;
      case 'open-ia': openAI('descobrir'); break;
      case 'save-inline-key': {
        const v = ($('#inline-key').value || '').trim();
        if (!v) { toast('Enganxa la clau primer.', true); break; }
        localStorage.setItem(K.key, v); sessionStorage.removeItem('drc_auto_model'); toast('Clau desada.'); renderAIBody(); break;
      }
      case 'save-key': {
        const v = ($('#set-key').value || '').trim();
        if (v) { localStorage.setItem(K.key, v); sessionStorage.removeItem('drc_auto_model'); toast('Clau desada.'); renderSettings('ia'); }
        else toast('Enganxa la clau primer.', true);
        break;
      }
      case 'del-key': localStorage.removeItem(K.key); sessionStorage.removeItem('drc_auto_model'); state.models = []; toast('Clau esborrada.'); renderSettings('ia'); break;
      case 'test-key': testKey(); break;
      case 'ai-merge': aiMerge(); break;
      case 'add-cands': addCands(); break;
      case 'export-all': exportExcel(sortItems(state.items, 'nom')); break;
      case 'export-json': exportJSON(); break;
      case 'import-json': $('#file-json').click(); break;
      case 'reset-seed':
        if (!confirm(`Esborrar les ${state.items.length} fitxes d'aquest navegador i tornar a la base inicial de ${SEED.items.length}? Descarrega abans una còpia si vols conservar canvis.`)) break;
        localStorage.removeItem(K.data); localStorage.removeItem(K.deleted); initData(); closeModal(); renderFiltersUI(); render(); toast('Base inicial restaurada.'); break;
      case 'clear-log': if (confirm('Buidar el registre d\'accessos d\'aquest dispositiu?')) { saveJSON(K.log, []); renderSettings('accessos'); } break;
      case 'copy-line': {
        const txt = $('#gen-line').textContent;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Línia copiada.'), () => toast('Selecciona-la i copia-la a mà.', true));
        break;
      }
    }
  }
  async function generateUserLine(form) {
    const fd = Object.fromEntries(new FormData(form).entries());
    const u = fd.u.trim().toLowerCase();
    if (!/^[a-z0-9._-]{2,32}$/.test(u)) { toast("L'usuari només pot tenir lletres sense accents, números, punts i guions.", true); return; }
    if (fd.p !== fd.p2) { toast('Les contrasenyes no coincideixen.', true); return; }
    if (fd.p.length < 8) { toast('La contrasenya ha de tenir com a mínim 8 caràcters.', true); return; }
    const h = await hashPass(u, fd.p);
    const line = `{ user: '${u}', nom: '${(fd.n || u).replace(/'/g, "\\'")}', hash: '${h}' },`;
    $('#gen-out').innerHTML = `<p class="hint">Enganxa aquesta línia a config.js, dins de <i>users</i>. Si l'usuari ja existeix, substitueix la seva línia.</p>
      <code class="line" id="gen-line">${esc(line)}</code>
      <button type="button" class="btn btn-sm" data-act="copy-line" style="margin-top:8px">Copiar</button>`;
    form.reset();
  }

  /* ---------------- Arrencada ---------------- */
  function startApp(user) {
    state.user = user;
    $('#auth').hidden = true; $('#app').hidden = false;
    initData();
    renderFiltersUI();
    render();
  }
  function boot() {
    bind();
    const s = readSession();
    if (s) startApp(s);
    else { $('#auth').hidden = false; $('#app').hidden = true; setTimeout(() => $('#auth-user').focus(), 50); }
  }

  window.__drc = { state, sha256js, hashPass, normalizeItem, findDup, pickBest, parseLooseJSON, coordsFor, toRow };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
