(function(w){
  const KEY = 'MATKA_V14_DB';
  const URL_KEY = 'MATKA_FETCH_URL';
  const DEFAULT_URL = "https://script.google.com/macros/s/AKfycbxL_siCB_lu31gzfMcxKHWRclTh0I76-liybBOrKfyDFUX6BxTwwPLQKh9cZC85ugGsog/exec";
  const RED_JODIS = ['05','16','27','38','49','50','61','72','83','94'];
  const DOUBLE_JODIS = ['00','11','22','33','44','55','66','77','88','99'];
  const PANNA_GROUPS = [{"name": "222", "members": ["777", "222", "227", "277"]}, {"name": "444", "members": ["444", "999", "499", "449"]}, {"name": "666", "members": ["111", "666", "166", "116"]}, {"name": "888", "members": ["888", "333", "338", "388"]}, {"name": "000", "members": ["555", "000", "500", "550"]}, {"name": "123", "members": ["128", "123", "678", "178", "236", "367", "137", "268"]}, {"name": "345", "members": ["345", "890", "390", "340", "480", "458", "589", "359"]}, {"name": "567", "members": ["157", "567", "120", "260", "670", "170", "256", "125"]}, {"name": "789", "members": ["789", "234", "248", "478", "239", "289", "347", "379"]}, {"name": "456", "members": ["456", "145", "140", "190", "690", "460", "159", "569"]}, {"name": "470", "members": ["470", "240", "290", "790", "245", "259", "579", "457"]}, {"name": "246", "members": ["246", "269", "129", "124", "147", "179", "679", "467"]}, {"name": "369", "members": ["346", "369", "148", "134", "139", "189", "689", "468"]}, {"name": "130", "members": ["130", "180", "680", "360", "356", "568", "158", "135"]}, {"name": "230", "members": ["230", "280", "780", "370", "258", "235", "357", "578"]}, {"name": "100", "members": ["100", "600", "155", "556", "560", "150"]}, {"name": "200", "members": ["200", "700", "255", "557", "570", "250"]}, {"name": "300", "members": ["300", "800", "355", "558", "580", "350"]}, {"name": "400", "members": ["400", "900", "455", "559", "590", "450"]}, {"name": "366", "members": ["366", "668", "113", "118", "168", "136"]}, {"name": "330", "members": ["335", "330", "588", "880", "380", "358"]}, {"name": "110", "members": ["110", "115", "660", "566", "156", "160"]}, {"name": "440", "members": ["445", "440", "599", "990", "490", "459"]}, {"name": "220", "members": ["220", "225", "770", "577", "257", "270"]}, {"name": "334", "members": ["339", "334", "889", "488", "348", "389"]}, {"name": "399", "members": ["399", "899", "344", "448", "489", "349"]}, {"name": "377", "members": ["778", "377", "228", "223", "237", "278"]}, {"name": "477", "members": ["779", "477", "229", "224", "247", "279"]}, {"name": "144", "members": ["446", "144", "699", "199", "149", "469"]}, {"name": "177", "members": ["177", "677", "122", "226", "267", "127"]}, {"name": "114", "members": ["119", "114", "669", "466", "146", "169"]}, {"name": "133", "members": ["336", "133", "688", "188", "138", "368"]}, {"name": "233", "members": ["337", "233", "788", "288", "238", "378"]}, {"name": "266", "members": ["266", "667", "112", "117", "167", "126"]}, {"name": "244", "members": ["447", "244", "799", "299", "249", "479"]}];
  const JODI_GROUPS = {"11": ["11", "16", "61", "66"], "12": ["12", "17", "21", "26", "62", "67", "71", "76"], "13": ["13", "18", "31", "36", "63", "68", "81", "86"], "14": ["14", "19", "41", "46", "64", "69", "91", "96"], "15": ["10", "15", "60", "65", "01", "06", "51", "56"], "22": ["22", "27", "72", "77"], "23": ["23", "28", "32", "37", "73", "78", "82", "87"], "24": ["24", "29", "42", "47", "74", "79", "92", "97"], "25": ["20", "25", "52", "57", "70", "75", "02", "07"], "33": ["33", "38", "83", "88"], "34": ["34", "39", "43", "48", "84", "89", "93", "98"], "35": ["30", "35", "53", "58", "80", "85", "03", "08"], "44": ["44", "49", "94", "99"], "45": ["40", "45", "54", "59", "90", "95", "04", "09"], "55": ["00", "05", "50", "55"]};
  let mem = { markets: [], records: [] };

  const norm = s => String(s || '').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim().toUpperCase();
  const validP = v => /^\d{3}$/.test(String(v || '').trim()) ? String(v).trim() : '';
  const ank = p => validP(p) ? ((+p[0] + +p[1] + +p[2]) % 10) : null;
  const dig = v => (v === null || v === undefined || v === '') ? null : (((parseInt(v,10) % 10) + 10) % 10);
  const toCycleMin = t => {
    const m = String(t || '').match(/(\d{1,2})[:.](\d{2})/);
    if (!m) return 9999;
    const mins = (+m[1] * 60) + (+m[2]);
    return mins < 360 ? mins + 1440 : mins;
  };
  const today = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  };
  const shiftDay = (k, delta) => {
    const d = new Date(k + 'T12:00:00');
    d.setDate(d.getDate() + delta);
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  };
  const normDate = v => {
    const s = String(v || '').replace(/^\uFEFF/, '').trim().replace(/^["']|["']$/g, '');
    if (!s) return '';
    // YYYY-MM-DD or YYYY/MM/DD or YYYY.MM.DD
    let m = s.match(/^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})(?:[T\s].*)?$/);
    if (m) return `${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
    // DD-MM-YYYY or DD/MM/YYYY or DD.MM.YYYY (or MM/DD/YYYY if second > 12)
    m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})(?:[T\s].*)?$/);
    if (m) {
      let a = parseInt(m[1], 10), b = parseInt(m[2], 10), y = m[3];
      if (a <= 12 && b > 12) { const tmp = a; a = b; b = tmp; }
      if (a >= 1 && a <= 31 && b >= 1 && b <= 12) {
        return `${y}-${String(b).padStart(2,'0')}-${String(a).padStart(2,'0')}`;
      }
    }
    // DD-MMM-YYYY (e.g. 25-Dec-2026)
    const months = {JAN:'01',FEB:'02',MAR:'03',APR:'04',MAY:'05',JUN:'06',JUL:'07',AUG:'08',SEP:'09',OCT:'10',NOV:'11',DEC:'12'};
    m = s.match(/^(\d{1,2})[\s\-\/]([A-Za-z]{3})[\s\-\/](\d{4})$/);
    if (m && months[m[2].toUpperCase()]) {
      return `${m[3]}-${months[m[2].toUpperCase()]}-${m[1].padStart(2,'0')}`;
    }
    return '';
  };

  function readDb(){
    try {
      const raw = localStorage.getItem(KEY);
      if (raw){ const j = JSON.parse(raw); if (j && Array.isArray(j.markets) && Array.isArray(j.records)){ mem = j; return mem; } }
    } catch(_){}
    return mem;
  }
  function writeDb(d){ mem = d; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch(_){} }

  function seed(){
    const d = readDb();
    if (d.markets.length){
      d.markets = d.markets.map(m => ({ ...m, name: norm(m.name), enabled: m.enabled !== false }));
      return d;
    }
    d.markets = [
      {id:'m_1',name:'SRIDEVI',openTime:'11:35',closeTime:'12:35',enabled:true},
      {id:'m_2',name:'TIME BAZAR',openTime:'13:00',closeTime:'14:00',enabled:true},
      {id:'m_3',name:'MILAN DAY',openTime:'15:00',closeTime:'17:00',enabled:true},
      {id:'m_4',name:'KALYAN',openTime:'15:45',closeTime:'17:45',enabled:true},
      {id:'m_5',name:'SRIDEVI NIGHT',openTime:'19:00',closeTime:'20:00',enabled:true},
      {id:'m_6',name:'MILAN NIGHT',openTime:'21:00',closeTime:'23:00',enabled:true},
      {id:'m_7',name:'MAIN BAZAR',openTime:'21:35',closeTime:'00:05',enabled:true}
    ];
    writeDb(d);
    return d;
  }

  function sortedMarkets(includeDisabled = true){
    const d = seed();
    return d.markets
      .filter(m => includeDisabled || m.enabled !== false)
      .slice()
      .sort((a,b) => toCycleMin(a.openTime) - toCycleMin(b.openTime) || norm(a.name).localeCompare(norm(b.name)));
  }

  function saveMarket({id, name, openTime, closeTime, enabled = true}){
    const d = readDb();
    const mName = norm(name);
    if (!mName) throw new Error('Market name required.');
    const dup = d.markets.find(m => norm(m.name) === mName && m.id !== id);
    if (dup) throw new Error('Market already exists.');
    if (id){
      const m = d.markets.find(x => x.id === id);
      if (m){
        const oldName = norm(m.name);
        Object.assign(m, {name:mName, openTime:openTime||'00:00', closeTime:closeTime||'23:59', enabled:enabled!==false});
        d.records.forEach(r => { if (norm(r.marketName) === oldName) r.marketName = mName; });
      }
    } else {
      d.markets.push({id:'m_'+Date.now()+'_'+Math.random().toString(36).slice(2,5), name:mName, openTime:openTime||'00:00', closeTime:closeTime||'23:59', enabled:enabled!==false});
    }
    writeDb(d);
  }

  function toggleMarket(id){
    const d = readDb();
    const m = d.markets.find(x => x.id === id);
    if (!m) return;
    m.enabled = m.enabled === false ? true : false;
    writeDb(d);
  }

  function deleteMarket(id, deleteRecords = false){
    const d = readDb();
    const m = d.markets.find(x => x.id === id);
    if (!m) return;
    const mName = norm(m.name);
    d.markets = d.markets.filter(x => x.id !== id);
    if (deleteRecords) d.records = d.records.filter(r => norm(r.marketName) !== mName);
    writeDb(d);
  }

  function upsert(date, marketName, openP, closeP, openAnkOv = null, closeAnkOv = null){
    const d = readDb();
    const dt = normDate(date), mName = norm(marketName);
    if (!dt || !mName) return null;
    if (!d.markets.some(m => norm(m.name) === mName)){
      d.markets.push({id:'m_'+Date.now()+'_'+Math.random().toString(36).slice(2,5), name:mName, openTime:'00:00', closeTime:'23:59', enabled:true});
    }
    let r = d.records.find(x => x.date === dt && norm(x.marketName) === mName);
    if (!r){ r = {id:'r_'+Date.now()+'_'+Math.random().toString(36).slice(2,6), date:dt, marketName:mName, openPana:'', openAnk:null, closePana:'', closeAnk:null, jodi:''}; d.records.push(r); }
    const op = validP(openP), cp = validP(closeP);
    if (op){ r.openPana = op; r.openAnk = ank(op); }
    else if (openAnkOv !== null && openAnkOv !== undefined && r.openAnk === null) r.openAnk = dig(openAnkOv);
    if (cp){ r.closePana = cp; r.closeAnk = ank(cp); }
    else if (closeAnkOv !== null && closeAnkOv !== undefined && r.closeAnk === null) r.closeAnk = dig(closeAnkOv);
    if (r.openAnk !== null && r.closeAnk !== null) r.jodi = String(r.openAnk) + String(r.closeAnk);
    writeDb(d);
    return r;
  }

  function seriesStats(keys, events, matchFn){
    const n = events.length;
    const map = Object.fromEntries(keys.map(k => [k, {key:k,occ:[],count:0,curDelay:n,maxDelay:0,avgGap:Math.max(1,n/Math.max(1,keys.length)),ratio:0}]));
    events.forEach((ev, i) => matchFn(ev).forEach(k => { if (map[k]){ map[k].occ.push(i); map[k].count++; } }));
    Object.values(map).forEach(s => {
      const o = s.occ;
      s.curDelay = o.length ? (n - 1 - o[o.length - 1]) : n;
      const gaps = o.length ? [o[0]] : [n], inner = [];
      for (let i = 1; i < o.length; i++){ const g = o[i] - o[i-1] - 1; gaps.push(g); inner.push(g); }
      if (o.length) gaps.push(n - 1 - o[o.length - 1]);
      s.maxDelay = Math.max(0, ...gaps);
      s.avgGap = inner.length ? (inner.reduce((a,b) => a+b, 0) / inner.length) : Math.max(1, n / Math.max(1, keys.length));
      s.ratio = s.avgGap > 0 ? (s.curDelay / s.avgGap) : 0;
    });
    return Object.values(map);
  }

  function sortedRecords(market = 'ALL_MERGED', limit = 400){
    const d = seed();
    const enabledSet = new Set(sortedMarkets(false).map(m => norm(m.name)));
    const orderMap = new Map(sortedMarkets(true).map((m,i) => [norm(m.name), i]));
    let rows = d.records.filter(r => {
      const mn = norm(r.marketName);
      if (market === 'ALL_MERGED') return enabledSet.has(mn);
      return mn === norm(market);
    }).slice().sort((a,b) => a.date.localeCompare(b.date) || (orderMap.get(norm(a.marketName)) ?? 999) - (orderMap.get(norm(b.marketName)) ?? 999));
    if (limit && rows.length > limit) rows = rows.slice(-limit);
    return rows;
  }

  w.MatkaStore = {
    KEY, URL_KEY, DEFAULT_URL, RED_JODIS, DOUBLE_JODIS, PANNA_GROUPS, JODI_GROUPS,
    norm, validP, ank, dig, toCycleMin, today, shiftDay, normDate,
    readDb, writeDb, seed, sortedMarkets, saveMarket, toggleMarket, deleteMarket,
    upsert, seriesStats, sortedRecords
  };
})(window);