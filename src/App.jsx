import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  TrendingUp, TrendingDown, Wallet, Activity,
  ArrowUpRight, ArrowDownRight, Sun, Moon, RefreshCw,
  Wifi, WifiOff, AlertTriangle, Star,
  FolderPlus, Edit3, Check, X, Clock,
  PieChart, Download, Upload, Timer, Bell, ShieldAlert
} from 'lucide-react';

const BISTPRO_FAVICON_DATA_URL =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23071018'/%3E%3Ctext x='50%25' y='56%25' dominant-baseline='middle' text-anchor='middle' fill='%2310b981' font-family='Arial,sans-serif' font-size='28' font-weight='700'%3EBP%3C/text%3E%3C/svg%3E";

const ALL_BIST_STOCKS = Array.from(new Set([
  'A1CAP','ACSEL','ADEL','ADESE','ADGYO','AEFES','AFYON','AGESA','AGHOL','AGROT',
  'AHGAZ','AKBNK','AKCNS','AKENR','AKFGY','AKFYE','AKGRT','AKMGY','AKSA','AKSEN',
  'AKSGY','AKSUE','AKYHO','ALARK','ALBRK','ALCAR','ALCTL','ALFAS','ALGYO','ALKA',
  'ALKIM','ALMAD','ALTNY','ALVES','ANELE','ANGEN','ANHYT','ANSGR','ARASE','ARCLK',
  'ARDYZ','ARENA','ARSAN','ARTMS','ARZUM','ASELS','ASGYO','ASTOR','ASUZU','ATAGY',
  'ATAKP','ATATP','ATEKS','ATLAS','ATSYH','AVGYO','AVHOL','AVOD','AVPGY','AVTUR',
  'AYCES','AYDEM','AYEN','AYES','AYGAZ','AZTEK','BAGFS','BAKAB','BALAT','BANVT',
  'BARMA','BASCM','BASGZ','BAYRK','BEGYO','BERA','BEYAZ','BFREN','BIENY','BIGCH',
  'BIMAS','BINHO','BIOEN','BIZIM','BJKAS','BLCYT','BMSCH','BMSTL','BNTAS','BOBET',
  'BORLS','BORSK','BOSSA','BRISA','BRKO','BRKSN','BRKVY','BRLSM','BRMEN','BRSAN',
  'BRYAT','BSOKE','BTCIM','BUCIM','BURCE','BURVA','BVSAN','BYDNR','CANTE','CASA',
  'CATES','CCOLA','CELHA','CEMAS','CEMTS','CEOEM','CIMSA','CLEBI','CMBTN','CMENT',
  'CONSE','COSMO','CRDFA','CRFSA','CUSAN','CVKMD','CWENE','DAGHL','DAGI','DAPGM',
  'DARDL','DENGE','DERHL','DERIM','DESA','DESPC','DEVA','DGATE','DGGYO','DGNMO',
  'DIRIT','DITAS','DMRGD','DMSAS','DNISI','DOAS','DOBUR','DOCO','DOFER','DOGUB',
  'DOHOL','DOKTA','DURDO','DYOBY','DZGYO','EBEBK','ECILC','ECZYT','EDATA','EDIP',
  'EFORC','EGEEN','EGEPO','EGGUB','EGPRO','EGSER','EKGYO','EKIZ','EKOS','EKSUN',
  'ELITE','EMKEL','EMNIS','ENERY','ENJSA','ENKAI','ENSRI','ENTRA','EPLAS','ERBOS',
  'ERCB','EREGL','ERSU','ESCAR','ESCOM','ESEN','ETILR','ETYAT','EUHOL','EUKYO',
  'EUPWR','EUREN','EUYO','EYGYO','FADE','FENER','FLAP','FMIZP','FONET','FORMT',
  'FORTE','FRIGO','FROTO','FZLGY','GARAN','GARFA','GEDIK','GEDZA','GENIL','GENTS',
  'GEREL','GESAN','GIPTA','GLBMD','GLCVY','GLRYH','GLYHO','GMTAS','GOKNR','GOLTS',
  'GOODY','GOZDE','GRNYO','GRSEL','GRTRK','GSDDE','GSDHO','GSRAY','GUBRF','GWIND',
  'GZNMI','HALKB','HATEK','HATSN','HDFGS','HEDEF','HEKTS','HKTM','HLGYO','HOROZ',
  'HRKET','HTTBT','HUBVC','HUNER','HURGZ','ICBCT','ICUGS','IDGYO','IEYHO','IHAAS',
  'IHEVA','IHGZT','IHLAS','IHLGM','IHYAY','IMASM','INDES','INFO','INGRM','INTEM',
  'INVEO','INVES','IPEKE','ISATR','ISBIR','ISBTR','ISCTR','ISDMR','ISFIN','ISGSY',
  'ISGYO','ISKPL','ISKUR','ISMEN','ISSEN','ISYAT','IZENR','IZFAS','IZINV','IZMDC',
  'JANTS','KAPLM','KAREL','KARSN','KARTN','KARYE','KATMR','KAYSE','KBORU','KCAER',
  'KCHOL','KENT','KERVN','KERVT','KFEIN','KGYO','KIMMR','KLGYO','KLKIM','KLMSN',
  'KLNMA','KLRHO','KLSER','KLSYN','KMPUR','KNFRT','KOCMT','KONKA','KONTR','KONYA',
  'KOPOL','KORDS','KOTON','KOZAA','KOZAL','KRDMA','KRDMB','KRDMD','KRGYO','KRONT',
  'KRPLS','KRSTL','KRTEK','KRVGD','KSTUR','KTLEV','KTSKR','KUTPO','KUVVA','KUYAS',
  'KZBGY','KZGYO','LIDER','LIDFA','LILAK','LINK','LKMNH','LMKDC','LOGO','LRSHO',
  'LUKSK','MAALT','MACKO','MAGEN','MAKIM','MAKTK','MANAS','MARBL','MARKA','MARTI',
  'MAVI','MEDTR','MEGAP','MEGMT','MEKAG','MEPET','MERCN','MERIT','MERKO','METRO',
  'METUR','MGROS','MHRGY','MIATK','MMCAS','MNDRS','MNDTR','MOBTL','MOGAN','MPARK',
  'MRGYO','MRSHL','MSGYO','MTRKS','MTRYO','MZHLD','NATEN','NETAS','NIBAS','NTGAZ',
  'NTHOL','NUGYO','NUHCM','OBAMS','OBASE','ODAS','ODINE','OFSYM','ONCSM','ONRYT',
  'ORCAY','ORGE','ORMA','OSMEN','OSTIM','OTKAR','OTTO','OYAKC','OYAYO','OYLUM',
  'OYYAT','OZGYO','OZKGY','OZRDN','OZSUB','OZYSR','PAGYO','PAMEL','PAPIL','PARSN',
  'PASEU','PATEK','PCILT','PEGYO','PEKGY','PENGD','PENTA','PETKM','PETUN','PGSUS',
  'PINSU','PKART','PKENT','PLTUR','PNLSN','PNSUT','POLHO','POLTK','PRDGS','PRKAB',
  'PRKME','PRZMA','PSDTC','PSGYO','QNBFB','QNBFL','QUAGR','RALYH','RAYSG','REEDR',
  'RGYAS','RNPOL','RODRG','ROYAL','RTALB','RUBNS','RYGYO','RYSAS','SAFKR','SAHOL',
  'SAMAT','SANEL','SANFM','SANKO','SARKY','SASA','SAYAS','SDTTR','SEGYO','SEKFK',
  'SEKUR','SELEC','SELGD','SELVA','SEYKM','SILVR','SISE','SKBNK','SKTAS','SKYLP',
  'SKYMD','SMART','SMRTG','SNGYO','SNICA','SNKRN','SNPAM','SODSN','SOKE','SOKM',
  'SONME','SRVGY','SUMAS','SUNTK','SURGY','SUWEN','TABGD','TARKM','TATEN','TATGD',
  'TAVHL','TBORG','TCELL','TDGYO','TEKTU','TERA','TETMT','TEZOL','TGSAS','THYAO',
  'TKFEN','TKNSA','TLMAN','TMPOL','TMSN','TNZTP','TOASO','TRCAS','TRGYO','TRILC',
  'TSGYO','TSKB','TSPOR','TTKOM','TTRAK','TUCLK','TUKAS','TUPRS','TUREX','TURGG',
  'TURSG','UFUK','ULAS','ULKER','ULUFA','ULUSE','ULUUN','UMPAS','UNLU','USAK',
  'UZERB','VAKBN','VAKFN','VAKKO','VANGD','VBTYZ','VERTU','VERUS','VESBE','VESTL',
  'VKFYO','VKGYO','VKING','VRGYO','YAPRK','YATAS','YAYLA','YBTAS','YEOTK','YESIL',
  'YGGYO','YGYO','YIGIT','YKBNK','YKSLN','YONGA','YUNSA','YYAPI','YYLGD','ZEDUR',
  'ZOREN','ZRGYO'
]));

const BIST_SECTOR_GROUPS = {
  'Banka & Finans': ['AKBNK','ALBRK','AGESA','AKGRT','ANHYT','ANSGR','GARAN','HALKB','ISCTR','ISMEN','SKBNK','TSKB','VAKBN','YKBNK'],
  'Savunma & Havacılık': ['ALTNY','ASELS','BIENY','CWENE','EUPWR','FORTE','GESAN','KATMR','KCAER','KONTR','MIATK','OTKAR','PATEK','SDTTR','TMSN','YEOTK'],
  'Sanayi, Metal & Enerji': ['ARCLK','ASTOR','CIMSA','DOAS','EREGL','FROTO','GUBRF','HEKTS','KCHOL','KRDMD','PETKM','SASA','SISE','TOASO','TUPRS'],
  'Holding & Perakende': ['AGHOL','BIMAS','DOHOL','MGROS','SAHOL','SOKM','TCELL','TKFEN','TTKOM','ULKER'],
  'GYO & İnşaat': ['EKGYO','ISGYO','KLGYO','OZKGY','TRGYO','TSGYO','VKGYO'],
  'Teknoloji & Yazılım': ['ARDYZ','ARENA','ATATP','DESPC','DGATE','INDES','KRONT','LOGO','MARTI','PKART'],
  'Spor & Diğer': ['BJKAS','FENER','GSRAY','PGSUS','THYAO','TSPOR']
};

const getStockCategory = (sym) => {
  const s = (sym || '').toUpperCase().trim().replace('.IS', '');
  for (const [catName, list] of Object.entries(BIST_SECTOR_GROUPS)) {
    if (list.includes(s)) return catName;
  }
  return 'Spor & Diğer';
};

const SECTOR_BADGE_STYLES = {
  'Banka & Finans': 'from-blue-500/20 to-indigo-500/20 text-blue-600 dark:text-blue-300 border-blue-500/40',
  'Savunma & Havacılık': 'from-cyan-500/20 to-sky-500/20 text-cyan-700 dark:text-cyan-300 border-cyan-500/40',
  'Sanayi, Metal & Enerji': 'from-emerald-500/20 to-teal-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/40',
  'Holding & Perakende': 'from-amber-500/20 to-orange-500/20 text-amber-700 dark:text-amber-300 border-amber-500/40',
  'GYO & İnşaat': 'from-violet-500/20 to-purple-500/20 text-violet-700 dark:text-violet-300 border-violet-500/40',
  'Teknoloji & Yazılım': 'from-fuchsia-500/20 to-pink-500/20 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/40',
  'Spor & Diğer': 'from-slate-500/20 to-zinc-500/20 text-slate-700 dark:text-slate-300 border-slate-500/40'
};

const BistProBrandLogo = () => (
  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 p-[1.5px] shrink-0 flex items-center justify-center shadow-sm">
    <div className="w-full h-full rounded-[10px] bg-[#090d16] flex items-center justify-center">
      <span className="text-xs font-black tracking-tighter text-emerald-400 select-none">BP</span>
    </div>
  </div>
);

const StockBadge = ({ symbol, size = 'md' }) => {
  const clean = (symbol || '').toUpperCase().trim().replace('.IS', '');
  const sector = getStockCategory(clean);
  const styleClass = SECTOR_BADGE_STYLES[sector] || SECTOR_BADGE_STYLES['Spor & Diğer'];
  const sizeClass =
    size === 'sm' ? 'w-6 h-6 text-[10px] rounded-lg' : size === 'lg' ? 'w-9 h-9 text-xs rounded-xl' : 'w-7 h-7 text-[11px] rounded-lg';

  return (
    <div
      className={`${sizeClass} bg-gradient-to-br ${styleClass} border font-black tracking-tighter flex items-center justify-center shrink-0 select-none`}
      title={`${clean} • ${sector}`}
    >
      {clean.slice(0, 2)}
    </div>
  );
};

const createEmptyPortfolio = (id, name) => ({
  id,
  name,
  holdings: [],
  favorites: ['ASELS', 'THYAO', 'AKBNK', 'BIMAS', 'EREGL'],
  realizedPnL: 0,
  logs: [{ id: Date.now() + Math.random(), text: `${name} oluşturuldu.`, time: 'Şimdi' }]
});

const LiveSparkline = ({ points = [], fallbackBase = null, width = 64, height = 22 }) => {
  const valid = Array.isArray(points) ? points.filter((v) => typeof v === 'number' && !Number.isNaN(v)) : [];
  let series = valid;
  if (series.length === 1 && typeof fallbackBase === 'number' && fallbackBase > 0 && fallbackBase !== series[0]) {
    series = [fallbackBase, series[0]];
  }
  if (series.length < 2) {
    const midY = height / 2;
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="shrink-0">
        <line x1="2" y1={midY} x2={width - 2} y2={midY} stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" className="text-slate-400/60" />
      </svg>
    );
  }
  const minVal = Math.min(...series);
  const maxVal = Math.max(...series);
  const range = maxVal - minVal;
  const coords = series.map((val, idx) => {
    const x = 2 + (idx / (series.length - 1)) * (width - 4);
    const norm = range === 0 ? 0.5 : (val - minVal) / range;
    const y = 3 + (1 - norm) * (height - 6);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const isUp = series[series.length - 1] >= series[0];
  const strokeColor = isUp ? '#10b981' : '#f43f5e';
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="shrink-0">
      <polyline fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" points={coords.join(' ')} />
    </svg>
  );
};

const NEAR_THRESHOLD_PCT = 1.5;
const LIVE_INTERVAL_MS = 10000;

export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('bist_theme') !== 'light');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [dismissedAlertKeys, setDismissedAlertKeys] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bist_dismissed_alerts_v1') || '[]'); } catch { return []; }
  });
  const notificationRef = useRef(null);
  const importInputRef = useRef(null);
  const prevPricesRef = useRef({});

  const [portfolios, setPortfolios] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('bist_unlimited_portfolios_v1') || 'null');
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {}
    return [createEmptyPortfolio('p_1', '1. Portföy'), createEmptyPortfolio('p_2', '2. Portföy')];
  });
  const [activePortfolioId, setActivePortfolioId] = useState(() => localStorage.getItem('bist_active_portfolio_id') || 'p_1');
  const [editingPortfolioId, setEditingPortfolioId] = useState(null);
  const [portfolioNameDraft, setPortfolioNameDraft] = useState('');

  const [liveQuotes, setLiveQuotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bist_live_quotes_v8') || '{}'); } catch { return {}; }
  });
  const [priceHistory, setPriceHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('bist_price_history_v1') || '{}'); } catch { return {}; }
  });
  const [priceTicks, setPriceTicks] = useState({});
  const [liveTickStream, setLiveTickStream] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [inspectedStock, setInspectedStock] = useState(null);
  const [isFetching, setIsFetching] = useState(false);
  const [connectionState, setConnectionState] = useState('idle');
  const [lastSyncTime, setLastSyncTime] = useState('Henüz çekilmedi');

  const activePortfolio = portfolios.find((p) => p.id === activePortfolioId) || portfolios[0];
  const holdings = activePortfolio?.holdings || [];
  const favorites = activePortfolio?.favorites || [];
  const realizedPnL = activePortfolio?.realizedPnL || 0;
  const logs = activePortfolio?.logs || [];

  useEffect(() => {
    document.title = 'BISTPRO • Borsa Portföy & Takip';
    document.querySelectorAll("link[rel*='icon']").forEach((el) => el.remove());
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    link.href = BISTPRO_FAVICON_DATA_URL;
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', darkMode);
    localStorage.setItem('bist_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('bist_unlimited_portfolios_v1', JSON.stringify(portfolios));
    localStorage.setItem('bist_active_portfolio_id', activePortfolioId);
    localStorage.setItem('bist_dismissed_alerts_v1', JSON.stringify(dismissedAlertKeys));
    localStorage.setItem('bist_live_quotes_v8', JSON.stringify(liveQuotes));
    localStorage.setItem('bist_price_history_v1', JSON.stringify(priceHistory));
  }, [portfolios, activePortfolioId, dismissedAlertKeys, liveQuotes, priceHistory]);

  const registerPriceUpdate = useCallback((sym, nextPrice, prevCloseVal) => {
    const clean = sym.toUpperCase().trim().replace('.IS', '');
    const prevPrice = prevPricesRef.current[clean];
    const dir =
      typeof prevPrice === 'number' && prevPrice > 0 && nextPrice !== prevPrice
        ? nextPrice > prevPrice ? 'up' : 'down'
        : typeof prevCloseVal === 'number' && prevCloseVal > 0 && nextPrice !== prevCloseVal
          ? nextPrice > prevCloseVal ? 'up' : 'down'
          : null;
    prevPricesRef.current[clean] = nextPrice;
    if (typeof nextPrice === 'number' && nextPrice > 0) {
      setPriceHistory((prev) => {
        const existing = Array.isArray(prev[clean]) ? prev[clean] : [];
        if (existing[existing.length - 1] === nextPrice) return prev;
        return { ...prev, [clean]: [...existing, nextPrice].slice(-24) };
      });
    }
    if (dir && liveTickStream) {
      setPriceTicks((prev) => ({ ...prev, [clean]: { dir, at: Date.now() } }));
    }
  }, [liveTickStream]);

  const fetchSingleQuote = async (ticker) => {
    const clean = ticker.toUpperCase().trim().replace('.IS', '');
    const nowStr = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const targetUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${clean}.IS?interval=1d&range=1d&_=${Date.now()}`;
    const proxies = [
      `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
      `https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`
    ];
    for (const proxy of proxies) {
      try {
        const res = await fetch(proxy, { cache: 'no-store' });
        if (!res.ok) continue;
        const meta = (await res.json())?.chart?.result?.[0]?.meta;
        if (meta && typeof meta.regularMarketPrice === 'number' && meta.regularMarketPrice > 0) {
          const price = Number(meta.regularMarketPrice.toFixed(2));
          const prevClose = typeof meta.chartPreviousClose === 'number' && meta.chartPreviousClose > 0 ? meta.chartPreviousClose : price;
          return { price, prevClose, change: Number((((price - prevClose) / prevClose) * 100).toFixed(2)), updatedAt: nowStr, status: 'live' };
        }
      } catch {}
    }
    throw new Error('Veri alınamadı');
  };

  const syncLivePrices = useCallback(async (extraSymbols = []) => {
    if (isFetching) return;
    setIsFetching(true);
    const targets = Array.from(new Set([
      ...portfolios.flatMap((p) => [...p.holdings.map((h) => h.symbol), ...p.favorites]),
      ...extraSymbols
    ].map((s) => s.toUpperCase().trim().replace('.IS', '')).filter(Boolean)));
    if (!targets.length) { setIsFetching(false); return; }
    const nextQuotes = { ...liveQuotes };
    await Promise.all(targets.map(async (sym) => {
      try {
        const q = await fetchSingleQuote(sym);
        registerPriceUpdate(sym, q.price, q.prevClose);
        nextQuotes[sym] = q;
      } catch {
        nextQuotes[sym] = { ...(nextQuotes[sym] || { price: null, change: null }), status: 'error' };
      }
    }));
    setLiveQuotes(nextQuotes);
    setLastSyncTime(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    setConnectionState(targets.some((s) => typeof nextQuotes[s]?.price === 'number') ? 'live' : 'error');
    setIsFetching(false);
  }, [portfolios, liveQuotes, isFetching, registerPriceUpdate]);

  useEffect(() => {
    syncLivePrices();
    if (!autoRefresh) return;
    const id = setInterval(() => syncLivePrices(), LIVE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [autoRefresh, syncLivePrices]);

  const { totalCost, totalCurrentValue, totalPnL, totalPnLPercent } = useMemo(() => {
    let cost = 0;
    let val = 0;
    holdings.forEach((h) => {
      const qPrice = liveQuotes[h.symbol]?.price;
      const current = typeof qPrice === 'number' && qPrice > 0 ? qPrice : h.buyPrice;
      cost += h.quantity * h.buyPrice;
      val += h.quantity * current;
    });
    const pnl = val - cost;
    return { totalCost: cost, totalCurrentValue: val, totalPnL: pnl, totalPnLPercent: cost > 0 ? ((pnl / cost) * 100).toFixed(2) : '0.00' };
  }, [holdings, liveQuotes]);

  const unreadNotifications = useMemo(() => {
    const list = [];
    holdings.forEach((h) => {
      const p = liveQuotes[h.symbol]?.price;
      if (typeof p !== 'number' || p <= 0) return;
      if (h.targetPrice && p >= h.targetPrice) {
        const key = `hitT_${h.symbol}_${h.targetPrice}`;
        if (!dismissedAlertKeys.includes(key)) list.push({ key, symbol: h.symbol, type: 'hitTarget', badge: 'Hedef', message: `₺${p.toFixed(2)} hedefi (₺${h.targetPrice}) aştı.` });
      }
      if (h.stopLoss && p <= h.stopLoss) {
        const key = `hitS_${h.symbol}_${h.stopLoss}`;
        if (!dismissedAlertKeys.includes(key)) list.push({ key, symbol: h.symbol, type: 'hitStop', badge: 'Stop', message: `₺${p.toFixed(2)} stop (₺${h.stopLoss}) altında.` });
      }
    });
    return list;
  }, [holdings, liveQuotes, dismissedAlertKeys]);

  const unreadCount = unreadNotifications.length;

  const portfolioAnalytics = useMemo(() => {
    if (!holdings.length) return null;
    const bySector = {};
    const bars = holdings.map((h) => {
      const cur = typeof liveQuotes[h.symbol]?.price === 'number' ? liveQuotes[h.symbol].price : h.buyPrice;
      const val = h.quantity * cur;
      const pnl = val - h.quantity * h.buyPrice;
      const pct = h.buyPrice > 0 ? ((cur - h.buyPrice) / h.buyPrice) * 100 : 0;
      const sec = getStockCategory(h.symbol);
      bySector[sec] = (bySector[sec] || 0) + val;
      return { symbol: h.symbol, pnl, pct };
    });
    const total = Object.values(bySector).reduce((a, b) => a + b, 0) || 1;
    const sectorBreakdown = Object.entries(bySector).map(([sector, value]) => ({ sector, value, weight: (value / total) * 100 }));
    const sorted = [...bars].sort((a, b) => b.pct - a.pct);
    return { sectorBreakdown, performanceBars: sorted.slice(0, 6), bestStock: sorted[0], worstStock: sorted[sorted.length - 1] };
  }, [holdings, liveQuotes]);

  const toggleFavorite = (sym) => {
    setPortfolios((prev) => prev.map((p) => p.id !== activePortfolio.id ? p : {
      ...p,
      favorites: p.favorites.includes(sym) ? p.favorites.filter((x) => x !== sym) : [...p.favorites, sym]
    }));
  };

  const handleExportCsv = () => {
    const rows = ['Sembol,Lot,Maliyet', ...holdings.map((h) => `${h.symbol},${h.quantity},${h.buyPrice}`)];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${activePortfolio.name}.csv`;
    a.click();
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(portfolios, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'bistpro-yedek.json';
    a.click();
  };

  const handleImportJson = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (Array.isArray(parsed) && parsed.length) setPortfolios(parsed);
    } catch {}
    e.target.value = '';
  };

  const inspectedQuote = inspectedStock ? liveQuotes[inspectedStock] : null;
  const inspectedIsFav = inspectedStock ? favorites.includes(inspectedStock) : false;
  const inspectedTick = inspectedStock ? priceTicks[inspectedStock]?.dir : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#090d16] dark:text-slate-100 flex flex-col">
      <nav className="border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0d1320]/95 sticky top-0 z-30">
        <div className="px-6 min-h-16 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BistProBrandLogo />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-lg">BIST<span className="text-emerald-500">PRO</span></span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border border-emerald-500/30 text-emerald-500">
                  {connectionState === 'live' ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                  {connectionState === 'live' ? 'Veri Bağlı' : connectionState === 'error' ? 'Bağlantı Yok' : 'BIST Hazır'}
                </span>
                <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  <ShieldAlert className="w-3 h-3" /> Bilgilendirme Amaçlıdır
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Son Güncelleme: {lastSyncTime}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button type="button" onClick={() => setLiveTickStream(!liveTickStream)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-cyan-500/40 bg-cyan-500/15 text-cyan-400 cursor-pointer">
              <Activity className="w-3.5 h-3.5" /> {liveTickStream ? 'Anlık Akış: Açık' : 'Kapalı'}
            </button>
            <button type="button" onClick={() => setAutoRefresh(!autoRefresh)} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-emerald-500/40 bg-emerald-500/15 text-emerald-400 cursor-pointer">
              <Timer className="w-3.5 h-3.5" /> {autoRefresh ? 'Oto: 10sn' : 'Oto Kapalı'}
            </button>
            <button type="button" onClick={() => syncLivePrices()} disabled={isFetching} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-slate-950 cursor-pointer">
              <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
              {isFetching ? 'Çekiliyor...' : 'Portföy & Favorileri Çek'}
            </button>

            <div className="relative" ref={notificationRef}>
              <button type="button" onClick={() => setNotificationsOpen((v) => !v)} className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-extrabold flex items-center justify-center">{unreadCount}</span>}
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#0d1626] border border-slate-800 shadow-2xl z-40 p-3 text-xs space-y-2">
                  <div className="flex items-center justify-between font-bold">
                    <span>Bildirimler ({unreadCount})</span>
                    {unreadCount > 0 && <button type="button" onClick={() => setDismissedAlertKeys((p) => [...p, ...unreadNotifications.map((n) => n.key)])} className="text-cyan-400 cursor-pointer">Okundu Yap</button>}
                  </div>
                  {unreadNotifications.length === 0 ? <div className="text-slate-400 py-4 text-center">Yeni bildirim yok.</div> : unreadNotifications.map((n) => (
                    <div key={n.key} className="p-2 rounded-xl bg-slate-900 flex items-center justify-between gap-2">
                      <div><span className="font-bold">{n.symbol}</span>: {n.message}</div>
                      <button type="button" onClick={() => setDismissedAlertKeys((p) => [...p, n.key])}><X className="w-3.5 h-3.5" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button type="button" onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="px-6 py-2 bg-slate-950/80 border-t border-slate-800/70 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-2">
            {portfolios.map((port) => {
              const isSelected = port.id === activePortfolio.id;
              const isEditing = editingPortfolioId === port.id;
              return (
                <div key={port.id} className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${isSelected ? 'bg-emerald-500 text-slate-950 border-emerald-500' : 'bg-slate-900 text-slate-300 border-slate-800'}`}>
                  {isEditing ? (
                    <>
                      <input value={portfolioNameDraft} onChange={(e) => setPortfolioNameDraft(e.target.value)} className="bg-white text-slate-900 rounded px-1.5 py-0.5 text-xs w-28" autoFocus />
                      <button type="button" onClick={() => { if (portfolioNameDraft.trim()) setPortfolios((prev) => prev.map((p) => p.id === port.id ? { ...p, name: portfolioNameDraft.trim() } : p)); setEditingPortfolioId(null); }}><Check className="w-3.5 h-3.5" /></button>
                    </>
                  ) : (
                    <>
                      <button type="button" onClick={() => setActivePortfolioId(port.id)} className="cursor-pointer">{port.name} ({port.holdings.length})</button>
                      {isSelected && <button type="button" onClick={() => { setEditingPortfolioId(port.id); setPortfolioNameDraft(port.name); }} className="cursor-pointer"><Edit3 className="w-3 h-3" /></button>}
                      {portfolios.length > 1 && <button type="button" onClick={() => setPortfolios((prev) => prev.filter((p) => p.id !== port.id))} className="cursor-pointer"><X className="w-3 h-3" /></button>}
                    </>
                  )}
                </div>
              );
            })}
            <button type="button" onClick={() => { const id = `p_${Date.now()}`; setPortfolios((p) => [...p, createEmptyPortfolio(id, `${p.length + 1}. Portföy`)]); setActivePortfolioId(id); }} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 cursor-pointer">
              <FolderPlus className="w-3.5 h-3.5" /> Yeni Portföy Ekle
            </button>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button type="button" onClick={handleExportCsv} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-slate-900 border border-slate-800 cursor-pointer"><Download className="w-3 h-3 text-emerald-500" /> CSV</button>
            <button type="button" onClick={handleExportJson} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-slate-900 border border-slate-800 cursor-pointer"><Download className="w-3 h-3 text-cyan-500" /> JSON</button>
            <button type="button" onClick={() => importInputRef.current?.click()} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-slate-900 border border-slate-800 cursor-pointer"><Upload className="w-3 h-3 text-amber-500" /> Yükle</button>
            <input ref={importInputRef} type="file" accept=".json,application/json" onChange={handleImportJson} className="hidden" />
          </div>
        </div>
      </nav>

      {inspectedStock && (
        <div className="px-6 pt-3">
          <div className="border-2 border-cyan-500/60 bg-[#0d1626] rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <StockBadge symbol={inspectedStock} size="lg" />
              <span className="font-extrabold">{inspectedStock}</span>
              {typeof inspectedQuote?.price === 'number' && (
                <span className={`font-extrabold ${inspectedTick === 'up' ? 'text-emerald-400' : inspectedTick === 'down' ? 'text-rose-400' : 'text-cyan-400'}`}>
                  ₺{inspectedQuote.price.toFixed(2)}
                </span>
              )}
              <LiveSparkline points={priceHistory[inspectedStock]} fallbackBase={inspectedQuote?.prevClose} />
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => toggleFavorite(inspectedStock)} className="px-3 py-1.5 rounded-xl text-xs font-bold border border-amber-400/60 text-amber-300 cursor-pointer">{inspectedIsFav ? 'Favoride' : 'Fav Ekle'}</button>
              <button type="button" onClick={() => setInspectedStock(null)} className="p-1.5 cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      )}

      <main className="px-6 pt-6 space-y-6 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400"><span>Güncel Değer</span><Wallet className="w-4 h-4 text-cyan-500" /></div>
            <div className="text-2xl font-extrabold mt-2">₺{totalCurrentValue.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</div>
            <div className="text-xs text-slate-400 mt-1">Maliyet: ₺{totalCost.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400"><span>Açık K / Z</span>{totalPnL >= 0 ? <TrendingUp className="w-4 h-4 text-emerald-500" /> : <TrendingDown className="w-4 h-4 text-rose-500" />}</div>
            <div className={`text-2xl font-extrabold mt-2 ${totalPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{totalPnL >= 0 ? '+' : ''}₺{totalPnL.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</div>
            <div className="text-xs text-slate-400 mt-1">Gerçekleşen: ₺{realizedPnL.toFixed(2)}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400"><span>Getiri Oranı</span>{totalPnL >= 0 ? <ArrowUpRight className="w-4 h-4 text-emerald-500" /> : <ArrowDownRight className="w-4 h-4 text-rose-500" />}</div>
            <div className={`text-2xl font-extrabold mt-2 ${totalPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>%{totalPnLPercent}</div>
            <div className="text-xs text-slate-400 mt-1">{holdings.length} aktif pozisyon</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400"><span>Hedef / Stop</span><AlertTriangle className="w-4 h-4 text-amber-400" /></div>
            <div className="text-2xl font-extrabold mt-2 text-amber-400">{unreadCount} Aktif</div>
            <div className="text-xs text-slate-400 mt-1">Yaklaşan eşik: %{NEAR_THRESHOLD_PCT}</div>
          </div>
        </div>

        {portfolioAnalytics && (
          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-extrabold uppercase flex items-center gap-2"><PieChart className="w-4 h-4 text-emerald-500" /> {activePortfolio.name} — Sektör Dağılımı</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="space-y-2">
                {portfolioAnalytics.sectorBreakdown.map((sec) => (
                  <div key={sec.sector} className="space-y-1 text-xs font-bold">
                    <div className="flex justify-between"><span>{sec.sector}</span><span className="text-emerald-400">%{sec.weight.toFixed(1)}</span></div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden"><div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, sec.weight)}%` }} /></div>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                {portfolioAnalytics.performanceBars.map((bar) => (
                  <div key={bar.symbol} className="flex items-center justify-between text-xs font-bold bg-slate-950/60 px-3 py-2 rounded-xl">
                    <span className="flex items-center gap-2"><StockBadge symbol={bar.symbol} size="sm" />{bar.symbol}</span>
                    <span className={bar.pct >= 0 ? 'text-emerald-400' : 'text-rose-400'}>{bar.pct >= 0 ? '+' : ''}%{bar.pct.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-slate-900 border border-amber-500/30 rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-extrabold uppercase flex items-center gap-2 text-amber-400"><Star className="w-4 h-4 fill-amber-400" /> Favori Hisseler ({favorites.length})</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
            {favorites.map((sym) => {
              const q = liveQuotes[sym];
              const dir = priceTicks[sym]?.dir;
              return (
                <div key={sym} onClick={() => setInspectedStock(sym)} className={`rounded-xl p-2.5 border cursor-pointer flex flex-col gap-1.5 ${dir === 'up' ? 'border-emerald-500 bg-emerald-500/10' : dir === 'down' ? 'border-rose-500 bg-rose-500/10' : 'border-slate-800 bg-slate-950/60'}`}>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-extrabold text-xs"><StockBadge symbol={sym} size="sm" />{sym}</span>
                    <button type="button" onClick={(e) => { e.stopPropagation(); toggleFavorite(sym); }} className="text-amber-400 cursor-pointer"><Star className="w-3.5 h-3.5 fill-amber-400" /></button>
                  </div>
                  <LiveSparkline points={priceHistory[sym]} fallbackBase={q?.prevClose} />
                  <div className="text-xs font-bold">{typeof q?.price === 'number' ? `₺${q.price.toFixed(2)}` : 'Bekleniyor'}</div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="px-6 py-4 text-[11px] text-slate-400 border-t border-slate-800/70 mt-8 flex justify-between">
        <span>BISTPRO • {ALL_BIST_STOCKS.length} BIST sembolü</span>
        <span>Yatırım tavsiyesi değildir</span>
      </footer>
    </div>
  );
}
