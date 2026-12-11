import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  TrendingUp, TrendingDown, Plus, Trash2, Wallet, Activity,
  ArrowUpRight, ArrowDownRight, Sun, Moon, RefreshCw,
  Wifi, WifiOff, History, AlertTriangle, CheckCircle2, Star,
  FolderPlus, Search, Edit3, Check, X, Clock,
  Layers, PieChart, Download, Upload, MinusCircle, Timer, BellRing, Calendar, StickyNote, Bell, ShieldAlert
} from 'lucide-react';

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

const BIST_30_STOCKS = [
  'AKBNK','ALARK','ARCLK','ASELS','ASTOR','BIMAS','BRSAN','CIMSA','DOAS','EKGYO',
  'ENKAI','EREGL','FROTO','GARAN','GUBRF','HEKTS','ISCTR','KCHOL','KONTR','KOZAL',
  'KRDMD','MGROS','PETKM','PGSUS','SAHOL','SASA','SISE','TCELL','THYAO','TOASO'
].slice(0, 30);

const BIST_100_EXTRA_70 = [
  'TTKOM','TUPRS','ULKER','YKBNK','AEFES','AGHOL','AHGAZ','AKCNS','AKFGY','AKFYE',
  'AKSA','AKSEN','ALFAS','ALTNY','ANHYT','ANSGR','ARDYZ','BERA','BFREN','BIENY',
  'BOBET','BRYAT','BTCIM','CANTE','CCOLA','CLEBI','CVKMD','CWENE','DOHOL','ECILC',
  'ECZYT','EGEEN','ENERY','ENJSA','EUPWR','EUREN','FENER','GESAN','GOLTS','GSRAY',
  'HALKB','ISGYO','ISMEN','IZENR','KARSN','KAYSE','KBORU','KCAER','KLSER','KOZAA',
  'KTLEV','LMKDC','MAVI','MIATK','MPARK','OBAMS','ODAS','OTKAR','OYAKC','PAPIL',
  'PASEU','PEKGY','QUAGR','REEDR','RGYAS','SDTTR','SKBNK','SMRTG','SOKM','TABGD'
].filter((s) => !BIST_30_STOCKS.includes(s)).slice(0, 70);

const BIST_100_STOCKS = Array.from(new Set([...BIST_30_STOCKS, ...BIST_100_EXTRA_70])).slice(0, 100);

const BIST_SECTOR_GROUPS = {
  'Banka & Finans': [
    'AKBNK','ALBRK','AGESA','AKGRT','ANHYT','ANSGR','CRDFA','GARAN','GARFA',
    'GEDIK','HALKB','ICBCT','INFO','INVEO','ISATR','ISBIR','ISBTR','ISCTR',
    'ISFIN','ISGSY','ISKUR','ISMEN','ISYAT','KLNMA','LIDFA','OSMEN','OYYAT',
    'QNBFB','RAYSG','SEKFK','SKBNK','TSKB','TURSG','ULUFA','UNLU','VAKBN',
    'VAKFN','YKBNK'
  ],
  'Savunma & Havacılık': [
    'ALTNY','ASELS','BIENY','CWENE','EUPWR','FORTE','GESAN','KATMR','KCAER',
    'KONTR','MIATK','OBASE','ODINE','OTKAR','PATEK','SDTTR','TMSN','YEOTK'
  ],
  'Sanayi, Metal & Enerji': [
    'ACSEL','ADEL','AKCNS','AKENR','AKFYE','AKSA','AKSEN','ALARK','ALCAR',
    'ALFAS','ALKIM','ALMAD','ANELE','ARCLK','ARSAN','ARZUM','ASTOR','ASUZU',
    'AYDEM','AYEN','AYGAZ','BAGFS','BAKAB','BASCM','BASGZ','BERA','BFREN',
    'BMSCH','BMSTL','BOBET','BORLS','BOSSA','BRISA','BRKSN','BRLSM','BRSAN',
    'BRYAT','BSOKE','BTCIM','BUCIM','BURCE','BURVA','BVSAN','CANTE','CATES',
    'CELHA','CEMAS','CEMTS','CIMSA','CMBTN','CMENT','CONSE','CVKMD','DITAS',
    'DMSAS','DOAS','DOKTA','DURDO','DYOBY','EFORC','EGEEN','EGEPO','EGGUB',
    'EGPRO','EGSER','EKIZ','ELITE','EMKEL','ENERY','ENJSA','ENKAI','EPLAS',
    'ERBOS','ERCB','EREGL','ERSU','ESEN','EUKYO','EUREN','FMIZP','FROTO',
    'GENIL','GENTS','GEREL','GLBMD','GOKNR','GOLTS','GOODY','GUBRF','GWIND',
    'GZNMI','HATSN','HEKTS','HUNER','ISDMR','IZENR','IZFAS','IZMDC','JANTS',
    'KAPLM','KARSN','KARTN','KARYE','KAYSE','KBORU','KENT','KERVN','KLKIM',
    'KLSER','KMPUR','KNFRT','KOCMT','KONKA','KONTR','KONYA','KOPOL','KORDS',
    'KOZAA','KOZAL','KRDMA','KRDMB','KRDMD','KRPLS','KRSTL','KRTEK','KUTPO',
    'LILAK','LMKDC','LUKSK','MAGEN','MAKIM','MAKTK','MARBL','MEGMT','MEKAG',
    'MERKO','MNDRS','MNDTR','MRSHL','NATEN','NUHCM','ODAS','ORGE','ORMA',
    'OYAKC','PAMEL','PARSN','PASEU','PENGD','PETKM','POLHO','POLTK','PRKAB',
    'PRKME','PRZMA','QUAGR','RALYH','RNPOL','RODRG','ROYAL','RTALB','RUBNS',
    'SAFKR','SANEL','SANFM','SANKO','SARKY','SASA','SAYAS','SDTTR','SEGYO',
    'SEKUR','SELGD','SELVA','SEYKM','SILVR','SISE','SMART','SMRTG','SNICA',
    'SODSN','SONME','SUMAS','SUNTK','SURGY','SUWEN','TARKM','TATEN','TBORG',
    'TEKTU','TETMT','TEZOL','TKFEN','TLMAN','TMPOL','TOASO','TRCAS','TRILC',
    'TUCLK','TUPRS','TUREX','TURGG','ULUSE','USAK','UZERB','VERUS','VESBE',
    'VESTL','YATAS','YBTAS','YIGIT','YKSLN','YONGA','YUNSA','ZEDUR','ZOREN'
  ],
  'Holding & Perakende': [
    'AGHOL','AKMGY','AKYHO','ALGYO','ALKA','ATSYH','AVHOL','BEYAZ','BIGCH',
    'BIMAS','BIZIM','BRKVY','BRMEN','COSMO','CRFSA','CUSAN','DAGHL','DAGI',
    'DERHL','DERIM','DESA','DOBUR','DOHOL','EBEBK','ECILC','ECZYT','EDIP',
    'EMNIS','ENTRA','ETYAT','EUHOL','EUYO','FADE','FLAP','FONET','FORMT',
    'FZLGY','GLCVY','GLRYH','GOZDE','GRNYO','GRSEL','GRTRK','GSDDE','GSDHO',
    'HDFGS','HEDEF','HKTM','HURGZ','ICUGS','IEYHO','IHAAS','IHEVA','IHGZT',
    'IHLAS','IHLGM','IHYAY','IMASM','INTEM','INVES','IPEKE','ISGSY','ISKPL',
    'ISSEN','IZINV','KCHOL','KERVT','KFEIN','KIMMR','KLGYO','KLMSN','KLRHO',
    'KLSYN','KOTON','KRVGD','KSTUR','KTLEV','KTSKR','KUVVA','KUYAS','LIDER',
    'LINK','LKMNH','LRSHO','MAALT','MACKO','MANAS','MARKA','MAVI','MEDTR',
    'MEGAP','MEPET','MERCN','MERIT','METRO','METUR','MGROS','MHRGY','MOBTL',
    'MOGAN','MPARK','MTRKS','MTRYO','MZHLD','NETAS','NIBAS','NTGAZ','NTHOL',
    'NUGYO','OBAMS','OFSYM','ONCSM','ONRYT','ORCAY','OSTIM','OTTO','OYAYO',
    'OYYAT','PAPIL','PCILT','PEKGY','PENTA','PETUN','PINSU','PKART','PKENT',
    'PLTUR','PNLSN','PNSUT','POLHO','POLTK','PRDGS','PSDTC','QNBFL','REEDR',
    'RGYAS','RYSAS','SAHOL','SAMAT','SELEC','SKYLP','SKYMD','SNKRN','SNPAM',
    'SOKE','SOKM','SRVGY','TABGD','TATGD','TAVHL','TCELL','TERA','TGSAS',
    'TKNSA','TNZTP','TUKAS','UFUK','ULAS','ULKER','ULUUN','UMPAS','VAKKO',
    'VANGD','VERTU','VKING','YAPRK','YAYLA','YESIL','YYAPI','YYLGD','ZRGYO'
  ],
  'GYO & İnşaat': [
    'ADESE','ADGYO','AFYON','AKSGY','AKFGY','ASGYO','ATAGY','ATAKP','AVGYO',
    'AVPGY','BEGYO','DAPGM','DGGYO','DGNMO','DZGYO','EKGYO','EYGYO','HLGYO',
    'IDGYO','ISGYO','KGYO','KZBGY','KZGYO','MRGYO','MSGYO','MTRYO','OZGYO',
    'OZKGY','OZRDN','OZSUB','OZYSR','PAGYO','PAMEL','PAPIL','PARSN',
    'PASEU','PATEK','PCILT','PEGYO','PEKGY','PENGD','PENTA','PETKM','PETUN',
    'PGSUS','PINSU','PKART','PKENT','PLTUR','PNLSN','PNSUT','POLHO','POLTK',
    'PRDGS','PRKAB','PRKME','PRZMA','PSDTC','PSGYO','QNBFB','QNBFL','QUAGR',
    'RALYH','RAYSG','REEDR','RGYAS','RNPOL','RODRG','ROYAL','RTALB','RUBNS',
    'RYGYO','RYSAS','SAFKR','SAHOL','SAMAT','SANEL','SANFM','SANKO','SARKY',
    'SASA','SAYAS','SDTTR','SEGYO','SEKFK','SEKUR','SELEC','SELGD','SELVA',
    'SEYKM','SILVR','SISE','SKBNK','SKTAS','SKYLP','SKYMD','SMART','SMRTG',
    'SNGYO','SNICA','SNKRN','SNPAM','SODSN','SOKE','SOKM','SONME','SRVGY',
    'SUMAS','SUNTK','SURGY','SUWEN','TABGD','TARKM','TATEN','TATGD','TAVHL',
    'TBORG','TCELL','TDGYO','TEKTU','TERA','TETMT','TEZOL','TGSAS','THYAO',
    'TKFEN','TKNSA','TLMAN','TMPOL','TMSN','TNZTP','TOASO','TRCAS','TRGYO',
    'TRILC','TSGYO','TSKB','TSPOR','TTKOM','TTRAK','TUCLK','TUKAS','TUPRS',
    'TUREX','TURGG','TURSG','UFUK','ULAS','ULKER','ULUFA','ULUSE','ULUUN',
    'UMPAS','UNLU','USAK','UZERB','VAKBN','VAKFN','VAKKO','VANGD','VBTYZ',
    'VERTU','VERUS','VESBE','VESTL','VKFYO','VKGYO','VKING','VRGYO','YAPRK',
    'YATAS','YAYLA','YBTAS','YEOTK','YESIL','YGGYO','YGYO','YIGIT','YKBNK',
    'YKSLN','YONGA','YUNSA','YYAPI','YYLGD','ZEDUR','ZOREN','ZRGYO'
  ],
  'Teknoloji & Yazılım': [
    'ALCTL','ARDYZ','ARENA','ARTMS','ATATP','AZTEK','BINHO','DESPC','DGATE',
    'EDATA','HTTBT','HUBVC','INDES','INGRM','KRONT','LOGO','MARTI','PKART'
  ],
  'Spor & Diğer': [
    'AEFES','AGROT','ATEKS','ATLAS','AVOD','AVTUR','AYCES','AYES','BALAT',
    'BANVT','BARMA','BJKAS','BLCYT','BYDNR','CCOLA','CLEBI','DARDL','DENGE',
    'DIRIT','DMRGD','DNISI','DOCO','DOFER','DOGUB','EKSUN','FENER','GLYHO',
    'GMTAS','GSRAY','HATEK','HOROZ','HRKET','KAP','KUTPO','PGSUS','THYAO',
    'TRCAS','TSPOR','TTKOM','TTRAK','TURGG'
  ]
};

const getStockCategory = (sym) => {
  const s = sym.toUpperCase().trim();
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

const BISTPRO_FAVICON_DATA_URL = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#10b981"/>
        <stop offset="100%" stop-color="#06b6d4"/>
      </linearGradient>
      <linearGradient id="line" x1="5" y1="25" x2="27" y2="7" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#34d399"/>
        <stop offset="100%" stop-color="#22d3ee"/>
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="8" fill="url(#bg)"/>
    <rect x="2" y="2" width="28" height="28" rx="6.5" fill="#090d16"/>
    <rect x="6" y="18" width="3.6" height="7" rx="1" fill="#10b981" fill-opacity="0.6"/>
    <rect x="12.2" y="14" width="3.6" height="11" rx="1" fill="#14b8a6" fill-opacity="0.8"/>
    <rect x="18.4" y="10" width="3.6" height="15" rx="1" fill="#22d3ee"/>
    <path d="M6 19.5L13 14.5L18 16.5L26.5 8" stroke="url(#line)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M21.5 8H26.5V13" stroke="#22d3ee" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`
)}`;

const BistProBrandLogo = () => (
  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-[1.5px] shadow-lg shadow-emerald-500/20 shrink-0">
    <div className="w-full h-full rounded-[10px] bg-slate-950/90 flex items-center justify-center relative overflow-hidden">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bistproGrad" x1="3" y1="19" x2="21" y2="5" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <rect x="3" y="13" width="3" height="6" rx="1" fill="#10b981" fillOpacity="0.55" />
        <rect x="8.5" y="10" width="3" height="9" rx="1" fill="#14b8a6" fillOpacity="0.75" />
        <rect x="14" y="7" width="3" height="12" rx="1" fill="#22d3ee" fillOpacity="0.9" />
        <path
          d="M3.5 14.5L9 10.5L13.5 12L20.5 5.5"
          stroke="url(#bistproGrad)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.5 5.5H20.5V9.5"
          stroke="#22d3ee"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  </div>
);

const StockBadge = ({ symbol, size = 'md' }) => {
  const clean = (symbol || '').toUpperCase().trim().replace('.IS', '');
  const sector = getStockCategory(clean);
  const styleClass = SECTOR_BADGE_STYLES[sector] || SECTOR_BADGE_STYLES['Spor & Diğer'];
  const initials = clean.slice(0, 2);

  const sizeClass =
    size === 'xs'
      ? 'w-5 h-5 text-[9px] rounded-md'
      : size === 'sm'
        ? 'w-6 h-6 text-[10px] rounded-lg'
        : size === 'lg'
          ? 'w-9 h-9 text-xs rounded-xl'
          : 'w-7 h-7 text-[11px] rounded-lg';

  return (
    <div
      className={`${sizeClass} bg-gradient-to-br ${styleClass} border font-black tracking-tighter flex items-center justify-center shrink-0 select-none shadow-xs`}
      title={`${clean} • ${sector}`}
    >
      {initials}
    </div>
  );
};

const getTodayIso = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const formatDisplayDate = (isoOrTr) => {
  if (!isoOrTr) return '';
  if (isoOrTr.includes('-')) {
    const [y, m, d] = isoOrTr.split('-');
    if (y && m && d) return `${d}.${m}.${y}`;
  }
  return isoOrTr;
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
  const valid = Array.isArray(points) ? points.filter((v) => typeof v === 'number' && !isNaN(v)) : [];
  let series = valid;

  if (series.length === 1 && typeof fallbackBase === 'number' && fallbackBase > 0 && fallbackBase !== series[0]) {
    series = [fallbackBase, series[0]];
  }

  if (series.length < 2) {
    const midY = height / 2;
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible shrink-0">
        <line
          x1="2"
          y1={midY}
          x2={width - 2}
          y2={midY}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="2 2"
          className="text-slate-400/60"
        />
      </svg>
    );
  }

  const minVal = Math.min(...series);
  const maxVal = Math.max(...series);
  const range = maxVal - minVal;
  const padX = 2;
  const padY = 3;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const coords = series.map((val, idx) => {
    const x = padX + (idx / (series.length - 1)) * innerW;
    const norm = range === 0 ? 0.5 : (val - minVal) / range;
    const y = padY + (1 - norm) * innerH;
    return { x, y };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const lastCoord = coords[coords.length - 1];
  const isUp = series[series.length - 1] >= series[0];
  const strokeColor = isUp ? '#10b981' : '#f43f5e';

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible shrink-0">
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={polylinePoints}
      />
      <circle cx={lastCoord.x} cy={lastCoord.y} r="2.2" fill={strokeColor} />
    </svg>
  );
};

const NEAR_THRESHOLD_PCT = 1.5;
const LIVE_INTERVAL_MS = 10000;
const TICK_SIM_INTERVAL_MS = 2000;
const MAX_SPARKLINE_POINTS = 24;

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('bist_theme');
    return saved ? saved === 'dark' : true;
  });

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [dismissedAlertKeys, setDismissedAlertKeys] = useState(() => {
    const saved = localStorage.getItem('bist_dismissed_alerts_v1');
    return saved ? JSON.parse(saved) : [];
  });
  const notificationRef = useRef(null);

  const [portfolios, setPortfolios] = useState(() => {
    const saved = localStorage.getItem('bist_unlimited_portfolios_v1');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    return [
      createEmptyPortfolio('p_1', '1. Portföy'),
      createEmptyPortfolio('p_2', '2. Portföy')
    ];
  });

  const [activePortfolioId, setActivePortfolioId] = useState(() => {
    return localStorage.getItem('bist_active_portfolio_id') || 'p_1';
  });

  const [editingPortfolioId, setEditingPortfolioId] = useState(null);
  const [portfolioNameDraft, setPortfolioNameDraft] = useState('');

  const [liveQuotes, setLiveQuotes] = useState(() => {
    const saved = localStorage.getItem('bist_live_quotes_v8');
    return saved ? JSON.parse(saved) : {};
  });

  const [priceHistory, setPriceHistory] = useState(() => {
    const saved = localStorage.getItem('bist_price_history_v1');
    return saved ? JSON.parse(saved) : {};
  });

  const [priceTicks, setPriceTicks] = useState({});
  const [liveTickStream, setLiveTickStream] = useState(true);
  const prevPricesRef = useRef({});

  const [inspectedStock, setInspectedStock] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('TÜMÜ');
  const [autoRefresh, setAutoRefresh] = useState(true);

  const [catalogSearch, setCatalogSearch] = useState('');
  const [symbol, setSymbol] = useState('');
  const [quantity, setQuantity] = useState('');
  const [buyPrice, setBuyPrice] = useState('');
  const [tradeDate, setTradeDate] = useState(() => getTodayIso());
  const [targetPrice, setTargetPrice] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [targetPct, setTargetPct] = useState('');
  const [stopPct, setStopPct] = useState('');
  const [tradeNote, setTradeNote] = useState('');

  const [lotHistoryFilter, setLotHistoryFilter] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [isFetching, setIsFetching] = useState(false);
  const [scanProgress, setScanProgress] = useState('');
  const [connectionState, setConnectionState] = useState('idle');
  const [lastSyncTime, setLastSyncTime] = useState('Henüz çekilmedi');

  const importInputRef = useRef(null);
  const quantityInputRef = useRef(null);

  const activePortfolio = portfolios.find(p => p.id === activePortfolioId) || portfolios[0];
  const holdings = activePortfolio?.holdings || [];
  const favorites = activePortfolio?.favorites || [];
  const realizedPnL = activePortfolio?.realizedPnL || 0;
  const logs = activePortfolio?.logs || [];

  useEffect(() => {
    document.title = 'BISTPRO • Borsa Portföy & Takip';
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.type = 'image/svg+xml';
    link.href = BISTPRO_FAVICON_DATA_URL;
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('bist_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('bist_theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('bist_dismissed_alerts_v1', JSON.stringify(dismissedAlertKeys));
  }, [dismissedAlertKeys]);

  useEffect(() => {
    if (!notificationsOpen) return;
    const handleOutsideClick = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setNotificationsOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [notificationsOpen]);

  useEffect(() => {
    localStorage.setItem('bist_unlimited_portfolios_v1', JSON.stringify(portfolios));
  }, [portfolios]);

  useEffect(() => {
    localStorage.setItem('bist_active_portfolio_id', activePortfolioId);
  }, [activePortfolioId]);

  useEffect(() => {
    localStorage.setItem('bist_live_quotes_v8', JSON.stringify(liveQuotes));
  }, [liveQuotes]);

  useEffect(() => {
    localStorage.setItem('bist_price_history_v1', JSON.stringify(priceHistory));
  }, [priceHistory]);

  const registerPriceUpdate = useCallback((sym, nextPrice, prevCloseVal) => {
    const clean = sym.toUpperCase().trim().replace('.IS', '');
    const prevPrice = prevPricesRef.current[clean];
    let dir = null;

    if (typeof prevPrice === 'number' && prevPrice > 0 && nextPrice !== prevPrice) {
      dir = nextPrice > prevPrice ? 'up' : 'down';
    } else if (typeof prevCloseVal === 'number' && prevCloseVal > 0 && nextPrice !== prevCloseVal) {
      dir = nextPrice > prevCloseVal ? 'up' : 'down';
    }

    prevPricesRef.current[clean] = nextPrice;

    if (typeof nextPrice === 'number' && nextPrice > 0) {
      setPriceHistory((prev) => {
        const existing = Array.isArray(prev[clean]) ? prev[clean] : [];
        const baseSeed =
          existing.length === 0 && typeof prevCloseVal === 'number' && prevCloseVal > 0 && prevCloseVal !== nextPrice
            ? [prevCloseVal]
            : existing;
        if (baseSeed[baseSeed.length - 1] === nextPrice) {
          return baseSeed === existing ? prev : { ...prev, [clean]: baseSeed };
        }
        const nextSeries = [...baseSeed, nextPrice].slice(-MAX_SPARKLINE_POINTS);
        return { ...prev, [clean]: nextSeries };
      });
    }

    if (dir) {
      setPriceTicks((prev) => ({
        ...prev,
        [clean]: { dir, at: Date.now() }
      }));
      setTimeout(() => {
        setPriceTicks((prev) => {
          const current = prev[clean];
          if (!current || Date.now() - current.at < 1400) return prev;
          const copy = { ...prev };
          delete copy[clean];
          return copy;
        });
      }, 1500);
    }

    return dir;
  }, []);

  const updateActivePortfolio = useCallback((updaterFn) => {
    setPortfolios((prev) =>
      prev.map((p) => (p.id === activePortfolio.id ? updaterFn(p) : p))
    );
  }, [activePortfolio]);

  const addLog = useCallback((text) => {
    const now = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    updateActivePortfolio((p) => ({
      ...p,
      logs: [{ id: Date.now() + Math.random(), text, time: now }, ...(p.logs || [])].slice(0, 25)
    }));
  }, [updateActivePortfolio]);

  const handleCreatePortfolio = () => {
    const nextNumber = portfolios.length + 1;
    const newId = `p_${Date.now()}`;
    const newPort = createEmptyPortfolio(newId, `${nextNumber}. Portföy`);
    setPortfolios([...portfolios, newPort]);
    setActivePortfolioId(newId);
  };

  const handleDeletePortfolio = (id) => {
    if (portfolios.length <= 1) return;
    const remaining = portfolios.filter(p => p.id !== id);
    setPortfolios(remaining);
    if (activePortfolioId === id) {
      setActivePortfolioId(remaining[0].id);
    }
  };

  const handleBuyPriceChange = (val) => {
    setBuyPrice(val);
    const base = parseFloat(val);
    if (!isNaN(base) && base > 0) {
      const tPct = parseFloat(targetPct);
      if (!isNaN(tPct)) {
        setTargetPrice((base * (1 + tPct / 100)).toFixed(2));
      }
      const sPct = parseFloat(stopPct);
      if (!isNaN(sPct)) {
        const stopVal = base * (1 - Math.abs(sPct) / 100);
        setStopLoss(Math.max(0.01, stopVal).toFixed(2));
      }
    }
  };

  const handleTargetPctChange = (pctStr) => {
    setTargetPct(pctStr);
    const pct = parseFloat(pctStr);
    const base = parseFloat(buyPrice);
    if (!isNaN(pct) && !isNaN(base) && base > 0) {
      setTargetPrice((base * (1 + pct / 100)).toFixed(2));
    }
  };

  const handleTargetPriceChange = (priceStr) => {
    setTargetPrice(priceStr);
    const tVal = parseFloat(priceStr);
    const base = parseFloat(buyPrice);
    if (!isNaN(tVal) && !isNaN(base) && base > 0) {
      setTargetPct((((tVal - base) / base) * 100).toFixed(2));
    } else if (!priceStr) {
      setTargetPct('');
    }
  };

  const handleStopPctChange = (pctStr) => {
    setStopPct(pctStr);
    const pct = parseFloat(pctStr);
    const base = parseFloat(buyPrice);
    if (!isNaN(pct) && !isNaN(base) && base > 0) {
      const stopVal = base * (1 - Math.abs(pct) / 100);
      setStopLoss(Math.max(0.01, stopVal).toFixed(2));
    }
  };

  const applyQuickTargetPct = (pct) => {
    setTargetPct(String(pct));
    const base = parseFloat(buyPrice);
    if (!isNaN(base) && base > 0) {
      setTargetPrice((base * (1 + pct / 100)).toFixed(2));
    }
  };

  const applyQuickStopPct = (pct) => {
    const absPct = Math.abs(pct);
    setStopPct(String(absPct));
    const base = parseFloat(buyPrice);
    if (!isNaN(base) && base > 0) {
      setStopLoss(Math.max(0.01, base * (1 - absPct / 100)).toFixed(2));
    }
  };

  const fetchSingleQuote = async (ticker) => {
    const clean = ticker.toUpperCase().trim().replace('.IS', '');
    const nowStr = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const targetUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${clean}.IS?interval=1d&range=1d&_=${Date.now()}`;

    const proxies = [
      `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
      `https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`,
      `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`
    ];

    for (const proxy of proxies) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 3500);
        const res = await fetch(proxy, { signal: controller.signal, cache: 'no-store' });
        clearTimeout(timer);
        if (!res.ok) continue;

        const text = await res.text();
        const data = JSON.parse(text);
        const meta = data?.chart?.result?.[0]?.meta;
        if (meta && typeof meta.regularMarketPrice === 'number' && meta.regularMarketPrice > 0) {
          const price = parseFloat(meta.regularMarketPrice.toFixed(2));
          const prevClose = typeof meta.chartPreviousClose === 'number' && meta.chartPreviousClose > 0
            ? meta.chartPreviousClose
            : price;
          const change = parseFloat((((price - prevClose) / prevClose) * 100).toFixed(2));
          return {
            price,
            prevClose,
            change,
            updatedAt: nowStr,
            status: 'live'
          };
        }
      } catch {
        // Sonraki proxy'yi dene
      }
    }
    throw new Error('Veri alınamadı');
  };

  const syncLivePrices = useCallback(async (extraSymbols = []) => {
    if (isFetching) return;
    setIsFetching(true);

    const allPortfolioSymbols = portfolios.flatMap(p => [...p.holdings.map(h => h.symbol), ...p.favorites]);
    const targets = Array.from(new Set([
      ...allPortfolioSymbols,
      ...extraSymbols
    ].map(s => s.toUpperCase().trim().replace('.IS', '')).filter(Boolean)));

    if (targets.length === 0) {
      setIsFetching(false);
      return;
    }

    const nextQuotes = { ...liveQuotes };
    const nowStr = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    await Promise.all(
      targets.map(async (sym) => {
        try {
          const q = await fetchSingleQuote(sym);
          registerPriceUpdate(sym, q.price, q.prevClose);
          nextQuotes[sym] = q;
        } catch {
          nextQuotes[sym] = {
            ...(nextQuotes[sym] || { price: null, change: null }),
            status: 'error'
          };
        }
      })
    );

    setLiveQuotes(nextQuotes);
    setLastSyncTime(nowStr);

    const pricedCount = targets.filter(
      (sym) => typeof nextQuotes[sym]?.price === 'number' && nextQuotes[sym].price > 0
    ).length;

    if (pricedCount > 0) {
      setConnectionState('live');
      addLog(`BIST fiyatları güncellendi: ${pricedCount}/${targets.length} hisse aktif.`);
    } else {
      setConnectionState('error');
      addLog('Dış fiyat kaynağına erişilemedi; anlık akış veya manuel fiyat aktif.');
    }

    setIsFetching(false);
  }, [portfolios, liveQuotes, isFetching, addLog, registerPriceUpdate]);

  const syncAllCatalogPrices = useCallback(async () => {
    if (isFetching) return;
    setIsFetching(true);

    const nextQuotes = { ...liveQuotes };
    const nowStr = new Date().toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    const batchSize = 15;
    let updatedAny = false;
    const totalBatches = Math.ceil(ALL_BIST_STOCKS.length / batchSize);

    for (let i = 0; i < ALL_BIST_STOCKS.length; i += batchSize) {
      const batchIndex = Math.floor(i / batchSize) + 1;
      setScanProgress(`Taranıyor (${batchIndex}/${totalBatches})`);
      const batch = ALL_BIST_STOCKS.slice(i, i + batchSize);

      await Promise.all(
        batch.map(async (sym) => {
          try {
            const q = await fetchSingleQuote(sym);
            registerPriceUpdate(sym, q.price, q.prevClose);
            nextQuotes[sym] = q;
            updatedAny = true;
          } catch {
            // Hata alan sembol atlanır
          }
        })
      );

      setLiveQuotes({ ...nextQuotes });
      await new Promise((resolve) => setTimeout(resolve, 250));
    }

    const filledCount = ALL_BIST_STOCKS.filter(
      (sym) => typeof nextQuotes[sym]?.price === 'number' && nextQuotes[sym].price > 0
    ).length;

    setLastSyncTime(nowStr);
    setScanProgress('');
    if (updatedAny) {
      setConnectionState('live');
      addLog(`Katalog taraması tamamlandı: ${filledCount}/${ALL_BIST_STOCKS.length} hissede fiyat var.`);
    } else {
      setConnectionState('error');
      addLog('Katalog taramasında veri alınamadı.');
    }
    setIsFetching(false);
  }, [isFetching, liveQuotes, addLog, registerPriceUpdate]);

  useEffect(() => {
    syncLivePrices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      syncLivePrices();
    }, LIVE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [autoRefresh, syncLivePrices]);

  const categories = ['TÜMÜ', 'BIST 30', 'BIST 100', ...Object.keys(BIST_SECTOR_GROUPS)];

  const getFilteredCatalogSymbols = () => {
    if (selectedCategory === 'BIST 30') return BIST_30_STOCKS;
    if (selectedCategory === 'BIST 100') return BIST_100_STOCKS;
    if (selectedCategory !== 'TÜMÜ') {
      return ALL_BIST_STOCKS.filter(s => getStockCategory(s) === selectedCategory);
    }
    return ALL_BIST_STOCKS;
  };

  const cleanSearch = catalogSearch.trim().toUpperCase().replace('.IS', '');
  const categoryStocks = getFilteredCatalogSymbols();

  let filteredBistStocks = categoryStocks.filter(s => {
    if (!cleanSearch) return true;
    return s.includes(cleanSearch);
  });
  if (cleanSearch && !ALL_BIST_STOCKS.includes(cleanSearch)) {
    filteredBistStocks = [cleanSearch, ...filteredBistStocks];
  }

  useEffect(() => {
    if (!liveTickStream) return;

    const timer = setInterval(() => {
      const catalogPool = filteredBistStocks.slice(0, 30);
      const watched = Array.from(new Set([
        ...holdings.map((h) => h.symbol),
        ...favorites,
        ...(inspectedStock ? [inspectedStock] : []),
        ...catalogPool
      ]));
      if (watched.length === 0) return;

      const targetSym = watched[Math.floor(Math.random() * watched.length)];
      const currentQuote = liveQuotes[targetSym];
      const holdingItem = holdings.find((h) => h.symbol === targetSym);

      const basePrice =
        typeof currentQuote?.price === 'number' && currentQuote.price > 0
          ? currentQuote.price
          : typeof holdingItem?.buyPrice === 'number' && holdingItem.buyPrice > 0
            ? holdingItem.buyPrice
            : 100;

      const deltaPct = (Math.random() * 0.6 - 0.3) / 100;
      const movedPrice = Math.max(0.01, parseFloat((basePrice * (1 + deltaPct)).toFixed(2)));
      if (movedPrice === basePrice) return;

      const prevClose = currentQuote?.prevClose ?? basePrice;
      const newChange = parseFloat((((movedPrice - prevClose) / prevClose) * 100).toFixed(2));
      const nowStr = new Date().toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      registerPriceUpdate(targetSym, movedPrice, basePrice);

      setLiveQuotes((prev) => ({
        ...prev,
        [targetSym]: {
          ...(prev[targetSym] || {}),
          price: movedPrice,
          prevClose,
          change: newChange,
          updatedAt: nowStr,
          status: prev[targetSym]?.status === 'live' ? 'live' : 'tick'
        }
      }));
    }, TICK_SIM_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [liveTickStream, holdings, favorites, inspectedStock, filteredBistStocks, liveQuotes, registerPriceUpdate]);

  const fillFormForSymbol = useCallback((cleanSym, focusLot = true) => {
    setSymbol(cleanSym);
    if (!tradeDate) setTradeDate(getTodayIso());

    const qPrice = liveQuotes[cleanSym]?.price;
    if (typeof qPrice === 'number' && qPrice > 0) {
      setBuyPrice(String(qPrice));
      const defTargetPct = targetPct ? parseFloat(targetPct) : 10;
      const defStopPct = stopPct ? Math.abs(parseFloat(stopPct)) : 5;
      setTargetPct(String(defTargetPct));
      setStopPct(String(defStopPct));
      setTargetPrice((qPrice * (1 + defTargetPct / 100)).toFixed(2));
      setStopLoss(Math.max(0.01, qPrice * (1 - defStopPct / 100)).toFixed(2));
    }

    if (focusLot) {
      setTimeout(() => {
        quantityInputRef.current?.focus();
      }, 0);
    }
  }, [liveQuotes, tradeDate, targetPct, stopPct]);

  const handleSelectStock = (sym) => {
    const clean = sym.toUpperCase().trim().replace('.IS', '');
    setInspectedStock(clean);
    if (!liveQuotes[clean]?.price && !isFetching) {
      syncLivePrices([clean]);
    }
  };

  const toggleFavorite = (sym) => {
    const clean = sym.toUpperCase().trim().replace('.IS', '');
    const exists = favorites.includes(clean);
    updateActivePortfolio((p) => ({
      ...p,
      favorites: exists
        ? p.favorites.filter(item => item !== clean)
        : [clean, ...p.favorites]
    }));
    addLog(exists ? `${clean} izleme listesinden çıkarıldı.` : `${clean} izleme listesine eklendi.`);
    if (!exists && !liveQuotes[clean]?.price) {
      syncLivePrices([clean]);
    }
  };

  const handleSelectForPortfolio = (sym) => {
    const clean = sym.toUpperCase().trim().replace('.IS', '');
    setInspectedStock(clean);
    fillFormForSymbol(clean, true);
    if (!liveQuotes[clean]?.price && !isFetching) {
      syncLivePrices([clean]);
    }
    addLog(`${clean} lot/alım formuna aktarıldı.`);
  };

  const handleAddHolding = (e) => {
    e.preventDefault();
    if (!symbol || !quantity || !buyPrice) return;

    const cleanSym = symbol.toUpperCase().trim().replace('.IS', '');
    const buy = parseFloat(buyPrice);
    const lot = parseFloat(quantity);
    if (isNaN(buy) || isNaN(lot) || lot <= 0 || buy <= 0) return;

    const chosenIsoDate = tradeDate || getTodayIso();
    const formattedDate = formatDisplayDate(chosenIsoDate);
    const cleanedNote = tradeNote.trim();

    if (!liveQuotes[cleanSym]?.price) {
      syncLivePrices([cleanSym]);
    }

    const newLotEntry = {
      id: Date.now() + Math.random(),
      quantity: lot,
      buyPrice: buy,
      date: formattedDate,
      isoDate: chosenIsoDate,
      note: cleanedNote
    };

    const existing = holdings.find(h => h.symbol === cleanSym);

    if (existing) {
      const combinedQty = existing.quantity + lot;
      const weightedAvg = ((existing.quantity * existing.buyPrice) + (lot * buy)) / combinedQty;
      const prevLots = Array.isArray(existing.lots) && existing.lots.length > 0
        ? existing.lots
        : [{ id: existing.id, quantity: existing.quantity, buyPrice: existing.buyPrice, date: existing.date, isoDate: '', note: existing.note || '' }];

      updateActivePortfolio((p) => ({
        ...p,
        holdings: p.holdings.map(h =>
          h.symbol === cleanSym
            ? {
                ...h,
                quantity: parseFloat(combinedQty.toFixed(4)),
                buyPrice: parseFloat(weightedAvg.toFixed(4)),
                date: formattedDate,
                note: cleanedNote || h.note || '',
                lots: [newLotEntry, ...prevLots],
                targetPrice: targetPrice ? parseFloat(targetPrice) : h.targetPrice,
                stopLoss: stopLoss ? parseFloat(stopLoss) : h.stopLoss
              }
            : h
        )
      }));
      addLog(`${cleanSym} (${formattedDate}) eklendi — Toplam: ${combinedQty} lot @ ort. ₺${weightedAvg.toFixed(2)}.`);
    } else {
      const newItem = {
        id: Date.now() + Math.random(),
        symbol: cleanSym,
        quantity: lot,
        buyPrice: buy,
        manualLivePrice: null,
        targetPrice: targetPrice ? parseFloat(targetPrice) : parseFloat((buy * 1.15).toFixed(2)),
        stopLoss: stopLoss ? parseFloat(stopLoss) : parseFloat((buy * 0.92).toFixed(2)),
        date: formattedDate,
        note: cleanedNote,
        lots: [newLotEntry]
      };

      updateActivePortfolio((p) => ({
        ...p,
        holdings: [newItem, ...p.holdings]
      }));
      addLog(`${cleanSym} (${formattedDate}) eklendi (${lot} lot @ ₺${buy.toFixed(2)}).`);
    }

    setSymbol('');
    setQuantity('');
    setBuyPrice('');
    setTargetPrice('');
    setStopLoss('');
    setTargetPct('');
    setStopPct('');
    setTradeNote('');
  };

  const handleDeleteLotEntry = (holdingId, lotId) => {
    const targetHolding = holdings.find(h => h.id === holdingId);
    if (!targetHolding) return;

    const currentLots = Array.isArray(targetHolding.lots) && targetHolding.lots.length > 0
      ? targetHolding.lots
      : [{ id: targetHolding.id, quantity: targetHolding.quantity, buyPrice: targetHolding.buyPrice, date: targetHolding.date, note: targetHolding.note || '' }];

    const remainingLots = currentLots.filter(l => l.id !== lotId);
    if (remainingLots.length === 0) {
      handleDeleteHolding(holdingId, targetHolding.symbol);
      return;
    }

    const totalQty = remainingLots.reduce((acc, l) => acc + l.quantity, 0);
    const totalCostLots = remainingLots.reduce((acc, l) => acc + (l.quantity * l.buyPrice), 0);
    const newAvg = totalQty > 0 ? totalCostLots / totalQty : 0;

    updateActivePortfolio((p) => ({
      ...p,
      holdings: p.holdings.map(h =>
        h.id === holdingId
          ? {
              ...h,
              quantity: parseFloat(totalQty.toFixed(4)),
              buyPrice: parseFloat(newAvg.toFixed(4)),
              date: remainingLots[0]?.date || h.date,
              note: remainingLots[0]?.note || h.note || '',
              lots: remainingLots
            }
          : h
      )
    }));
    addLog(`${targetHolding.symbol} için tek tarihli alım kaydı silindi, ortalama güncellendi.`);
  };

  const handleEditHoldingLevels = (item) => {
    const tInput = window.prompt(
      `${item.symbol} için yeni Hedef Fiyat (₺) gir (boş bırakılırsa kaldırılır):`,
      item.targetPrice != null ? String(item.targetPrice) : ''
    );
    if (tInput === null) return;

    const sInput = window.prompt(
      `${item.symbol} için yeni Stop-Loss Fiyatı (₺) gir (boş bırakılırsa kaldırılır):`,
      item.stopLoss != null ? String(item.stopLoss) : ''
    );
    if (sInput === null) return;

    const newTarget = tInput.trim() === '' ? null : parseFloat(tInput.replace(',', '.'));
    const newStop = sInput.trim() === '' ? null : parseFloat(sInput.replace(',', '.'));

    if ((newTarget !== null && isNaN(newTarget)) || (newStop !== null && isNaN(newStop))) {
      addLog(`${item.symbol} için geçersiz hedef/stop değeri girildi.`);
      return;
    }

    updateActivePortfolio((p) => ({
      ...p,
      holdings: p.holdings.map(h =>
        h.id === item.id
          ? { ...h, targetPrice: newTarget, stopLoss: newStop }
          : h
      )
    }));

    addLog(
      `${item.symbol} seviyeleri güncellendi — Hedef: ${newTarget != null ? `₺${newTarget.toFixed(2)}` : '-'}, Stop: ${newStop != null ? `₺${newStop.toFixed(2)}` : '-'}.`
    );
  };

  const handlePartialSell = (item) => {
    const raw = window.prompt(
      `${item.symbol} için satılacak lot miktarını gir (Mevcut: ${item.quantity} lot):`,
      String(item.quantity >= 2 ? Math.floor(item.quantity / 2) : Number((item.quantity / 2).toFixed(2)))
    );
    if (!raw) return;
    const sellQty = parseFloat(raw.replace(',', '.'));
    if (isNaN(sellQty) || sellQty <= 0) return;

    const { price } = getEffectivePrice(item);

    if (sellQty >= item.quantity) {
      const realized = (price - item.buyPrice) * item.quantity;
      updateActivePortfolio((p) => ({
        ...p,
        realizedPnL: (p.realizedPnL || 0) + realized,
        holdings: p.holdings.filter(h => h.id !== item.id)
      }));
      addLog(`${item.symbol} tüm pozisyon (${item.quantity} lot) satıldı. Gerçekleşen K/Z: ${realized >= 0 ? '+' : ''}₺${realized.toFixed(2)}.`);
      return;
    }

    const realized = (price - item.buyPrice) * sellQty;
    const remainingQty = parseFloat((item.quantity - sellQty).toFixed(4));

    updateActivePortfolio((p) => ({
      ...p,
      realizedPnL: (p.realizedPnL || 0) + realized,
      holdings: p.holdings.map(h => h.id === item.id ? { ...h, quantity: remainingQty } : h)
    }));
    addLog(`${item.symbol} ${sellQty} lot satıldı (${remainingQty} lot kaldı). Gerçekleşen K/Z: ${realized >= 0 ? '+' : ''}₺${realized.toFixed(2)}.`);
  };

  const handleManualPriceOverride = (id, val) => {
    const parsed = parseFloat(val);
    updateActivePortfolio((p) => ({
      ...p,
      holdings: p.holdings.map(h =>
        h.id === id ? { ...h, manualLivePrice: isNaN(parsed) ? null : parsed } : h
      )
    }));
  };

  const handleDeleteHolding = (id, sym) => {
    updateActivePortfolio((p) => ({
      ...p,
      holdings: p.holdings.filter(h => h.id !== id)
    }));
    addLog(`${sym} portföyden silindi.`);
  };

  const getEffectivePrice = (item) => {
    if (typeof item.manualLivePrice === 'number' && !isNaN(item.manualLivePrice) && item.manualLivePrice > 0) {
      return { price: item.manualLivePrice, label: 'Manuel' };
    }
    const q = liveQuotes[item.symbol];
    if (q && typeof q.price === 'number' && q.price > 0) {
      return { price: q.price, label: q.status === 'live' ? `Gecikmeli (${q.updatedAt})` : 'Son Çekilen' };
    }
    return { price: item.buyPrice, label: 'Alış Bazlı' };
  };

  const getAlarmState = (item, effectivePrice) => {
    const hitTarget = typeof item.targetPrice === 'number' && item.targetPrice > 0 && effectivePrice >= item.targetPrice;
    const hitStop = typeof item.stopLoss === 'number' && item.stopLoss > 0 && effectivePrice <= item.stopLoss;

    const nearTarget =
      !hitTarget &&
      typeof item.targetPrice === 'number' &&
      item.targetPrice > 0 &&
      effectivePrice < item.targetPrice &&
      ((item.targetPrice - effectivePrice) / effectivePrice) * 100 <= NEAR_THRESHOLD_PCT;

    const nearStop =
      !hitStop &&
      typeof item.stopLoss === 'number' &&
      item.stopLoss > 0 &&
      effectivePrice > item.stopLoss &&
      ((effectivePrice - item.stopLoss) / effectivePrice) * 100 <= NEAR_THRESHOLD_PCT;

    return {
      hitTarget,
      hitStop,
      nearTarget,
      nearStop,
      hasAlert: Boolean(hitTarget || hitStop || nearTarget || nearStop)
    };
  };

  const notificationItems = holdings.flatMap((item) => {
    const { price: currentPrice } = getEffectivePrice(item);
    const alarm = getAlarmState(item, currentPrice);
    const items = [];

    if (alarm.hitTarget) {
      items.push({
        key: `${activePortfolio.id}_${item.id}_hitTarget`,
        symbol: item.symbol,
        type: 'hitTarget',
        badge: 'Hedefe Ulaştı',
        message: `Güncel ₺${currentPrice.toFixed(2)} — Hedef ₺${item.targetPrice.toFixed(2)} aşıldı.`
      });
    } else if (alarm.nearTarget) {
      items.push({
        key: `${activePortfolio.id}_${item.id}_nearTarget`,
        symbol: item.symbol,
        type: 'nearTarget',
        badge: `%${NEAR_THRESHOLD_PCT} Yakın`,
        message: `Güncel ₺${currentPrice.toFixed(2)} — Hedef ₺${item.targetPrice.toFixed(2)} seviyesine yaklaştı.`
      });
    }

    if (alarm.hitStop) {
      items.push({
        key: `${activePortfolio.id}_${item.id}_hitStop`,
        symbol: item.symbol,
        type: 'hitStop',
        badge: 'Stop Seviyesinde',
        message: `Güncel ₺${currentPrice.toFixed(2)} — Stop ₺${item.stopLoss.toFixed(2)} altına indi.`
      });
    } else if (alarm.nearStop) {
      items.push({
        key: `${activePortfolio.id}_${item.id}_nearStop`,
        symbol: item.symbol,
        type: 'nearStop',
        badge: `%${NEAR_THRESHOLD_PCT} Yakın`,
        message: `Güncel ₺${currentPrice.toFixed(2)} — Stop ₺${item.stopLoss.toFixed(2)} seviyesine yaklaştı.`
      });
    }

    return items;
  });

  const unreadNotifications = notificationItems.filter(n => !dismissedAlertKeys.includes(n.key));
  const unreadCount = unreadNotifications.length;

  const totalCost = holdings.reduce((acc, item) => acc + (item.quantity * item.buyPrice), 0);
  const totalCurrentValue = holdings.reduce((acc, item) => {
    const { price } = getEffectivePrice(item);
    return acc + (item.quantity * price);
  }, 0);
  const totalPnL = totalCurrentValue - totalCost;
  const totalPnLPercent = totalCost > 0 ? ((totalPnL / totalCost) * 100).toFixed(2) : '0.00';

  const activeAlertsCount = holdings.filter(item => {
    const { price } = getEffectivePrice(item);
    return getAlarmState(item, price).hasAlert;
  }).length;

  const allLotEntries = holdings.flatMap((h) => {
    const entries = Array.isArray(h.lots) && h.lots.length > 0
      ? h.lots
      : [{ id: h.id, quantity: h.quantity, buyPrice: h.buyPrice, date: h.date, isoDate: '', note: h.note || '' }];
    const { price: currentPrice } = getEffectivePrice(h);
    return entries.map((entry) => ({
      ...entry,
      holdingId: h.id,
      symbol: h.symbol,
      currentPrice,
      entryPnl: (currentPrice - entry.buyPrice) * entry.quantity,
      entryPnlPct: entry.buyPrice > 0 ? (((currentPrice - entry.buyPrice) / entry.buyPrice) * 100) : 0
    }));
  });

  const filteredLotEntries = lotHistoryFilter === 'ALL'
    ? allLotEntries
    : allLotEntries.filter(e => e.symbol === lotHistoryFilter);

  const handleExportCsv = () => {
    const headers = ['Hisse', 'Sektor', 'Lot', 'OrtalamaMaliyet', 'GuncelFiyat', 'GuncelDeger', 'KarZararTL', 'GetiriYuzde', 'Hedef', 'Stop', 'SonTarih', 'Not'];
    const rows = holdings.map((item) => {
      const { price } = getEffectivePrice(item);
      const val = item.quantity * price;
      const cost = item.quantity * item.buyPrice;
      const pnl = val - cost;
      const pct = cost > 0 ? ((pnl / cost) * 100).toFixed(2) : '0.00';
      return [
        item.symbol,
        `"${getStockCategory(item.symbol)}"`,
        item.quantity,
        item.buyPrice.toFixed(2),
        price.toFixed(2),
        val.toFixed(2),
        pnl.toFixed(2),
        pct,
        item.targetPrice ?? '',
        item.stopLoss ?? '',
        item.date ?? '',
        `"${(item.note || '').replace(/"/g, '""')}"`
      ].join(';');
    });

    const csvContent = '\uFEFF' + [headers.join(';'), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activePortfolio.name.toLowerCase().replace(/\s+/g, '_')}_bistpro_portfoy.csv`;
    a.click();
    URL.revokeObjectURL(url);
    addLog(`${activePortfolio.name} CSV dosyası indirildi.`);
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      portfolios,
      liveQuotes
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bistpro_portfoy_yedek.json';
    a.click();
    URL.revokeObjectURL(url);
    addLog('Tüm portföyler JSON yedeği olarak indirildi.');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        if (Array.isArray(parsed.portfolios) && parsed.portfolios.length > 0) {
          setPortfolios(parsed.portfolios);
          setActivePortfolioId(parsed.portfolios[0].id);
        }
        if (parsed.liveQuotes && typeof parsed.liveQuotes === 'object') {
          setLiveQuotes(prev => ({ ...prev, ...parsed.liveQuotes }));
        }
        addLog('JSON yedeği başarıyla geri yüklendi.');
      } catch {
        addLog('JSON dosyası okunamadı, formatı kontrol et.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const portfolioAnalytics = (() => {
    if (holdings.length === 0 || totalCurrentValue <= 0) return null;

    const sectorMap = {};
    const performanceBars = [];
    let bestStock = null;
    let worstStock = null;

    holdings.forEach((item) => {
      const { price } = getEffectivePrice(item);
      const val = item.quantity * price;
      const cost = item.quantity * item.buyPrice;
      const pctReturn = cost > 0 ? ((val - cost) / cost) * 100 : 0;

      const sec = getStockCategory(item.symbol);
      sectorMap[sec] = (sectorMap[sec] || 0) + val;

      performanceBars.push({
        symbol: item.symbol,
        pct: pctReturn,
        pnl: val - cost
      });

      if (!bestStock || pctReturn > bestStock.pct) {
        bestStock = { symbol: item.symbol, pct: pctReturn };
      }
      if (!worstStock || pctReturn < worstStock.pct) {
        worstStock = { symbol: item.symbol, pct: pctReturn };
      }
    });

    const sectorBreakdown = Object.entries(sectorMap)
      .map(([sector, val]) => ({
        sector,
        value: val,
        weight: (val / totalCurrentValue) * 100
      }))
      .sort((a, b) => b.value - a.value);

    performanceBars.sort((a, b) => b.pct - a.pct);

    return { sectorBreakdown, performanceBars, bestStock, worstStock };
  })();

  const filteredHoldings = holdings.filter((item) => {
    const { price } = getEffectivePrice(item);
    const pnl = (price - item.buyPrice) * item.quantity;
    const { hasAlert } = getAlarmState(item, price);
    if (filterStatus === 'PROFIT') return pnl >= 0;
    if (filterStatus === 'LOSS') return pnl < 0;
    if (filterStatus === 'ALERT') return hasAlert;
    return true;
  });

  const inspectedQuote = inspectedStock ? liveQuotes[inspectedStock] : null;
  const inspectedIsFav = inspectedStock ? favorites.includes(inspectedStock) : false;
  const inspectedHolding = inspectedStock ? holdings.find(h => h.symbol === inspectedStock) : null;
  const inspectedTick = inspectedStock ? priceTicks[inspectedStock]?.dir : null;

  const pricedCatalogCount = ALL_BIST_STOCKS.filter(
    (sym) => typeof liveQuotes[sym]?.price === 'number' && liveQuotes[sym].price > 0
  ).length;

  return (
    <div className="w-screen min-h-screen bg-slate-50 text-slate-900 dark:bg-[#090d16] dark:text-slate-100 transition-colors duration-300 pb-10 overflow-x-hidden flex flex-col">

      <nav className="border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#0d1320]/95 backdrop-blur-md sticky top-0 z-30 w-full">
        <div className="w-full px-6 min-h-16 py-2.5 flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-3">
            <BistProBrandLogo />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                  BIST<span className="text-emerald-500">PRO</span>
                </span>
                <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                  connectionState === 'live'
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                    : connectionState === 'error'
                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30'
                      : 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/30'
                }`}>
                  {connectionState === 'live' ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                  {connectionState === 'live' ? 'Veri Bağlı' : connectionState === 'error' ? 'Bağlantı Yok' : 'BIST Hazır'}
                </span>
                <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                  <ShieldAlert className="w-3 h-3" /> Bilgilendirme Amaçlıdır • Yatırım Tavsiyesi Değildir
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">
                Son Toplu Güncelleme: {lastSyncTime} • Piyasa verileri gecikmeli/simüle olabilir.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setLiveTickStream(!liveTickStream)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                liveTickStream
                  ? 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 border-cyan-500/40'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
              }`}
              title="Anlık tik hareketi ve yeşil/kırmızı sinyal"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>{liveTickStream ? 'Anlık Akış: Açık' : 'Anlık Akış: Kapalı'}</span>
            </button>

            <button
              type="button"
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                autoRefresh
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/40'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
              }`}
              title="10 saniyede bir otomatik güncelle"
            >
              <Timer className="w-3.5 h-3.5" />
              <span>{autoRefresh ? 'Oto: 10sn Açık' : 'Oto Yenile'}</span>
            </button>

            <button
              type="button"
              onClick={() => syncLivePrices()}
              disabled={isFetching}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white dark:text-slate-950 transition shadow-sm cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
              <span>{isFetching ? 'Çekiliyor...' : 'Portföy & Favorileri Çek'}</span>
            </button>

            <div className="relative" ref={notificationRef}>
              <button
                type="button"
                onClick={() => setNotificationsOpen((prev) => !prev)}
                className={`relative p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border transition cursor-pointer ${
                  notificationsOpen
                    ? 'border-emerald-500 text-emerald-500'
                    : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500'
                }`}
                title="Bildirimler"
                aria-label="Bildirimler"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-extrabold flex items-center justify-center leading-none">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-[#0d1626] border border-slate-200 dark:border-slate-800 shadow-2xl z-40 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/90 dark:bg-slate-950/70">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-amber-500" />
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-100">
                        Bildirimler ({unreadCount} Yeni)
                      </span>
                    </div>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setDismissedAlertKeys((prev) =>
                            Array.from(new Set([...prev, ...unreadNotifications.map((n) => n.key)]))
                          )
                        }
                        className="text-[11px] font-bold text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer"
                      >
                        Tümünü Okundu Yap
                      </button>
                    )}
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70 text-xs">
                    {unreadNotifications.length === 0 ? (
                      <div className="py-7 px-4 text-center text-slate-500 dark:text-slate-400">
                        Yeni hedef veya stop bildirimi bulunmuyor.
                      </div>
                    ) : (
                      unreadNotifications.map((notif) => {
                        const isPositiveAlert = notif.type === 'hitTarget' || notif.type === 'nearTarget';
                        return (
                          <div
                            key={notif.key}
                            onClick={() => {
                              handleSelectStock(notif.symbol);
                              setNotificationsOpen(false);
                            }}
                            className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition cursor-pointer flex items-start justify-between gap-2.5"
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <StockBadge symbol={notif.symbol} size="sm" />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-extrabold text-slate-900 dark:text-white">
                                    {notif.symbol}
                                  </span>
                                  <span
                                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                                      isPositiveAlert
                                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                        : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                                    }`}
                                  >
                                    {notif.badge}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                                  {notif.message}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDismissedAlertKeys((prev) => [...prev, notif.key]);
                              }}
                              className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5 cursor-pointer shrink-0"
                              title="Bildirimi kapat"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {logs.length > 0 && (
                    <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                      <div className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                        Son İşlem Kaydı
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300 gap-2">
                        <span className="truncate">{logs[0].text}</span>
                        <span className="text-[10px] text-slate-400 shrink-0">{logs[0].time}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500 transition cursor-pointer"
              title={darkMode ? 'Açık Moda Geç' : 'Koyu Moda Geç'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>
          </div>
        </div>

        <div className="w-full px-6 py-2 bg-slate-100/90 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800/70 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-2">
            {portfolios.map((port) => {
              const isSelected = port.id === activePortfolio.id;
              const isEditing = editingPortfolioId === port.id;

              return (
                <div
                  key={port.id}
                  className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                    isSelected
                      ? 'bg-emerald-500 text-white dark:text-slate-950 border-emerald-500 shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
                  }`}
                >
                  {isEditing ? (
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        value={portfolioNameDraft}
                        onChange={(e) => setPortfolioNameDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            if (portfolioNameDraft.trim()) {
                              setPortfolios(prev => prev.map(p => p.id === port.id ? { ...p, name: portfolioNameDraft.trim() } : p));
                            }
                            setEditingPortfolioId(null);
                          }
                        }}
                        className="bg-white text-slate-900 rounded px-1.5 py-0.5 text-xs w-28 focus:outline-none"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (portfolioNameDraft.trim()) {
                            setPortfolios(prev => prev.map(p => p.id === port.id ? { ...p, name: portfolioNameDraft.trim() } : p));
                          }
                          setEditingPortfolioId(null);
                        }}
                        className="p-0.5 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setActivePortfolioId(port.id)}
                        className="cursor-pointer"
                      >
                        {port.name} ({port.holdings.length})
                      </button>
                      {isSelected && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingPortfolioId(port.id);
                            setPortfolioNameDraft(port.name);
                          }}
                          className="opacity-80 hover:opacity-100 cursor-pointer ml-1"
                          title="Portföy adını düzenle"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                      )}
                      {portfolios.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeletePortfolio(port.id)}
                          className="opacity-70 hover:opacity-100 cursor-pointer ml-0.5"
                          title="Portföyü sil"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={handleCreatePortfolio}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 transition cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5" /> Yeni Portföy Ekle
            </button>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition cursor-pointer"
              title="Aktif portföyü CSV olarak indir"
            >
              <Download className="w-3 h-3 text-emerald-500" /> CSV
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition cursor-pointer"
              title="Tüm portföyleri JSON olarak yedekle"
            >
              <Download className="w-3 h-3 text-cyan-500" /> JSON Yedek
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 transition cursor-pointer"
              title="JSON yedeğini geri yükle"
            >
              <Upload className="w-3 h-3 text-amber-500" /> Yükle
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportJson}
              className="hidden"
            />
          </div>
        </div>
      </nav>

      {inspectedStock && (
        <div className="sticky top-[108px] z-20 px-6 pt-3">
          <div className="bg-white/95 dark:bg-[#0d1626]/95 backdrop-blur-md border-2 border-cyan-500/60 shadow-xl shadow-cyan-500/10 rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-4 transition-all">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <StockBadge symbol={inspectedStock} size="lg" />
                <span className="px-3 py-1 rounded-xl bg-cyan-500 text-white dark:text-slate-950 font-extrabold text-sm">
                  {inspectedStock}
                </span>
                <span className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                  {getStockCategory(inspectedStock)}
                </span>
                {inspectedHolding && (
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold">
                    Portföyde: {inspectedHolding.quantity} lot @ ₺{inspectedHolding.buyPrice.toFixed(2)}
                  </span>
                )}
              </div>

              {typeof inspectedQuote?.price === 'number' && inspectedQuote.price > 0 ? (
                <div className="flex items-center gap-4 pl-2 border-l border-slate-200 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">Güncel Fiyat</span>
                    <span
                      className={`text-lg font-extrabold px-1.5 py-0.5 rounded inline-flex items-center gap-1 transition-colors duration-200 ${
                        inspectedTick === 'up'
                          ? 'text-emerald-500 bg-emerald-500/15'
                          : inspectedTick === 'down'
                            ? 'text-rose-500 bg-rose-500/15'
                            : 'text-cyan-600 dark:text-cyan-400'
                      }`}
                    >
                      <span>₺{inspectedQuote.price.toFixed(2)}</span>
                      {inspectedTick === 'up' && <span className="text-xs">▲</span>}
                      {inspectedTick === 'down' && <span className="text-xs">▼</span>}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">Günlük Değişim</span>
                    <span className={`text-sm font-bold ${(inspectedQuote.change || 0) >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                      {(inspectedQuote.change || 0) >= 0 ? '+' : ''}%{(inspectedQuote.change || 0).toFixed(2)}
                    </span>
                  </div>
                  <div className="pl-1">
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">Fiyat Trendi</span>
                    <LiveSparkline
                      points={priceHistory[inspectedStock]}
                      fallbackBase={inspectedQuote.prevClose}
                      width={76}
                      height={22}
                    />
                  </div>
                  <div className="hidden sm:flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                    <Clock className="w-3.5 h-3.5" /> {inspectedQuote.updatedAt}
                  </div>
                </div>
              ) : (
                <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                  {isFetching ? `${inspectedStock} fiyatı çekiliyor...` : 'Fiyat henüz çekilmedi'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => toggleFavorite(inspectedStock)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                  inspectedIsFav
                    ? 'bg-amber-400/20 text-amber-700 dark:text-amber-300 border-amber-400/60 hover:bg-amber-400/30'
                    : 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30 hover:bg-amber-500/20'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${inspectedIsFav ? 'fill-amber-400 text-amber-400' : ''}`} />
                <span>{inspectedIsFav ? 'Favoride' : 'Fav Ekle'}</span>
              </button>

              <button
                type="button"
                onClick={() => syncLivePrices([inspectedStock])}
                disabled={isFetching}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/25 cursor-pointer"
              >
                Fiyatını Çek
              </button>

              <button
                type="button"
                onClick={() => handleSelectForPortfolio(inspectedStock)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 text-white dark:text-slate-950 hover:bg-emerald-600 cursor-pointer"
              >
                Lot Formuna Aktar
              </button>

              <button
                type="button"
                onClick={() => setInspectedStock(null)}
                className="p-1.5 text-slate-500 hover:text-rose-500 cursor-pointer"
                title="Sabit seçimi kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="w-full px-6 pt-6 space-y-6 flex-1">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase">Güncel Portföy Değeri</span>
              <Wallet className="w-4 h-4 text-cyan-500" />
            </div>
            <div className="text-2xl font-extrabold mt-2.5 tracking-tight text-slate-900 dark:text-white">
              ₺{totalCurrentValue.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Alınan Maliyet: <span className="font-semibold text-slate-700 dark:text-slate-200">₺{totalCost.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase">Açık Pozisyon K / Z</span>
              {totalPnL >= 0
                ? <TrendingUp className="w-4 h-4 text-emerald-500" />
                : <TrendingDown className="w-4 h-4 text-rose-500" />}
            </div>
            <div className={`text-2xl font-extrabold mt-2.5 tracking-tight ${totalPnL >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {totalPnL >= 0 ? '+' : ''}₺{totalPnL.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Gerçekleşen K/Z:{' '}
              <span className={`font-semibold ${realizedPnL >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {realizedPnL >= 0 ? '+' : ''}₺{realizedPnL.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase">Getiri Oranı</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${
                totalPnL >= 0 ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
              }`}>
                {totalPnL >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                %{totalPnLPercent}
              </span>
            </div>
            <div className={`text-2xl font-extrabold mt-2.5 tracking-tight ${totalPnL >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {totalPnL >= 0 ? '+' : ''}%{totalPnLPercent}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {holdings.length} aktif pozisyon
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase">Hedef / Stop Durumu</span>
              <AlertTriangle className={`w-4 h-4 ${activeAlertsCount > 0 ? 'text-amber-400' : 'text-slate-400'}`} />
            </div>
            <div className="text-2xl font-extrabold mt-2.5 tracking-tight text-amber-500">
              {activeAlertsCount} Aktif / Yakın
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Tetiklenen veya %{NEAR_THRESHOLD_PCT} yaklaşanlar
            </div>
          </div>
        </div>

        {portfolioAnalytics && (
          <section className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wider flex items-center gap-2 text-slate-800 dark:text-slate-100">
                <PieChart className="w-4 h-4 text-emerald-500" />
                {activePortfolio.name} — Sektör & Hisse Getiri Dağılımı
              </h2>
              <div className="flex items-center gap-3 text-xs">
                {portfolioAnalytics.bestStock && (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">
                    En İyi: {portfolioAnalytics.bestStock.symbol} ({portfolioAnalytics.bestStock.pct >= 0 ? '+' : ''}%{portfolioAnalytics.bestStock.pct.toFixed(2)})
                  </span>
                )}
                {portfolioAnalytics.worstStock && (
                  <span className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold">
                    En Düşük: {portfolioAnalytics.worstStock.symbol} ({portfolioAnalytics.worstStock.pct >= 0 ? '+' : ''}%{portfolioAnalytics.worstStock.pct.toFixed(2)})
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">Sektörel Ağırlık Payı</div>
                {portfolioAnalytics.sectorBreakdown.map((sec) => (
                  <div key={sec.sector} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
                      <span>{sec.sector}</span>
                      <span className="text-emerald-600 dark:text-emerald-400">
                        %{sec.weight.toFixed(1)} <span className="text-slate-500 dark:text-slate-400 font-normal">(₺{sec.value.toLocaleString('tr-TR', { maximumFractionDigits: 0 })})</span>
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                        style={{ width: `${Math.min(100, sec.weight)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">Hisse Bazlı Getiri (%)</div>
                {portfolioAnalytics.performanceBars.map((bar) => {
                  const pos = bar.pct >= 0;
                  return (
                    <div key={bar.symbol} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
                        <span className="inline-flex items-center gap-1.5">
                          <StockBadge symbol={bar.symbol} size="sm" />
                          <span>{bar.symbol}</span>
                        </span>
                        <span className={pos ? 'text-emerald-500' : 'text-rose-500'}>
                          {pos ? '+' : ''}%{bar.pct.toFixed(2)} ({pos ? '+' : ''}₺{bar.pnl.toFixed(0)})
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${pos ? 'bg-emerald-500' : 'bg-rose-500'}`}
                          style={{ width: `${Math.min(100, Math.max(6, Math.abs(bar.pct) * 3))}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <section className="bg-white dark:bg-slate-900/90 border border-amber-500/30 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wider flex items-center gap-2 text-amber-500">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              İzleme Listem — Favori Hisseler ({favorites.length})
            </h2>
            <button
              type="button"
              onClick={() => syncLivePrices()}
              disabled={isFetching}
              className="text-xs font-bold text-amber-500 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${isFetching ? 'animate-spin' : ''}`} />
              Tüm Favorileri Tek Seferde Güncelle
            </button>
          </div>

          {favorites.length === 0 ? (
            <div className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center bg-slate-50 dark:bg-slate-950/50 rounded-xl">
              İzleme listende henüz hisse yok. Aşağıdaki katalogdan üzerine gelip yıldıza tıklayarak ekleyebilirsin.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-8 gap-2.5">
              {favorites.map((sym) => {
                const quote = liveQuotes[sym];
                const hasPrice = typeof quote?.price === 'number' && quote.price > 0;
                const isPos = (quote?.change || 0) >= 0;
                const tickDir = priceTicks[sym]?.dir;

                const tickCardClass =
                  tickDir === 'up'
                    ? 'bg-emerald-500/15 border-emerald-500 ring-1 ring-emerald-500/50 transition-colors duration-200'
                    : tickDir === 'down'
                      ? 'bg-rose-500/15 border-rose-500 ring-1 ring-rose-500/50 transition-colors duration-200'
                      : inspectedStock === sym
                        ? 'bg-amber-500/20 border-amber-400 ring-2 ring-amber-400'
                        : 'bg-amber-500/5 dark:bg-amber-500/10 border-amber-400/40 hover:border-amber-400';

                return (
                  <div
                    key={sym}
                    onClick={() => handleSelectStock(sym)}
                    className={`group rounded-xl p-2.5 flex flex-col justify-between gap-1.5 border transition cursor-pointer ${tickCardClass}`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <StockBadge symbol={sym} size="sm" />
                        <span className="font-extrabold text-xs text-slate-800 dark:text-slate-100 group-hover:text-emerald-500 transition truncate">
                          {sym}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(sym);
                        }}
                        className="text-amber-400 hover:text-rose-400 transition cursor-pointer shrink-0"
                        title="İzleme listesinden çıkar"
                      >
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                      </button>
                    </div>

                    <div className="py-0.5 flex items-center justify-center">
                      <LiveSparkline
                        points={priceHistory[sym]}
                        fallbackBase={quote?.prevClose}
                        width={84}
                        height={20}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1 border-t border-amber-500/20">
                      {hasPrice ? (
                        <>
                          <span
                            className={`font-bold transition-colors duration-200 ${
                              tickDir === 'up'
                                ? 'text-emerald-500'
                                : tickDir === 'down'
                                  ? 'text-rose-500'
                                  : 'text-cyan-600 dark:text-cyan-400'
                            }`}
                          >
                            ₺{quote.price.toFixed(2)} {tickDir === 'up' ? '▲' : tickDir === 'down' ? '▼' : ''}
                          </span>
                          <span className={`font-bold ${isPos ? 'text-emerald-500' : 'text-rose-500'}`}>
                            {isPos ? '+' : ''}%{(quote.change || 0).toFixed(2)}
                          </span>
                        </>
                      ) : (
                        <span className="text-[10px] text-amber-500">
                          {isFetching ? 'Çekiliyor...' : 'Tıkla / Çek'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wider flex items-center gap-2 text-slate-800 dark:text-slate-100">
                <Layers className="w-4 h-4 text-cyan-500" />
                BIST Hisse Kategorileri ({filteredBistStocks.length} Hisse • {pricedCatalogCount}/{ALL_BIST_STOCKS.length} Fiyat Yüklü)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Hisseye tıkladığında üst çubukta adını ve güncel fiyatını görebilir; istersen “Lot Formuna Aktar” ile forma taşıyabilirsin.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={syncAllCatalogPrices}
                disabled={isFetching}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 border border-cyan-500/40 hover:bg-cyan-500/25 disabled:opacity-50 transition cursor-pointer"
              >
                {isFetching && scanProgress ? scanProgress : isFetching ? 'Çekiliyor...' : 'Tüm Kataloğu Çek'}
              </button>

              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Hisse ara (THYAO, ASELS)..."
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500 w-48 uppercase"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              const badge = cat === 'BIST 30' ? ' (30)' : cat === 'BIST 100' ? ' (100)' : '';
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    active
                      ? 'bg-emerald-500 text-white dark:text-slate-950 border-emerald-500 shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
                  }`}
                >
                  {cat}{badge}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 xl:grid-cols-11 gap-2 max-h-64 overflow-y-auto pr-1">
            {filteredBistStocks.map((sym) => {
              const isFav = favorites.includes(sym);
              const quote = liveQuotes[sym];
              const hasPrice = typeof quote?.price === 'number' && quote.price > 0;
              const isInspected = inspectedStock === sym;
              const tickDir = priceTicks[sym]?.dir;

              const tickBoxClass =
                tickDir === 'up'
                  ? 'bg-emerald-500/15 border-emerald-500 ring-1 ring-emerald-500/50 transition-colors duration-200'
                  : tickDir === 'down'
                    ? 'bg-rose-500/15 border-rose-500 ring-1 ring-rose-500/50 transition-colors duration-200'
                    : isInspected
                      ? 'bg-cyan-500/15 border-cyan-500 ring-2 ring-cyan-500 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 hover:border-emerald-500/60';

              return (
                <div
                  key={sym}
                  onClick={() => handleSelectStock(sym)}
                  className={`group relative rounded-lg px-2 py-2 flex flex-col justify-between border transition cursor-pointer ${tickBoxClass}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <StockBadge symbol={sym} size="xs" />
                      <span className="font-bold text-xs text-slate-800 dark:text-slate-100 group-hover:text-emerald-500 transition truncate">
                        {sym}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(sym);
                      }}
                      className={`p-0.5 rounded transition cursor-pointer shrink-0 ${
                        isFav
                          ? 'opacity-100 text-amber-400'
                          : 'opacity-0 group-hover:opacity-100 text-slate-400 hover:text-amber-400'
                      }`}
                      title={isFav ? 'İzleme listesinden çıkar' : 'İzleme listesine ekle'}
                    >
                      <Star className={`w-3 h-3 ${isFav ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                  </div>

                  <div className="text-[10px] text-slate-400 mt-1.5 flex items-center justify-between">
                    {hasPrice ? (
                      <span
                        className={`font-semibold transition-colors duration-200 ${
                          tickDir === 'up'
                            ? 'text-emerald-500'
                            : tickDir === 'down'
                              ? 'text-rose-500'
                              : 'text-cyan-600 dark:text-cyan-400'
                        }`}
                      >
                        ₺{quote.price.toFixed(2)} {tickDir === 'up' ? '▲' : tickDir === 'down' ? '▼' : ''}
                      </span>
                    ) : (
                      <span className="truncate">{getStockCategory(sym).split(' ')[0]}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          <form
            onSubmit={handleAddHolding}
            className="lg:col-span-4 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-4 h-fit"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold uppercase tracking-wider flex items-center gap-2 text-slate-800 dark:text-slate-100">
                <Plus className="w-4 h-4 text-emerald-500" /> {activePortfolio.name} — Hisse / Lot Ekle
              </h2>
              {symbol && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  {getStockCategory(symbol)}
                </span>
              )}
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block mb-1">Hisse Kodu</label>
              <input
                type="text"
                placeholder="Örn: THYAO, ASELS, ASTOR"
                value={symbol}
                onChange={(e) => {
                  const val = e.target.value.toUpperCase().replace('.IS', '');
                  setSymbol(val);
                  if (val.length >= 3 && typeof liveQuotes[val]?.price === 'number') {
                    setBuyPrice(String(liveQuotes[val].price));
                  }
                }}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm font-bold uppercase text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block mb-1">Lot (Adet)</label>
                <input
                  ref={quantityInputRef}
                  type="number"
                  step="any"
                  placeholder="100"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block mb-1">Alış Fiyatı (₺)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="285.50"
                  value={buyPrice}
                  onChange={(e) => handleBuyPriceChange(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-cyan-500" /> Alım Tarihi
              </label>
              <input
                type="date"
                value={tradeDate}
                onChange={(e) => setTradeDate(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 mb-1">
                <StickyNote className="w-3.5 h-3.5 text-amber-500" /> İşlem Notu (Opsiyonel)
              </label>
              <input
                type="text"
                maxLength={120}
                placeholder="Örn: Bilanço beklentisi, kademeli 1. alım, destek tepkisi..."
                value={tradeNote}
                onChange={(e) => setTradeNote(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 rounded-xl p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                  Hedef & Stop (% veya ₺)
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">Otomatik hesaplanır</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex items-center gap-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 focus-within:border-emerald-500">
                  <span className="text-xs font-extrabold text-emerald-500 whitespace-nowrap shrink-0">
                    +%
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Hedef %"
                    value={targetPct}
                    onChange={(e) => handleTargetPctChange(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-xs font-semibold text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 focus-within:border-emerald-500">
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Hedef Fiyat (₺)"
                    value={targetPrice}
                    onChange={(e) => handleTargetPriceChange(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-xs font-semibold text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 focus-within:border-rose-500">
                  <span className="text-xs font-extrabold text-rose-500 whitespace-nowrap shrink-0">
                    -%
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Stop %"
                    value={stopPct}
                    onChange={(e) => handleStopPctChange(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-xs font-semibold text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-1.5 pt-0.5">
                <div className="flex items-center gap-1">
                  {[5, 10, 20].map((p) => (
                    <button
                      key={`tp-${p}`}
                      type="button"
                      onClick={() => applyQuickTargetPct(p)}
                      className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 cursor-pointer"
                    >
                      +%{p}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  {[3, 5, 10].map((p) => (
                    <button
                      key={`sl-${p}`}
                      type="button"
                      onClick={() => applyQuickStopPct(p)}
                      className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30 hover:bg-rose-500/20 cursor-pointer"
                    >
                      -%{p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white dark:text-slate-950 font-extrabold py-2.5 rounded-xl text-sm transition cursor-pointer shadow-sm"
            >
              {activePortfolio.name}'ne Ekle
            </button>
          </form>

          <div className="lg:col-span-8 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-100">
                {activePortfolio.name} — Açık Pozisyonlar
              </h2>
              <div className="flex items-center gap-1.5">
                {[
                  { key: 'ALL', label: 'Tümü' },
                  { key: 'PROFIT', label: 'Kârda' },
                  { key: 'LOSS', label: 'Zararda' },
                  { key: 'ALERT', label: 'Hedef / Stop' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilterStatus(tab.key)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      filterStatus === tab.key
                        ? 'bg-emerald-500 text-white dark:text-slate-950'
                        : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/60">
                    <th className="py-3 px-4">Hisse</th>
                    <th className="py-3 px-3">Lot / Ort.</th>
                    <th className="py-3 px-3">Trend & Fiyat</th>
                    <th className="py-3 px-3">K / Z (₺ / %)</th>
                    <th className="py-3 px-3">Hedef / Stop</th>
                    <th className="py-3 px-4 text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/70 text-sm">
                  {filteredHoldings.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="py-10 text-center text-slate-500 dark:text-slate-400 text-xs">
                        {activePortfolio.name} içinde bu filtreye uygun pozisyon bulunmuyor.
                      </td>
                    </tr>
                  ) : (
                    filteredHoldings.map((item) => {
                      const { price: currentPrice, label: priceLabel } = getEffectivePrice(item);
                      const cost = item.quantity * item.buyPrice;
                      const value = item.quantity * currentPrice;
                      const pnl = value - cost;
                      const pnlPct = cost > 0 ? ((pnl / cost) * 100).toFixed(2) : '0.00';
                      const isProfit = pnl >= 0;
                      const alarm = getAlarmState(item, currentPrice);
                      const tickDir = priceTicks[item.symbol]?.dir;

                      const rowHighlightClass = alarm.hitTarget
                        ? 'bg-emerald-500/10'
                        : alarm.hitStop
                          ? 'bg-rose-500/10'
                          : alarm.nearTarget || alarm.nearStop
                            ? 'bg-amber-500/10'
                            : tickDir === 'up'
                              ? 'bg-emerald-500/5 transition-colors duration-200'
                              : tickDir === 'down'
                                ? 'bg-rose-500/5 transition-colors duration-200'
                                : 'hover:bg-slate-50 dark:hover:bg-slate-800/40';

                      return (
                        <tr key={item.id} className={`transition ${rowHighlightClass}`}>
                          <td className="py-3.5 px-4">
                            <div className="flex items-start gap-2.5">
                              <StockBadge symbol={item.symbol} size="md" />
                              <div className="min-w-0">
                                <button
                                  type="button"
                                  onClick={() => handleSelectStock(item.symbol)}
                                  className="font-extrabold text-slate-900 dark:text-white hover:text-emerald-500 transition cursor-pointer text-left"
                                >
                                  {item.symbol}
                                </button>
                                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                                  {getStockCategory(item.symbol)} • {item.date}
                                </div>
                                {item.note && (
                                  <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25 max-w-[180px] truncate" title={item.note}>
                                    <StickyNote className="w-2.5 h-2.5 shrink-0" />
                                    <span className="truncate">{item.note}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-3">
                            <div className="font-bold text-slate-800 dark:text-slate-100">{item.quantity} lot</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">@ ₺{item.buyPrice.toFixed(2)}</div>
                          </td>

                          <td className="py-3.5 px-3">
                            <div className="flex items-center gap-2">
                              <LiveSparkline
                                points={priceHistory[item.symbol]}
                                fallbackBase={item.buyPrice}
                                width={58}
                                height={20}
                              />
                              <span
                                className={`font-bold px-1.5 py-0.5 rounded inline-flex items-center gap-1 transition-colors duration-200 ${
                                  tickDir === 'up'
                                    ? 'text-emerald-500 bg-emerald-500/15'
                                    : tickDir === 'down'
                                      ? 'text-rose-500 bg-rose-500/15'
                                      : 'text-cyan-600 dark:text-cyan-400'
                                }`}
                              >
                                <span>₺{currentPrice.toFixed(2)}</span>
                                {tickDir === 'up' && <span className="text-[10px]">▲</span>}
                                {tickDir === 'down' && <span className="text-[10px]">▼</span>}
                              </span>
                              <input
                                type="number"
                                step="0.01"
                                placeholder="Manuel"
                                value={item.manualLivePrice ?? ''}
                                onChange={(e) => handleManualPriceOverride(item.id, e.target.value)}
                                className="w-20 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-cyan-500"
                                title="İstersen manuel fiyat gir"
                              />
                            </div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{priceLabel}</div>
                          </td>

                          <td className="py-3.5 px-3">
                            <div className={`font-extrabold ${isProfit ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                              {isProfit ? '+' : ''}₺{pnl.toFixed(2)}
                            </div>
                            <div className={`text-xs font-semibold ${isProfit ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                              {isProfit ? '+' : ''}%{pnlPct}
                            </div>
                          </td>

                          <td className="py-3.5 px-3 text-xs space-y-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                                H: {item.targetPrice ? `₺${item.targetPrice.toFixed(2)}` : '-'}
                              </span>
                              <span className="text-slate-400">/</span>
                              <span className="text-rose-600 dark:text-rose-400 font-semibold">
                                S: {item.stopLoss ? `₺${item.stopLoss.toFixed(2)}` : '-'}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleEditHoldingLevels(item)}
                                className="p-1 rounded-md text-slate-400 hover:text-cyan-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                                title="Hedef ve Stop seviyelerini düzenle"
                              >
                                <Edit3 className="w-3 h-3" />
                              </button>
                            </div>

                            {alarm.hitTarget && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40">
                                <CheckCircle2 className="w-3 h-3" /> Hedefe Ulaştı!
                              </span>
                            )}
                            {alarm.hitStop && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-600 dark:text-rose-300 border border-rose-500/40">
                                <AlertTriangle className="w-3 h-3" /> Stop Seviyesinde!
                              </span>
                            )}
                            {alarm.nearTarget && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/40">
                                <BellRing className="w-3 h-3" /> Hedefe %{NEAR_THRESHOLD_PCT} Yakın
                              </span>
                            )}
                            {alarm.nearStop && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/40">
                                <BellRing className="w-3 h-3" /> Stopa %{NEAR_THRESHOLD_PCT} Yakın
                              </span>
                            )}
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handlePartialSell(item)}
                                className="px-2 py-1 rounded-lg text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 transition cursor-pointer inline-flex items-center gap-1"
                                title="Kısmi veya Tam Satış Yap"
                              >
                                <MinusCircle className="w-3.5 h-3.5" /> Sat
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteHolding(item.id, item.symbol)}
                                className="text-slate-400 hover:text-rose-500 transition p-1.5 cursor-pointer"
                                title="Pozisyonu Sil"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <section className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wider flex items-center gap-2 text-slate-800 dark:text-slate-100">
              <Calendar className="w-4 h-4 text-cyan-500" />
              {activePortfolio.name} — Tarihli Lot Alım Geçmişi ({filteredLotEntries.length} Kayıt)
            </h2>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              <button
                type="button"
                onClick={() => setLotHistoryFilter('ALL')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  lotHistoryFilter === 'ALL'
                    ? 'bg-cyan-500 text-white dark:text-slate-950'
                    : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400'
                }`}
              >
                Tümü
              </button>
              {holdings.map((h) => (
                <button
                  key={`lot-filter-${h.symbol}`}
                  type="button"
                  onClick={() => setLotHistoryFilter(h.symbol)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                    lotHistoryFilter === h.symbol
                      ? 'bg-cyan-500 text-white dark:text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {h.symbol}
                </button>
              ))}
            </div>
          </div>

          {filteredLotEntries.length === 0 ? (
            <div className="text-xs text-slate-500 dark:text-slate-400 py-5 text-center bg-slate-50 dark:bg-slate-950/50 rounded-xl">
              Henüz tarihli lot alım kaydı bulunmuyor.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/60">
                    <th className="py-2.5 px-3">Tarih</th>
                    <th className="py-2.5 px-3">Hisse</th>
                    <th className="py-2.5 px-3">Alınan Lot</th>
                    <th className="py-2.5 px-3">Alış Fiyatı</th>
                    <th className="py-2.5 px-3">Alım Tutarı</th>
                    <th className="py-2.5 px-3">Güncel K / Z</th>
                    <th className="py-2.5 px-3">Not</th>
                    <th className="py-2.5 px-3 text-right">Kayıt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/70">
                  {filteredLotEntries.map((entry) => {
                    const pos = entry.entryPnl >= 0;
                    const lotCost = entry.quantity * entry.buyPrice;
                    return (
                      <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-3 font-semibold text-cyan-600 dark:text-cyan-400">
                          {entry.date || '-'}
                        </td>
                        <td className="py-2.5 px-3 font-extrabold text-slate-900 dark:text-white">
                          <span className="inline-flex items-center gap-1.5">
                            <StockBadge symbol={entry.symbol} size="sm" />
                            <span>{entry.symbol}</span>
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-bold text-slate-800 dark:text-slate-100">
                          {entry.quantity} lot
                        </td>
                        <td className="py-2.5 px-3 text-slate-700 dark:text-slate-200">
                          ₺{entry.buyPrice.toFixed(2)}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-800 dark:text-slate-100">
                          ₺{lotCost.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                        <td className={`py-2.5 px-3 font-bold ${pos ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                          {pos ? '+' : ''}₺{entry.entryPnl.toFixed(2)} ({pos ? '+' : ''}%{entry.entryPnlPct.toFixed(2)})
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 max-w-[220px] truncate" title={entry.note || ''}>
                          {entry.note || <span className="text-slate-400">—</span>}
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteLotEntry(entry.holdingId, entry.id)}
                            className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer"
                            title="Bu alım kaydını sil"
                          >
                            <Trash2 className="w-3.5 h-3.5 inline" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
            <History className="w-3.5 h-3.5 text-cyan-500" /> {activePortfolio.name} — İşlem & Fiyat Güncelleme Günlüğü
          </h2>
          <div className="space-y-1.5 max-h-40 overflow-y-auto text-xs">
            {logs.map((log) => (
              <div key={log.id} className="flex items-center justify-between text-slate-700 dark:text-slate-300 py-1.5 border-b border-slate-100 dark:border-slate-800/60 last:border-none">
                <span>{log.text}</span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 shrink-0 ml-4">{log.time}</span>
              </div>
            ))}
          </div>
        </div>

      </main>

      <footer className="w-full px-6 pt-8 mt-6">
        <div className="bg-white/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 text-xs text-slate-600 dark:text-slate-400 space-y-2 shadow-sm">
          <div className="flex items-center gap-2 font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px]">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Yasal Uyarı & Veri Bilgilendirmesi (SPK)</span>
          </div>
          <p className="leading-relaxed">
            Burada yer alan yatırım bilgi, yorum, hesaplama ve veriler <strong>yatırım danışmanlığı kapsamında değildir</strong>. Yatırım danışmanlığı hizmeti; aracı kurumlar, portföy yönetim şirketleri, mevduat kabul etmeyen bankalar ile müşteri arasında imzalanacak yatırım danışmanlığı sözleşmesi çerçevesinde sunulmaktadır. Bu uygulama yalnızca kişisel portföy takibi ve bilgilendirme amacıyla hazırlanmıştır; elde edilen sonuçlara göre yatırım kararı verilmesi beklentilerinize uygun sonuçlar doğurmayabilir.
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            <strong>Veri Notu:</strong> Uygulamada gösterilen piyasa fiyatları üçüncü taraf açık veri kaynaklarından 15 dakikaya kadar gecikmeli çekilebilir veya anlık akış modunda simüle edilebilir. Veriler tarayıcı hafızasında (localStorage) saklanır; düzenli olarak JSON/CSV yedeği almanız önerilir.
          </p>
        </div>
      </footer>
    </div>
  );
}
