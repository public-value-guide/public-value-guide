// Per-locale UI chrome strings — everything on the page that is not the
// book's own prose: nav labels, breadcrumbs, picker labels, pagination,
// footer text.
//
// This exists because a reader who switches the language picker to, say,
// Welsh should not land on a topic written in Welsh surrounded by English
// navigation. Topic prose comes from the book's markdown (`#lib/server/book.js`);
// everything else comes from here, keyed by the same locale slugs as `LOCALES`
// in `#lib/book.js`.
//
// English variants (`en-gb`, `en-gb-oxendict`, `en-us`, `en-001`) differ only
// in spelling convention, matching the house style each variant uses for its
// topic prose (see `spec/index.md` §4 upstream). `cy-001` reuses `cy-gb`'s
// strings verbatim — the same decision the book repo made for topic prose,
// since the register difference between Welsh (Wales) and World Welsh is
// negligible for this formal content. `es-001` (World/neutral Spanish),
// `fr-001` (World/neutral French), `de-de` (German, Germany), `zh-cn`
// (Mainland China, Simplified script), `ar-001` (World/neutral Arabic),
// (Mainland China, Simplified script), `ar-eg` (World/neutral Arabic (Egypt)),
// (Mainland China, Simplified script), `ar-dz` (World/neutral Arabic (Algeria)),
// `hi-in` (Hindi, India), `ja-jp` (Japanese, Japan), `ru-ru` (Russian, Russia), and `ko-kr` (Korean, South Korea) each get their own
// `hi-in` (Hindi, India), `ja-jp` (Japanese, Japan), `ru-by` (Russian, Russia), and `ko-kr` (Korean, South Korea) each get their own
// strings, in the same neutral register their topic prose uses. `ar-001`
// strings, in the same neutral register their topic prose uses. `ar-eg`
// strings, in the same neutral register their topic prose uses. `ar-dz`
// needs no separate `dir`
// handling here — the Lily locale picker sets `dir="rtl"` on the document
// itself for any locale whose base language subtag is in its own RTL list,
// which already includes `ar` (see `isRtlLocale` in
// `@lilydesignsystem/svelte-locale-picker`).

export type UiStrings = {
  /** The site's own name, as shown in the header brand and used in page titles. */
  siteTitle: string;
  skipToContent: string;
  nav: { contents: string; glossary: string; index: string; source: string };
  breadcrumb: { home: string; contents: string };
  picker: {
    theme: string;
    locale: string;
    textSize: string;
    share: string;
    /** Accessible names for the header search: button, text field, ⏎ submit. */
    search: string;
    searchInput: string;
    searchSubmit: string;
  };
  share: {
    emailLink: string;
    shareOnLinkedIn: string;
    shareOnReddit: string;
    shareOnBluesky: string;
    shareOnMastodon: string;
    copyLink: string;
    copied: string;
    copyFailed: string;
  };
  contents: {
    pageTitle: string;
    lead: string;
    readingIn: (label: string) => string;
    frontMatter: string;
    part: (n: number) => string;
    reference: string;
  };
  topic: {
    topicEyebrow: (n: string) => string;
    paginationLabel: string;
    onThisPage: string;
    previous: string;
    next: string;
  };
  /** The header's link picker (home icon): its accessible name and the project links it lists. */
  links: { label: string; skills: string; llms: string; issues: string };
  /** The site search: its form on `/`, and the results page at `/?<query>`. */
  results: {
    label: string;
    heading: (query: string) => string;
    searching: string;
    none: (query: string) => string;
    browse: string;
    failed: string;
    count: (n: number, more: boolean) => string;
    button: string;
  };
  footer: {
    tagline: string;
    sourceAndContributions: string;
    builtWith: string;
    ledBy: string;
  };
};

const en: UiStrings = {
  siteTitle: 'Public Value Guide',
  skipToContent: 'Skip to main content',
  nav: { contents: 'Contents', glossary: 'Glossary', index: 'Index', source: 'Source' },
  breadcrumb: { home: 'Home', contents: 'Contents' },
  picker: { theme: 'Theme', locale: 'Language', textSize: 'Text size', share: 'Share',
    search: 'Search',
    searchInput: 'Search the guide',
    searchSubmit: 'Submit search'
  },
  share: {
    emailLink: 'Email Link',
    shareOnLinkedIn: 'Share on LinkedIn',
    shareOnReddit: 'Share on Reddit',
    shareOnBluesky: 'Share on Bluesky',
    shareOnMastodon: 'Share on Mastodon',
    copyLink: 'Copy Link',
    copied: 'Copied!',
    copyFailed: 'Copy failed — copy the address bar instead'
  },
  contents: {
    pageTitle: 'Contents',
    lead: 'Every topic is self-contained. Read straight through for a course in public value, or go directly to the topic that matches the decision in front of you.',
    readingIn: (label) => `Reading in ${label}. Switch language from the header picker.`,
    frontMatter: 'Front matter',
    part: (n) => `Part ${n}`,
    reference: 'Reference'
  },
  topic: {
    topicEyebrow: (n) => `Topic ${n}`,
    paginationLabel: 'Topic',
    onThisPage: 'On this page',
    previous: 'Previous',
    next: 'Next'
  },
  links: { label: 'Links', skills: 'AI skills', llms: 'For AI agents (llms.txt)', issues: 'Report an issue' },
  results: {
    label: 'Search results',
    heading: (q) => `Search: ${q}`,
    searching: 'Searching…',
    none: (q) => `No results for “${q}”.`,
    browse: 'Browse the contents',
    failed: 'The search index could not be loaded.',
    count: (n, more) => `${n}${more ? '+' : ''} result${n === 1 ? '' : 's'}`,
    button: 'Search'
  },
  footer: {
    tagline:
      'a practical handbook of best practices for creating public value in government and the social sector, worldwide in scope.',
    sourceAndContributions: 'Source and contributions:',
    builtWith: 'Built with the',
    ledBy: 'Led by'
  }
};

// en-us differs from en-gb only in spelling; none of this chrome text
// contains a British/American spelling divergence, so it is identical to
// `en`. Kept as its own entry, rather than aliased, so a future chrome string
// that does diverge (e.g. "-ize"/"-ise") has an obvious place to change.
const enUs: UiStrings = en;

const enGb: UiStrings = en;

const enGbOxendict: UiStrings = en;

const en001: UiStrings = en;

const cyGb: UiStrings = {
  siteTitle: 'Canllaw Gwerth Cyhoeddus',
  skipToContent: 'Neidio i’r prif gynnwys',
  nav: { contents: 'Cynnwys', glossary: 'Geirfa', index: 'Mynegai', source: 'Ffynhonnell' },
  breadcrumb: { home: 'Hafan', contents: 'Cynnwys' },
  picker: { theme: 'Thema', locale: 'Iaith', textSize: 'Maint testun', share: 'Rhannu',
    search: 'Chwilio',
    searchInput: 'Chwilio’r canllaw',
    searchSubmit: 'Cyflwyno’r chwiliad'
  },
  share: {
    emailLink: 'E-bostio’r Ddolen',
    shareOnLinkedIn: 'Rhannu ar LinkedIn',
    shareOnReddit: 'Rhannu ar Reddit',
    shareOnBluesky: 'Rhannu ar Bluesky',
    shareOnMastodon: 'Rhannu ar Mastodon',
    copyLink: 'Copïo’r Ddolen',
    copied: 'Wedi copïo!',
    copyFailed: 'Methodd y copïo — copïwch far y cyfeiriad yn lle hynny'
  },
  contents: {
    pageTitle: 'Cynnwys',
    lead: 'Mae pob pwnc yn hunangynhwysol. Darllenwch drwyddo am gwrs mewn gwerth cyhoeddus, neu ewch yn syth i’r pwnc sy’n cyfateb â’r penderfyniad o’ch blaen.',
    readingIn: (label) => `Yn darllen yn ${label}. Newidiwch iaith o’r dewisydd yn y pennawd.`,
    frontMatter: 'Deunydd blaen',
    part: (n) => `Rhan ${n}`,
    reference: 'Cyfeirnod'
  },
  topic: {
    topicEyebrow: (n) => `Pwnc ${n}`,
    paginationLabel: 'Pwnc',
    onThisPage: 'Ar y dudalen hon',
    previous: 'Blaenorol',
    next: 'Nesaf'
  },
  links: { label: 'Dolenni', skills: 'Sgiliau AI', llms: 'I asiantau AI (llms.txt)', issues: 'Adrodd ar broblem' },
  results: {
    label: 'Canlyniadau chwilio',
    heading: (q) => `Chwilio: ${q}`,
    searching: 'Yn chwilio…',
    none: (q) => `Dim canlyniadau ar gyfer “${q}”.`,
    browse: 'Pori’r cynnwys',
    failed: 'Nid oedd modd llwytho’r mynegai chwilio.',
    count: (n, more) => `${n}${more ? '+' : ''} canlyniad`,
    button: 'Chwilio'
  },
  footer: {
    tagline:
      'llawlyfr ymarferol o arferion gorau ar gyfer creu gwerth cyhoeddus mewn llywodraeth a’r sector cymdeithasol, byd-eang ei gwmpas.',
    sourceAndContributions: 'Ffynhonnell a chyfraniadau:',
    builtWith: 'Wedi’i adeiladu â’r',
    ledBy: 'Dan arweiniad'
  }
};

// cy-001 reuses cy-gb's chrome strings verbatim, matching the book repo's own
// decision to reuse cy-gb prose for cy-001 (see spec/index.md upstream).
const cy001: UiStrings = cyGb;

const es001: UiStrings = {
  siteTitle: 'Guía de Valor Público',
  skipToContent: 'Saltar al contenido principal',
  nav: { contents: 'Contenido', glossary: 'Glosario', index: 'Índice', source: 'Fuente' },
  breadcrumb: { home: 'Inicio', contents: 'Contenido' },
  picker: { theme: 'Tema', locale: 'Idioma', textSize: 'Tamaño del texto', share: 'Compartir',
    search: 'Buscar',
    searchInput: 'Buscar en la guía',
    searchSubmit: 'Enviar búsqueda'
  },
  share: {
    emailLink: 'Enviar enlace por correo',
    shareOnLinkedIn: 'Compartir en LinkedIn',
    shareOnReddit: 'Compartir en Reddit',
    shareOnBluesky: 'Compartir en Bluesky',
    shareOnMastodon: 'Compartir en Mastodon',
    copyLink: 'Copiar enlace',
    copied: '¡Copiado!',
    copyFailed: 'Error al copiar — copie la barra de direcciones en su lugar'
  },
  contents: {
    pageTitle: 'Contenido',
    lead: 'Cada tema es autónomo. Léalo de principio a fin como un curso sobre valor público, o vaya directamente al tema que corresponda a la decisión que tiene ante usted.',
    readingIn: (label) => `Leyendo en ${label}. Cambie de idioma desde el selector del encabezado.`,
    frontMatter: 'Preliminares',
    part: (n) => `Parte ${n}`,
    reference: 'Referencia'
  },
  topic: {
    topicEyebrow: (n) => `Tema ${n}`,
    paginationLabel: 'Tema',
    onThisPage: 'En esta página',
    previous: 'Anterior',
    next: 'Siguiente'
  },
  links: { label: 'Enlaces', skills: 'Habilidades de IA', llms: 'Para agentes de IA (llms.txt)', issues: 'Informar de un problema' },
  results: {
    label: 'Resultados de búsqueda',
    heading: (q) => `Búsqueda: ${q}`,
    searching: 'Buscando…',
    none: (q) => `Sin resultados para “${q}”.`,
    browse: 'Explorar el contenido',
    failed: 'No se pudo cargar el índice de búsqueda.',
    count: (n, more) => `${n}${more ? '+' : ''} resultado${n === 1 ? '' : 's'}`,
    button: 'Buscar'
  },
  footer: {
    tagline:
      'un manual práctico de buenas prácticas para crear valor público en el gobierno y el sector social, de alcance mundial.',
    sourceAndContributions: 'Fuente y contribuciones:',
    builtWith: 'Creado con el',
    ledBy: 'Dirigido por'
  }
};

const fr001: UiStrings = {
  siteTitle: 'Guide de la Valeur Publique',
  skipToContent: 'Passer au contenu principal',
  nav: { contents: 'Contenu', glossary: 'Glossaire', index: 'Index', source: 'Source' },
  breadcrumb: { home: 'Accueil', contents: 'Contenu' },
  picker: { theme: 'Thème', locale: 'Langue', textSize: 'Taille du texte', share: 'Partager',
    search: 'Rechercher',
    searchInput: 'Rechercher dans le guide',
    searchSubmit: 'Lancer la recherche'
  },
  share: {
    emailLink: 'Envoyer le lien par courriel',
    shareOnLinkedIn: 'Partager sur LinkedIn',
    shareOnReddit: 'Partager sur Reddit',
    shareOnBluesky: 'Partager sur Bluesky',
    shareOnMastodon: 'Partager sur Mastodon',
    copyLink: 'Copier le lien',
    copied: 'Copié !',
    copyFailed: 'Échec de la copie — copiez plutôt la barre d’adresse'
  },
  contents: {
    pageTitle: 'Contenu',
    lead: 'Chaque thème est autonome. Lisez-le d’un bout à l’autre comme un cours sur la valeur publique, ou allez directement au thème qui correspond à la décision qui vous occupe.',
    readingIn: (label) => `Lecture en ${label}. Changez de langue depuis le sélecteur d’en-tête.`,
    frontMatter: 'Matière liminaire',
    part: (n) => `Partie ${n}`,
    reference: 'Référence'
  },
  topic: {
    topicEyebrow: (n) => `Thème ${n}`,
    paginationLabel: 'Thème',
    onThisPage: 'Sur cette page',
    previous: 'Précédent',
    next: 'Suivant'
  },
  links: { label: 'Liens', skills: 'Compétences IA', llms: 'Pour les agents IA (llms.txt)', issues: 'Signaler un problème' },
  results: {
    label: 'Résultats de recherche',
    heading: (q) => `Recherche : ${q}`,
    searching: 'Recherche en cours…',
    none: (q) => `Aucun résultat pour « ${q} ».`,
    browse: 'Parcourir le contenu',
    failed: 'Impossible de charger l’index de recherche.',
    count: (n, more) => `${n}${more ? '+' : ''} résultat${n === 1 ? '' : 's'}`,
    button: 'Rechercher'
  },
  footer: {
    tagline:
      'un guide pratique des meilleures pratiques pour créer de la valeur publique dans le gouvernement et le secteur social, de portée mondiale.',
    sourceAndContributions: 'Source et contributions :',
    builtWith: 'Construit avec le',
    ledBy: 'Dirigé par'
  }
};

const deDe: UiStrings = {
  siteTitle: 'Leitfaden für öffentlichen Wert',
  skipToContent: 'Zum Hauptinhalt springen',
  nav: { contents: 'Inhalt', glossary: 'Glossar', index: 'Index', source: 'Quelle' },
  breadcrumb: { home: 'Start', contents: 'Inhalt' },
  picker: { theme: 'Thema', locale: 'Sprache', textSize: 'Textgröße', share: 'Teilen',
    search: 'Suche',
    searchInput: 'Im Leitfaden suchen',
    searchSubmit: 'Suche absenden'
  },
  share: {
    emailLink: 'Link per E-Mail senden',
    shareOnLinkedIn: 'Auf LinkedIn teilen',
    shareOnReddit: 'Auf Reddit teilen',
    shareOnBluesky: 'Auf Bluesky teilen',
    shareOnMastodon: 'Auf Mastodon teilen',
    copyLink: 'Link kopieren',
    copied: 'Kopiert!',
    copyFailed: 'Kopieren fehlgeschlagen — kopieren Sie stattdessen die Adressleiste'
  },
  contents: {
    pageTitle: 'Inhalt',
    lead: 'Jedes Thema ist eigenständig. Lesen Sie durchgehend für einen Kurs zu öffentlichem Wert, oder gehen Sie direkt zum Thema, das zur vor Ihnen liegenden Entscheidung passt.',
    readingIn: (label) => `Sie lesen auf ${label}. Sprache über die Kopfzeilenauswahl wechseln.`,
    frontMatter: 'Einleitende Seiten',
    part: (n) => `Teil ${n}`,
    reference: 'Referenz'
  },
  topic: {
    topicEyebrow: (n) => `Thema ${n}`,
    paginationLabel: 'Thema',
    onThisPage: 'Auf dieser Seite',
    previous: 'Zurück',
    next: 'Weiter'
  },
  links: { label: 'Links', skills: 'KI-Skills', llms: 'Für KI-Agenten (llms.txt)', issues: 'Problem melden' },
  results: {
    label: 'Suchergebnisse',
    heading: (q) => `Suche: ${q}`,
    searching: 'Suche läuft…',
    none: (q) => `Keine Ergebnisse für „${q}“.`,
    browse: 'Zum Inhaltsverzeichnis',
    failed: 'Der Suchindex konnte nicht geladen werden.',
    count: (n, more) => `${n}${more ? '+' : ''} Ergebnis${n === 1 ? '' : 'se'}`,
    button: 'Suchen'
  },
  footer: {
    tagline:
      'ein praktischer Leitfaden bewährter Praktiken zur Schaffung öffentlichen Wertes in Regierung und sozialem Sektor, weltweit angelegt.',
    sourceAndContributions: 'Quelle und Beiträge:',
    builtWith: 'Erstellt mit dem',
    ledBy: 'Geleitet von'
  }
};

const zhCn: UiStrings = {
  siteTitle: '公共价值指南',
  skipToContent: '跳转到主要内容',
  nav: { contents: '目录', glossary: '术语表', index: '索引', source: '源代码' },
  breadcrumb: { home: '首页', contents: '目录' },
  picker: { theme: '主题', locale: '语言', textSize: '字体大小', share: '分享',
    search: '搜索',
    searchInput: '在指南中搜索',
    searchSubmit: '提交搜索'
  },
  share: {
    emailLink: '通过电子邮件发送链接',
    shareOnLinkedIn: '分享到 LinkedIn',
    shareOnReddit: '分享到 Reddit',
    shareOnBluesky: '分享到 Bluesky',
    shareOnMastodon: '分享到 Mastodon',
    copyLink: '复制链接',
    copied: '已复制!',
    copyFailed: '复制失败——请改为复制地址栏内容'
  },
  contents: {
    pageTitle: '目录',
    lead: '每个主题都是独立完整的。可以从头到尾通读,作为一门关于公共价值的课程,也可以直接跳转到与你眼下的决策相匹配的那个主题。',
    readingIn: (label) => `正在以${label}阅读。可从页眉的选择器切换语言。`,
    frontMatter: '前言部分',
    part: (n) => `第 ${n} 部分`,
    reference: '参考资料'
  },
  topic: {
    topicEyebrow: (n) => `主题${n}`,
    paginationLabel: '主题',
    onThisPage: '本页内容',
    previous: '上一章',
    next: '下一章'
  },
  links: { label: '链接', skills: 'AI 技能', llms: '面向 AI 代理(llms.txt)', issues: '报告问题' },
  results: {
    label: '搜索结果',
    heading: (q) => `搜索:${q}`,
    searching: '正在搜索…',
    none: (q) => `没有找到“${q}”的结果。`,
    browse: '浏览目录',
    failed: '无法加载搜索索引。',
    count: (n, more) => `${n}${more ? '+' : ''} 条结果`,
    button: '搜索'
  },
  footer: {
    tagline: '一部面向全球的、关于在政府与社会部门中创造公共价值的最佳实践实用手册。',
    sourceAndContributions: '源代码与贡献:',
    builtWith: '构建工具:',
    ledBy: '负责人:'
  }
};

const zhTw: UiStrings = {
  siteTitle: '公共價值指南',
  skipToContent: '跳轉到主要內容',
  nav: { contents: '目錄', glossary: '術語表', index: '索引', source: '原始碼' },
  breadcrumb: { home: '首頁', contents: '目錄' },
  picker: { theme: '主題', locale: '語言', textSize: '字型大小', share: '分享',
    search: '搜尋',
    searchInput: '在指南中搜尋',
    searchSubmit: '提交搜尋'
  },
  share: {
    emailLink: '透過電子郵件傳送連結',
    shareOnLinkedIn: '分享到 LinkedIn',
    shareOnReddit: '分享到 Reddit',
    shareOnBluesky: '分享到 Bluesky',
    shareOnMastodon: '分享到 Mastodon',
    copyLink: '複製連結',
    copied: '已複製!',
    copyFailed: '複製失敗——請改為複製位址列內容'
  },
  contents: {
    pageTitle: '目錄',
    lead: '每個主題都是獨立完整的。可以從頭到尾通讀,作為一門關於公共價值的課程,也可以直接跳轉到與你眼下的決策相匹配的那個主題。',
    readingIn: (label) => `正在以${label}閱讀。可從頁首的選擇器切換語言。`,
    frontMatter: '前言部分',
    part: (n) => `第 ${n} 部分`,
    reference: '參考資料'
  },
  topic: {
    topicEyebrow: (n) => `主題${n}`,
    paginationLabel: '主題',
    onThisPage: '本頁內容',
    previous: '上一章',
    next: '下一章'
  },
  links: { label: '連結', skills: 'AI 技能', llms: '面向 AI 代理(llms.txt)', issues: '報告問題' },
  results: {
    label: '搜尋結果',
    heading: (q) => `搜尋:${q}`,
    searching: '正在搜尋…',
    none: (q) => `沒有找到“${q}”的結果。`,
    browse: '瀏覽目錄',
    failed: '無法載入搜尋索引。',
    count: (n, more) => `${n}${more ? '+' : ''} 條結果`,
    button: '搜尋'
  },
  footer: {
    tagline: '一部面向全球的、關於在政府與社會部門中創造公共價值的最佳實踐實用手冊。',
    sourceAndContributions: '原始碼與貢獻:',
    builtWith: '構建工具:',
    ledBy: '負責人:'
  }
};

const ar001: UiStrings = {
  siteTitle: 'دليل القيمة العامة',
  skipToContent: 'الانتقال إلى المحتوى الرئيسي',
  nav: { contents: 'المحتويات', glossary: 'المسرد', index: 'الفهرس', source: 'المصدر' },
  breadcrumb: { home: 'الرئيسية', contents: 'المحتويات' },
  picker: { theme: 'السمة', locale: 'اللغة', textSize: 'حجم النص', share: 'مشاركة',
    search: 'بحث',
    searchInput: 'ابحث في الدليل',
    searchSubmit: 'إرسال البحث'
  },
  share: {
    emailLink: 'إرسال الرابط بالبريد الإلكتروني',
    shareOnLinkedIn: 'مشاركة على LinkedIn',
    shareOnReddit: 'مشاركة على Reddit',
    shareOnBluesky: 'مشاركة على Bluesky',
    shareOnMastodon: 'مشاركة على Mastodon',
    copyLink: 'نسخ الرابط',
    copied: 'تم النسخ!',
    copyFailed: 'فشل النسخ — يُرجى نسخ شريط العنوان بدلًا من ذلك'
  },
  contents: {
    pageTitle: 'المحتويات',
    lead: 'كل موضوع قائم بذاته. اقرأ الكتاب من البداية إلى النهاية كدورة في القيمة العامة، أو انتقل مباشرة إلى الموضوع الذي يناسب القرار الذي أمامك.',
    readingIn: (label) => `تقرأ الآن بـ${label}. غيّر اللغة من منتقي الترويسة.`,
    frontMatter: 'المادة الاستهلالية',
    part: (n) => `الجزء ${n}`,
    reference: 'مرجع'
  },
  topic: {
    topicEyebrow: (n) => `الموضوع ${n}`,
    paginationLabel: 'الموضوع',
    onThisPage: 'في هذه الصفحة',
    previous: 'السابق',
    next: 'التالي'
  },
  links: { label: 'روابط', skills: 'مهارات الذكاء الاصطناعي', llms: 'لوكلاء الذكاء الاصطناعي (llms.txt)', issues: 'الإبلاغ عن مشكلة' },
  results: {
    label: 'نتائج البحث',
    heading: (q) => `بحث: ${q}`,
    searching: 'جارٍ البحث…',
    none: (q) => `لا توجد نتائج لـ «${q}».`,
    browse: 'تصفّح المحتويات',
    failed: 'تعذّر تحميل فهرس البحث.',
    count: (n, more) => `${n}${more ? '+' : ''} نتيجة`,
    button: 'بحث'
  },
  footer: {
    tagline:
      'دليل عملي لأفضل الممارسات في خلق القيمة العامة داخل الحكومة والقطاع الاجتماعي، بنطاق عالمي.',
    sourceAndContributions: 'المصدر والمساهمات:',
    builtWith: 'بُني باستخدام',
    ledBy: 'بقيادة'
  }
};

const hiIn: UiStrings = {
  siteTitle: 'लोक मूल्य मार्गदर्शिका',
  skipToContent: 'मुख्य सामग्री पर जाएँ',
  nav: { contents: 'विषय-सूची', glossary: 'शब्दावली', index: 'अनुक्रमणिका', source: 'स्रोत' },
  breadcrumb: { home: 'मुखपृष्ठ', contents: 'विषय-सूची' },
  picker: { theme: 'थीम', locale: 'भाषा', textSize: 'पाठ का आकार', share: 'साझा करें',
    search: 'खोजें',
    searchInput: 'मार्गदर्शिका में खोजें',
    searchSubmit: 'खोज सबमिट करें'
  },
  share: {
    emailLink: 'ईमेल लिंक',
    shareOnLinkedIn: 'LinkedIn पर साझा करें',
    shareOnReddit: 'Reddit पर साझा करें',
    shareOnBluesky: 'Bluesky पर साझा करें',
    shareOnMastodon: 'Mastodon पर साझा करें',
    copyLink: 'लिंक कॉपी करें',
    copied: 'कॉपी हो गया!',
    copyFailed: 'कॉपी विफल — इसके बजाय पता बार से कॉपी करें'
  },
  contents: {
    pageTitle: 'विषय-सूची',
    lead: 'हर विषय स्वयं में पूर्ण है। लोक मूल्य पर एक पाठ्यक्रम के रूप में शुरू से अंत तक पढ़ें, या सीधे उस विषय पर जाएँ जो आपके सामने के निर्णय से मेल खाता है।',
    readingIn: (label) => `${label} में पढ़ रहे हैं। शीर्षलेख के चयनकर्ता से भाषा बदलें।`,
    frontMatter: 'प्रारंभिक सामग्री',
    part: (n) => `भाग ${n}`,
    reference: 'संदर्भ'
  },
  topic: {
    topicEyebrow: (n) => `विषय ${n}`,
    paginationLabel: 'विषय',
    onThisPage: 'इस पृष्ठ पर',
    previous: 'पिछला',
    next: 'अगला'
  },
  links: { label: 'लिंक', skills: 'एआई कौशल', llms: 'एआई एजेंटों के लिए (llms.txt)', issues: 'समस्या की रिपोर्ट करें' },
  results: {
    label: 'खोज परिणाम',
    heading: (q) => `खोज: ${q}`,
    searching: 'खोज रहे हैं…',
    none: (q) => `“${q}” के लिए कोई परिणाम नहीं मिला।`,
    browse: 'विषय-सूची देखें',
    failed: 'खोज सूचकांक लोड नहीं हो सका।',
    count: (n, more) => `${n}${more ? '+' : ''} परिणाम`,
    button: 'खोजें'
  },
  footer: {
    tagline:
      'सरकार और सामाजिक क्षेत्र में लोक मूल्य बनाने के लिए श्रेष्ठ व्यवहारों की एक व्यावहारिक पुस्तिका, विश्वव्यापी दायरे में।',
    sourceAndContributions: 'स्रोत और योगदान:',
    builtWith: 'इसके साथ बनाया गया',
    ledBy: 'नेतृत्व:'
  }
};

const jaJp: UiStrings = {
  siteTitle: '公共価値ガイド',
  skipToContent: 'メインコンテンツへスキップ',
  nav: { contents: '目次', glossary: '用語集', index: '索引', source: 'ソース' },
  breadcrumb: { home: 'ホーム', contents: '目次' },
  picker: { theme: 'テーマ', locale: '言語', textSize: '文字サイズ', share: '共有',
    search: '検索',
    searchInput: 'ガイド内を検索',
    searchSubmit: '検索を実行'
  },
  share: {
    emailLink: 'リンクをメールで送る',
    shareOnLinkedIn: 'LinkedInで共有',
    shareOnReddit: 'Redditで共有',
    shareOnBluesky: 'Blueskyで共有',
    shareOnMastodon: 'Mastodonで共有',
    copyLink: 'リンクをコピー',
    copied: 'コピーしました!',
    copyFailed: 'コピーに失敗しました — 代わりにアドレスバーからコピーしてください'
  },
  contents: {
    pageTitle: '目次',
    lead: '各トピックは独立して読めます。公共価値についての講座として最初から通読するか、目の前の決定に対応するトピックに直接進んでください。',
    readingIn: (label) => `${label}で読んでいます。ヘッダーの選択メニューから言語を切り替えられます。`,
    frontMatter: '前付け',
    part: (n) => `第${n}部`,
    reference: '参考資料'
  },
  topic: {
    topicEyebrow: (n) => `トピック${n}`,
    paginationLabel: 'トピック',
    onThisPage: 'このページの内容',
    previous: '前へ',
    next: '次へ'
  },
  links: { label: 'リンク', skills: 'AIスキル', llms: 'AIエージェント向け(llms.txt)', issues: '問題を報告' },
  results: {
    label: '検索結果',
    heading: (q) => `検索: ${q}`,
    searching: '検索中…',
    none: (q) => `「${q}」の結果はありません。`,
    browse: '目次を見る',
    failed: '検索インデックスを読み込めませんでした。',
    count: (n, more) => `${n}${more ? '+' : ''}件の結果`,
    button: '検索'
  },
  footer: {
    tagline:
      '政府と社会セクターにおける公共価値の創出のための実践的なベストプラクティスの手引き。世界規模を範囲とする。',
    sourceAndContributions: 'ソースと貢献:',
    builtWith: '構築に使用:',
    ledBy: '主導:'
  }
};

const ruRu: UiStrings = {
  siteTitle: 'Руководство по общественной ценности',
  skipToContent: 'Перейти к основному содержимому',
  nav: { contents: 'Содержание', glossary: 'Глоссарий', index: 'Указатель', source: 'Исходный код' },
  breadcrumb: { home: 'Главная', contents: 'Содержание' },
  picker: { theme: 'Тема', locale: 'Язык', textSize: 'Размер текста', share: 'Поделиться',
    search: 'Поиск',
    searchInput: 'Поиск по руководству',
    searchSubmit: 'Выполнить поиск'
  },
  share: {
    emailLink: 'Отправить ссылку по почте',
    shareOnLinkedIn: 'Поделиться в LinkedIn',
    shareOnReddit: 'Поделиться в Reddit',
    shareOnBluesky: 'Поделиться в Bluesky',
    shareOnMastodon: 'Поделиться в Mastodon',
    copyLink: 'Скопировать ссылку',
    copied: 'Скопировано!',
    copyFailed: 'Не удалось скопировать — скопируйте адрес из адресной строки'
  },
  contents: {
    pageTitle: 'Содержание',
    lead: 'Каждая тема самостоятельна. Читайте подряд, как курс по общественной ценности, или переходите сразу к теме, соответствующей решению, которое стоит перед вами.',
    readingIn: (label) => `Вы читаете на языке: ${label}. Язык можно сменить в переключателе в шапке сайта.`,
    frontMatter: 'Вступительные материалы',
    part: (n) => `Часть ${n}`,
    reference: 'Справочные материалы'
  },
  topic: {
    topicEyebrow: (n) => `Тема ${n}`,
    paginationLabel: 'Тема',
    onThisPage: 'На этой странице',
    previous: 'Назад',
    next: 'Далее'
  },
  links: { label: 'Ссылки', skills: 'Навыки ИИ', llms: 'Для ИИ-агентов (llms.txt)', issues: 'Сообщить о проблеме' },
  results: {
    label: 'Результаты поиска',
    heading: (q) => `Поиск: ${q}`,
    searching: 'Идёт поиск…',
    none: (q) => `По запросу «${q}» ничего не найдено.`,
    browse: 'Открыть содержание',
    failed: 'Не удалось загрузить поисковый индекс.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n % 10 === 1 && n % 100 !== 11 ? 'результат' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'результата' : 'результатов'}`,
    button: 'Найти'
  },
  footer: {
    tagline:
      'практическое руководство по лучшим практикам создания общественной ценности в государственном и социальном секторах, мировое по охвату.',
    sourceAndContributions: 'Исходный код и участие:',
    builtWith: 'Создано с помощью',
    ledBy: 'Руководитель проекта:'
  }
};

const swTz: UiStrings = {
  siteTitle: 'Mwongozo wa Thamani ya Umma',
  skipToContent: 'Ruka hadi maudhui makuu',
  nav: { contents: 'Yaliyomo', glossary: 'Kamusi ya istilahi', index: 'Faharasa', source: 'Chanzo' },
  breadcrumb: { home: 'Mwanzo', contents: 'Yaliyomo' },
  picker: { theme: 'Mandhari', locale: 'Lugha', textSize: 'Ukubwa wa maandishi', share: 'Shiriki',
    search: 'Tafuta',
    searchInput: 'Tafuta katika mwongozo',
    searchSubmit: 'Wasilisha utafutaji'
  },
  share: {
    emailLink: 'Tuma kiungo kwa barua pepe',
    shareOnLinkedIn: 'Shiriki kwenye LinkedIn',
    shareOnReddit: 'Shiriki kwenye Reddit',
    shareOnBluesky: 'Shiriki kwenye Bluesky',
    shareOnMastodon: 'Shiriki kwenye Mastodon',
    copyLink: 'Nakili kiungo',
    copied: 'Imenakiliwa!',
    copyFailed: 'Kunakili kumeshindwa — nakili anwani kutoka upau wa anwani'
  },
  contents: {
    pageTitle: 'Yaliyomo',
    lead: 'Kila mada inajitosheleza. Soma moja kwa moja kama kozi ya thamani ya umma, au nenda moja kwa moja kwenye mada inayolingana na uamuzi ulio mbele yako.',
    readingIn: (label) => `Unasoma kwa ${label}. Badilisha lugha kupitia kichagua lugha kilicho juu ya ukurasa.`,
    frontMatter: 'Sehemu ya utangulizi',
    part: (n) => `Sehemu ya ${n}`,
    reference: 'Marejeleo'
  },
  topic: {
    topicEyebrow: (n) => `Mada ${n}`,
    paginationLabel: 'Mada',
    onThisPage: 'Katika ukurasa huu',
    previous: 'Iliyotangulia',
    next: 'Inayofuata'
  },
  links: { label: 'Viungo', skills: 'Ujuzi wa AI', llms: 'Kwa mawakala wa AI (llms.txt)', issues: 'Ripoti tatizo' },
  results: {
    label: 'Matokeo ya utafutaji',
    heading: (q) => `Utafutaji: ${q}`,
    searching: 'Inatafuta…',
    none: (q) => `Hakuna matokeo ya “${q}”.`,
    browse: 'Vinjari yaliyomo',
    failed: 'Faharasa ya utafutaji haikuweza kupakiwa.',
    count: (n, more) => `Matokeo ${n}${more ? '+' : ''}`,
    button: 'Tafuta'
  },
  footer: {
    tagline:
      'mwongozo wa vitendo wa mazoea bora ya kuunda thamani ya umma serikalini na katika sekta ya kijamii, wenye wigo wa ulimwengu mzima.',
    sourceAndContributions: 'Chanzo na michango:',
    builtWith: 'Imejengwa kwa kutumia',
    ledBy: 'Inaongozwa na'
  }
};

const koKr: UiStrings = {
  siteTitle: '공공가치 가이드',
  skipToContent: '본문으로 건너뛰기',
  nav: { contents: '목차', glossary: '용어집', index: '색인', source: '소스' },
  breadcrumb: { home: '홈', contents: '목차' },
  picker: { theme: '테마', locale: '언어', textSize: '글자 크기', share: '공유',
    search: '검색',
    searchInput: '가이드 검색',
    searchSubmit: '검색 실행'
  },
  share: {
    emailLink: '링크를 이메일로 보내기',
    shareOnLinkedIn: 'LinkedIn에 공유',
    shareOnReddit: 'Reddit에 공유',
    shareOnBluesky: 'Bluesky에 공유',
    shareOnMastodon: 'Mastodon에 공유',
    copyLink: '링크 복사',
    copied: '복사했다!',
    copyFailed: '복사하지 못했다 — 주소 표시줄에서 주소를 복사하라'
  },
  contents: {
    pageTitle: '목차',
    lead: '각 주제는 독립적으로 완결된다. 공공가치 강좌처럼 처음부터 끝까지 읽어도 되고, 지금 마주한 결정에 맞는 주제로 곧바로 가도 된다.',
    readingIn: (label) => `읽는 언어: ${label}. 사이트 머리글의 언어 선택기에서 바꿀 수 있다.`,
    frontMatter: '앞부분',
    part: (n) => `제${n}부`,
    reference: '참고 자료'
  },
  topic: {
    topicEyebrow: (n) => `주제 ${n}`,
    paginationLabel: '주제',
    onThisPage: '이 페이지의 내용',
    previous: '이전',
    next: '다음'
  },
  links: { label: '링크', skills: 'AI 스킬', llms: 'AI 에이전트용(llms.txt)', issues: '문제 신고' },
  results: {
    label: '검색 결과',
    heading: (q) => `검색: ${q}`,
    searching: '검색 중…',
    none: (q) => `“${q}”에 대한 결과가 없다.`,
    browse: '목차 보기',
    failed: '검색 색인을 불러오지 못했다.',
    count: (n, more) => `결과 ${n}${more ? '+' : ''}건`,
    button: '검색'
  },
  footer: {
    tagline: '정부와 사회 부문에서 공공가치를 창출하기 위한 모범 사례를 담은 실용 안내서이며, 범위는 전 세계이다.',
    sourceAndContributions: '소스와 기여:',
    builtWith: '제작 도구:',
    ledBy: '프로젝트 책임자:'
  }
};

const svSe: UiStrings = {
  siteTitle: 'Handledning i offentligt värde',
  skipToContent: 'Hoppa till huvudinnehållet',
  nav: { contents: 'Innehåll', glossary: 'Ordlista', index: 'Register', source: 'Källa' },
  breadcrumb: { home: 'Hem', contents: 'Innehåll' },
  picker: { theme: 'Tema', locale: 'Språk', textSize: 'Textstorlek', share: 'Dela',
    search: 'Sök',
    searchInput: 'Sök i handledningen',
    searchSubmit: 'Skicka sökning'
  },
  share: {
    emailLink: 'Skicka länken med e-post',
    shareOnLinkedIn: 'Dela på LinkedIn',
    shareOnReddit: 'Dela på Reddit',
    shareOnBluesky: 'Dela på Bluesky',
    shareOnMastodon: 'Dela på Mastodon',
    copyLink: 'Kopiera länk',
    copied: 'Kopierat!',
    copyFailed: 'Det gick inte att kopiera – kopiera adressen från adressfältet i stället'
  },
  contents: {
    pageTitle: 'Innehåll',
    lead: 'Varje ämne är fristående. Läs rakt igenom för en kurs i offentligt värde, eller gå direkt till det ämne som motsvarar beslutet du står inför.',
    readingIn: (label) => `Du läser på ${label}. Byt språk med språkväljaren i sidhuvudet.`,
    frontMatter: 'Inledning',
    part: (n) => `Del ${n}`,
    reference: 'Referens'
  },
  topic: {
    topicEyebrow: (n) => `Ämne ${n}`,
    paginationLabel: 'Ämne',
    onThisPage: 'På den här sidan',
    previous: 'Föregående',
    next: 'Nästa'
  },
  links: { label: 'Länkar', skills: 'AI-färdigheter', llms: 'För AI-agenter (llms.txt)', issues: 'Rapportera ett problem' },
  results: {
    label: 'Sökresultat',
    heading: (q) => `Sökning: ${q}`,
    searching: 'Söker…',
    none: (q) => `Inga resultat för ”${q}”.`,
    browse: 'Bläddra i innehållet',
    failed: 'Sökindexet kunde inte läsas in.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'resultat' : 'resultat'}`,
    button: 'Sök'
  },
  footer: {
    tagline:
      'en praktisk handbok med bästa praxis för att skapa offentligt värde inom staten och den sociala sektorn, med global räckvidd.',
    sourceAndContributions: 'Källa och bidrag:',
    builtWith: 'Byggd med',
    ledBy: 'Ledd av'
  }
};

const nlNl: UiStrings = {
  siteTitle: 'Gids publieke waarde',
  skipToContent: 'Ga naar de hoofdinhoud',
  nav: { contents: 'Inhoud', glossary: 'Woordenlijst', index: 'Register', source: 'Bron' },
  breadcrumb: { home: 'Home', contents: 'Inhoud' },
  picker: { theme: 'Thema', locale: 'Taal', textSize: 'Tekstgrootte', share: 'Delen',
    search: 'Zoeken',
    searchInput: 'Zoek in de gids',
    searchSubmit: 'Zoekopdracht verzenden'
  },
  share: {
    emailLink: 'Link per e-mail versturen',
    shareOnLinkedIn: 'Delen op LinkedIn',
    shareOnReddit: 'Delen op Reddit',
    shareOnBluesky: 'Delen op Bluesky',
    shareOnMastodon: 'Delen op Mastodon',
    copyLink: 'Link kopiëren',
    copied: 'Gekopieerd!',
    copyFailed: 'Kopiëren is niet gelukt – kopieer het adres in plaats daarvan uit de adresbalk'
  },
  contents: {
    pageTitle: 'Inhoud',
    lead: 'Elk onderwerp is zelfstandig. Lees het geheel van voor naar achter voor een cursus publieke waarde, of ga rechtstreeks naar het onderwerp dat past bij de beslissing waar u voor staat.',
    readingIn: (label) => `U leest in ${label}. Wissel van taal met de taalkeuze in de paginakop.`,
    frontMatter: 'Voorwerk',
    part: (n) => `Deel ${n}`,
    reference: 'Naslag'
  },
  topic: {
    topicEyebrow: (n) => `Onderwerp ${n}`,
    paginationLabel: 'Onderwerp',
    onThisPage: 'Op deze pagina',
    previous: 'Vorige',
    next: 'Volgende'
  },
  links: { label: 'Links', skills: 'AI-vaardigheden', llms: 'Voor AI-agenten (llms.txt)', issues: 'Een probleem melden' },
  results: {
    label: 'Zoekresultaten',
    heading: (q) => `Zoeken: ${q}`,
    searching: 'Bezig met zoeken…',
    none: (q) => `Geen resultaten voor „${q}”.`,
    browse: 'Door de inhoud bladeren',
    failed: 'De zoekindex kon niet worden geladen.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'resultaat' : 'resultaten'}`,
    button: 'Zoeken'
  },
  footer: {
    tagline:
      'een praktisch handboek met beste praktijken voor het creëren van publieke waarde bij de overheid en in de sociale sector, met wereldwijd bereik.',
    sourceAndContributions: 'Bron en bijdragen:',
    builtWith: 'Gebouwd met',
    ledBy: 'Geleid door'
  }
};

const isIs: UiStrings = {
  siteTitle: 'Handbók um almannavirði',
  skipToContent: 'Fara beint í aðalefni',
  nav: { contents: 'Efnisyfirlit', glossary: 'Orðalisti', index: 'Atriðisorðaskrá', source: 'Heimild' },
  breadcrumb: { home: 'Heim', contents: 'Efnisyfirlit' },
  picker: { theme: 'Þema', locale: 'Tungumál', textSize: 'Textastærð', share: 'Deila',
    search: 'Leita',
    searchInput: 'Leita í handbókinni',
    searchSubmit: 'Senda leit'
  },
  share: {
    emailLink: 'Senda tengil í tölvupósti',
    shareOnLinkedIn: 'Deila á LinkedIn',
    shareOnReddit: 'Deila á Reddit',
    shareOnBluesky: 'Deila á Bluesky',
    shareOnMastodon: 'Deila á Mastodon',
    copyLink: 'Afrita tengil',
    copied: 'Afritað!',
    copyFailed: 'Afritun mistókst – afritaðu vistfangið úr veffangastikunni í staðinn'
  },
  contents: {
    pageTitle: 'Efnisyfirlit',
    lead: 'Hvert viðfangsefni stendur sjálfstætt. Lestu allt frá upphafi til enda sem námskeið í almannavirði, eða farðu beint í viðfangsefnið sem á við ákvörðunina sem þú stendur frammi fyrir.',
    readingIn: (label) => `Þú ert að lesa á ${label}. Skiptu um tungumál með tungumálavalinu í haus síðunnar.`,
    frontMatter: 'Inngangur',
    part: (n) => `${n}. hluti`,
    reference: 'Uppflettiefni'
  },
  topic: {
    topicEyebrow: (n) => `Viðfangsefni ${n}`,
    paginationLabel: 'Viðfangsefni',
    onThisPage: 'Á þessari síðu',
    previous: 'Fyrra',
    next: 'Næsta'
  },
  links: { label: 'Tenglar', skills: 'Gervigreindarfærni', llms: 'Fyrir gervigreindarmiðla (llms.txt)', issues: 'Tilkynna vandamál' },
  results: {
    label: 'Leitarniðurstöður',
    heading: (q) => `Leit: ${q}`,
    searching: 'Leita…',
    none: (q) => `Engar niðurstöður fyrir „${q}“.`,
    browse: 'Skoða efnisyfirlitið',
    failed: 'Ekki tókst að hlaða leitarskránni.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n % 10 === 1 && n % 100 !== 11 ? 'niðurstaða' : 'niðurstöður'}`,
    button: 'Leita'
  },
  footer: {
    tagline:
      'hagnýt handbók um bestu starfsvenjur við að skapa almannavirði hjá hinu opinbera og í félagageiranum, með hnattrænt gildissvið.',
    sourceAndContributions: 'Heimild og framlög:',
    builtWith: 'Smíðað með',
    ledBy: 'Undir forystu'
  }
};

const id001: UiStrings = {
  siteTitle: 'Panduan Nilai Publik',
  skipToContent: 'Lompat ke konten utama',
  nav: { contents: 'Daftar Isi', glossary: 'Glosarium', index: 'Indeks', source: 'Sumber' },
  breadcrumb: { home: 'Beranda', contents: 'Daftar Isi' },
  picker: { theme: 'Tema', locale: 'Bahasa', textSize: 'Ukuran teks', share: 'Bagikan',
    search: 'Cari',
    searchInput: 'Cari di panduan',
    searchSubmit: 'Kirim pencarian'
  },
  share: {
    emailLink: 'Kirim Tautan lewat Surel',
    shareOnLinkedIn: 'Bagikan di LinkedIn',
    shareOnReddit: 'Bagikan di Reddit',
    shareOnBluesky: 'Bagikan di Bluesky',
    shareOnMastodon: 'Bagikan di Mastodon',
    copyLink: 'Salin Tautan',
    copied: 'Tersalin!',
    copyFailed: 'Gagal menyalin — salin dari bilah alamat'
  },
  contents: {
    pageTitle: 'Daftar Isi',
    lead: 'Setiap topik berdiri sendiri. Bacalah dari awal hingga akhir sebagai kursus nilai publik, atau langsung ke topik yang sesuai dengan keputusan yang Anda hadapi.',
    readingIn: (label) => `Dibaca dalam ${label}. Ganti bahasa lewat pemilih di header.`,
    frontMatter: 'Bagian awal',
    part: (n) => `Bagian ${n}`,
    reference: 'Rujukan'
  },
  topic: {
    topicEyebrow: (n) => `Topik ${n}`,
    paginationLabel: 'Topik',
    onThisPage: 'Di halaman ini',
    previous: 'Sebelumnya',
    next: 'Berikutnya'
  },
  links: { label: 'Tautan', skills: 'Keterampilan AI', llms: 'Untuk agen AI (llms.txt)', issues: 'Laporkan masalah' },
  results: {
    label: 'Hasil pencarian',
    heading: (q) => `Pencarian: ${q}`,
    searching: 'Mencari…',
    none: (q) => `Tidak ada hasil untuk “${q}”.`,
    browse: 'Telusuri daftar isi',
    failed: 'Indeks pencarian tidak dapat dimuat.',
    count: (n, more) => `${n}${more ? '+' : ''} hasil`,
    button: 'Cari'
  },
  footer: {
    tagline:
      'buku panduan praktis tentang praktik terbaik untuk menciptakan nilai publik di pemerintahan dan sektor sosial, dengan cakupan di seluruh dunia.',
    sourceAndContributions: 'Sumber dan kontribusi:',
    builtWith: 'Dibangun dengan',
    ledBy: 'Dipimpin oleh'
  }
};

const bn001: UiStrings = {
  siteTitle: 'জনমূল্য নির্দেশিকা',
  skipToContent: 'মূল বিষয়বস্তুতে যান',
  nav: { contents: 'সূচিপত্র', glossary: 'শব্দকোষ', index: 'নির্ঘণ্ট', source: 'উৎস' },
  breadcrumb: { home: 'হোম', contents: 'সূচিপত্র' },
  picker: { theme: 'থিম', locale: 'ভাষা', textSize: 'লেখার আকার', share: 'শেয়ার',
    search: 'অনুসন্ধান',
    searchInput: 'নির্দেশিকায় অনুসন্ধান করুন',
    searchSubmit: 'অনুসন্ধান জমা দিন'
  },
  share: {
    emailLink: 'ইমেইলে লিংক পাঠান',
    shareOnLinkedIn: 'LinkedIn-এ শেয়ার করুন',
    shareOnReddit: 'Reddit-এ শেয়ার করুন',
    shareOnBluesky: 'Bluesky-তে শেয়ার করুন',
    shareOnMastodon: 'Mastodon-এ শেয়ার করুন',
    copyLink: 'লিংক কপি করুন',
    copied: 'কপি হয়েছে!',
    copyFailed: 'কপি করা যায়নি — ঠিকানা বার থেকে কপি করুন'
  },
  contents: {
    pageTitle: 'সূচিপত্র',
    lead: 'প্রতিটি বিষয় স্বয়ংসম্পূর্ণ। জনমূল্যের একটি কোর্স হিসেবে শুরু থেকে শেষ পর্যন্ত পড়ুন, অথবা আপনার সামনের সিদ্ধান্তের সঙ্গে মেলে এমন বিষয়ে সরাসরি যান।',
    readingIn: (label) => `${label} ভাষায় পড়ছেন। শিরোনামের ভাষা বাছাইকারী থেকে ভাষা বদলান।`,
    frontMatter: 'প্রারম্ভিক অংশ',
    part: (n) => `খণ্ড ${n}`,
    reference: 'তথ্যসূত্র'
  },
  topic: {
    topicEyebrow: (n) => `বিষয় ${n}`,
    paginationLabel: 'বিষয়',
    onThisPage: 'এই পাতায়',
    previous: 'আগের',
    next: 'পরের'
  },
  links: { label: 'লিংক', skills: 'এআই স্কিল', llms: 'এআই এজেন্টদের জন্য (llms.txt)', issues: 'সমস্যা জানান' },
  results: {
    label: 'অনুসন্ধানের ফলাফল',
    heading: (q) => `অনুসন্ধান: ${q}`,
    searching: 'অনুসন্ধান চলছে…',
    none: (q) => `“${q}”-এর জন্য কোনো ফলাফল নেই।`,
    browse: 'সূচিপত্র ঘুরে দেখুন',
    failed: 'অনুসন্ধান সূচি লোড করা যায়নি।',
    count: (n, more) => `${n}${more ? '+' : ''}টি ফলাফল`,
    button: 'অনুসন্ধান'
  },
  footer: {
    tagline:
      'সরকার ও সামাজিক খাতে জনমূল্য সৃষ্টির সর্বোত্তম চর্চার একটি ব্যবহারিক নির্দেশিকা, যার পরিসর বিশ্বজুড়ে।',
    sourceAndContributions: 'উৎস ও অবদান:',
    builtWith: 'নির্মাণে ব্যবহৃত:',
    ledBy: 'প্রকল্প প্রধান:'
  }
};

// World variants of languages that also have a regional locale reuse the regional strings,
// as `cy-001` reuses `cy-gb`: the register difference is negligible for this formal content.
const zh001: UiStrings = zhCn;
const hi001: UiStrings = hiIn;
const ja001: UiStrings = jaJp;
const ko001: UiStrings = koKr;
const sv001: UiStrings = svSe;
const nl001: UiStrings = nlNl;
const is001: UiStrings = isIs;

const pt001: UiStrings = {
  siteTitle: 'Guia do Valor Público',
  skipToContent: 'Saltar para o conteúdo principal',
  nav: { contents: 'Conteúdo', glossary: 'Glossário', index: 'Índice remissivo', source: 'Fonte' },
  breadcrumb: { home: 'Início', contents: 'Conteúdo' },
  picker: { theme: 'Tema', locale: 'Idioma', textSize: 'Tamanho do texto', share: 'Partilhar',
    search: 'Pesquisar',
    searchInput: 'Pesquisar no guia',
    searchSubmit: 'Submeter pesquisa'
  },
  share: {
    emailLink: 'Enviar ligação por correio eletrónico',
    shareOnLinkedIn: 'Partilhar no LinkedIn',
    shareOnReddit: 'Partilhar no Reddit',
    shareOnBluesky: 'Partilhar no Bluesky',
    shareOnMastodon: 'Partilhar no Mastodon',
    copyLink: 'Copiar ligação',
    copied: 'Copiado!',
    copyFailed: 'Falha ao copiar — copie o endereço da barra de endereços'
  },
  contents: {
    pageTitle: 'Conteúdo',
    lead: 'Cada tópico é autónomo. Leia do princípio ao fim como um curso de valor público, ou vá diretamente ao tópico que corresponde à decisão que tem à sua frente.',
    readingIn: (label) => `A ler em ${label}. Mude de idioma no seletor do cabeçalho.`,
    frontMatter: 'Parte introdutória',
    part: (n) => `Parte ${n}`,
    reference: 'Referência'
  },
  topic: {
    topicEyebrow: (n) => `Tópico ${n}`,
    paginationLabel: 'Tópico',
    onThisPage: 'Nesta página',
    previous: 'Anterior',
    next: 'Seguinte'
  },
  links: { label: 'Ligações', skills: 'Competências de IA', llms: 'Para agentes de IA (llms.txt)', issues: 'Comunicar um problema' },
  results: {
    label: 'Resultados da pesquisa',
    heading: (q) => `Pesquisa: ${q}`,
    searching: 'A pesquisar…',
    none: (q) => `Sem resultados para “${q}”.`,
    browse: 'Percorrer o conteúdo',
    failed: 'Não foi possível carregar o índice de pesquisa.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'resultado' : 'resultados'}`,
    button: 'Pesquisar'
  },
  footer: {
    tagline:
      'um manual prático de boas práticas para criar valor público no governo e no setor social, com âmbito mundial.',
    sourceAndContributions: 'Fonte e contribuições:',
    builtWith: 'Construído com o',
    ledBy: 'Dirigido por'
  }
};

const ur001: UiStrings = {
  siteTitle: 'عوامی قدر کی رہنمائی',
  skipToContent: 'مرکزی مواد پر جائیں',
  nav: { contents: 'فہرستِ مضامین', glossary: 'فرہنگ', index: 'اشاریہ', source: 'ماخذ' },
  breadcrumb: { home: 'ابتدا', contents: 'فہرستِ مضامین' },
  picker: { theme: 'تھیم', locale: 'زبان', textSize: 'متن کا سائز', share: 'شیئر',
    search: 'تلاش',
    searchInput: 'رہنمائی میں تلاش کریں',
    searchSubmit: 'تلاش جمع کریں'
  },
  share: {
    emailLink: 'لنک ای میل کریں',
    shareOnLinkedIn: 'لنکڈ اِن پر شیئر کریں',
    shareOnReddit: 'ریڈٹ پر شیئر کریں',
    shareOnBluesky: 'بلو اسکائی پر شیئر کریں',
    shareOnMastodon: 'ماسٹوڈون پر شیئر کریں',
    copyLink: 'لنک کاپی کریں',
    copied: 'کاپی ہو گیا!',
    copyFailed: 'کاپی ناکام — ایڈریس بار سے ایڈریس کاپی کریں'
  },
  contents: {
    pageTitle: 'فہرستِ مضامین',
    lead: 'ہر موضوع اپنی جگہ مکمل ہے۔ اسے عوامی قدر کے کورس کی طرح شروع سے آخر تک پڑھیں، یا سیدھا اس موضوع پر جائیں جو آپ کے سامنے موجود فیصلے سے میل کھاتا ہو۔',
    readingIn: (label) => `${label} میں پڑھ رہے ہیں۔ ہیڈر میں زبان کے انتخاب سے زبان بدلیں۔`,
    frontMatter: 'تمہیدی حصہ',
    part: (n) => `حصہ ${n}`,
    reference: 'حوالہ'
  },
  topic: {
    topicEyebrow: (n) => `موضوع ${n}`,
    paginationLabel: 'موضوع',
    onThisPage: 'اس صفحے پر',
    previous: 'پچھلا',
    next: 'اگلا'
  },
  links: { label: 'روابط', skills: 'AI مہارتیں', llms: 'AI ایجنٹس کے لیے (llms.txt)', issues: 'مسئلے کی اطلاع دیں' },
  results: {
    label: 'تلاش کے نتائج',
    heading: (q) => `تلاش: ${q}`,
    searching: 'تلاش کی جا رہی ہے…',
    none: (q) => `“${q}” کے لیے کوئی نتیجہ نہیں ملا۔`,
    browse: 'فہرستِ مضامین دیکھیں',
    failed: 'تلاش کا اشاریہ لوڈ نہیں ہو سکا۔',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'نتیجہ' : 'نتائج'}`,
    button: 'تلاش'
  },
  footer: {
    tagline:
      'حکومت اور سماجی شعبے میں عوامی قدر پیدا کرنے کی بہترین مشقوں کی عملی رہنمائی، جو عالمی دائرے کی ہے۔',
    sourceAndContributions: 'ماخذ اور شراکتیں:',
    builtWith: 'بنایا گیا',
    ledBy: 'قیادت'
  }
};

const da001: UiStrings = {
  siteTitle: 'Guide til offentlig værdi',
  skipToContent: 'Gå til hovedindholdet',
  nav: { contents: 'Indhold', glossary: 'Ordliste', index: 'Indeks', source: 'Kilde' },
  breadcrumb: { home: 'Forside', contents: 'Indhold' },
  picker: { theme: 'Tema', locale: 'Sprog', textSize: 'Tekststørrelse', share: 'Del',
    search: 'Søg',
    searchInput: 'Søg i guiden',
    searchSubmit: 'Send søgning'
  },
  share: {
    emailLink: 'Send link på e-mail',
    shareOnLinkedIn: 'Del på LinkedIn',
    shareOnReddit: 'Del på Reddit',
    shareOnBluesky: 'Del på Bluesky',
    shareOnMastodon: 'Del på Mastodon',
    copyLink: 'Kopiér link',
    copied: 'Kopieret!',
    copyFailed: 'Kopiering mislykkedes – kopiér adressen fra adresselinjen'
  },
  contents: {
    pageTitle: 'Indhold',
    lead: 'Hvert emne står for sig selv. Læs dem fra start til slut som et kursus i offentlig værdi, eller gå direkte til det emne, der svarer til den beslutning, du står med.',
    readingIn: (label) => `Du læser på ${label}. Skift sprog med sprogvælgeren i sidehovedet.`,
    frontMatter: 'Indledning',
    part: (n) => `Del ${n}`,
    reference: 'Reference'
  },
  topic: {
    topicEyebrow: (n) => `Emne ${n}`,
    paginationLabel: 'Emne',
    onThisPage: 'På denne side',
    previous: 'Forrige',
    next: 'Næste'
  },
  links: { label: 'Links', skills: 'AI-færdigheder', llms: 'Til AI-agenter (llms.txt)', issues: 'Meld en fejl' },
  results: {
    label: 'Søgeresultater',
    heading: (q) => `Søgning: ${q}`,
    searching: 'Søger…',
    none: (q) => `Ingen resultater for “${q}”.`,
    browse: 'Se indholdsfortegnelsen',
    failed: 'Søgeindekset kunne ikke indlæses.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'resultat' : 'resultater'}`,
    button: 'Søg'
  },
  footer: {
    tagline:
      'En praktisk guide til bedste praksis for at skabe offentlig værdi i det offentlige og i den sociale sektor, skrevet til et globalt publikum.',
    sourceAndContributions: 'Kilde og bidrag:',
    builtWith: 'Bygget med',
    ledBy: 'Ledet af'
  }
};

const etEe: UiStrings = {
  siteTitle: 'Avaliku väärtuse juhend',
  skipToContent: 'Liigu põhisisu juurde',
  nav: { contents: 'Sisukord', glossary: 'Sõnastik', index: 'Register', source: 'Lähtekood' },
  breadcrumb: { home: 'Avaleht', contents: 'Sisukord' },
  picker: { theme: 'Kujundus', locale: 'Keel', textSize: 'Tekstisuurus', share: 'Jaga',
    search: 'Otsi',
    searchInput: 'Otsi juhendist',
    searchSubmit: 'Saada otsing'
  },
  share: {
    emailLink: 'Saada link e-postiga',
    shareOnLinkedIn: 'Jaga LinkedInis',
    shareOnReddit: 'Jaga Redditis',
    shareOnBluesky: 'Jaga Blueskys',
    shareOnMastodon: 'Jaga Mastodonis',
    copyLink: 'Kopeeri link',
    copied: 'Kopeeritud!',
    copyFailed: 'Kopeerimine ebaõnnestus – kopeeri aadress aadressiribalt'
  },
  contents: {
    pageTitle: 'Sisukord',
    lead: 'Iga teema seisab iseseisvalt. Loe neid algusest lõpuni kui avaliku väärtuse kursust või liigu otse teema juurde, mis vastab otsusele, mille ees sa seisad.',
    readingIn: (label) => `Loed keeles ${label}. Keele vahetamiseks kasuta päises olevat keelevalijat.`,
    frontMatter: 'Sissejuhatus',
    part: (n) => `${n}. osa`,
    reference: 'Viide'
  },
  topic: {
    topicEyebrow: (n) => `Teema ${n}`,
    paginationLabel: 'Teema',
    onThisPage: 'Sellel lehel',
    previous: 'Eelmine',
    next: 'Järgmine'
  },
  links: { label: 'Lingid', skills: 'TI-oskused', llms: 'Tehisintellekti agentidele (llms.txt)', issues: 'Teata veast' },
  results: {
    label: 'Otsingutulemused',
    heading: (q) => `Otsing: ${q}`,
    searching: 'Otsin…',
    none: (q) => `Päringule „${q}” tulemusi ei leitud.`,
    browse: 'Vaata sisukorda',
    failed: 'Otsinguindeksi laadimine ebaõnnestus.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'tulemus' : 'tulemust'}`,
    button: 'Otsi'
  },
  footer: {
    tagline:
      'Praktiline juhend parimate tavade kohta avaliku väärtuse loomisel avalikus ja sotsiaalsektoris, kirjutatud ülemaailmsele auditooriumile.',
    sourceAndContributions: 'Lähtekood ja panused:',
    builtWith: 'Ehitatud tööriistadega',
    ledBy: 'Juhtinud'
  }
};

const fiFi: UiStrings = {
  siteTitle: 'Julkisen arvon opas',
  skipToContent: 'Siirry pääsisältöön',
  nav: { contents: 'Sisällysluettelo', glossary: 'Sanasto', index: 'Hakemisto', source: 'Lähdekoodi' },
  breadcrumb: { home: 'Etusivu', contents: 'Sisällysluettelo' },
  picker: { theme: 'Teema', locale: 'Kieli', textSize: 'Tekstin koko', share: 'Jaa',
    search: 'Haku',
    searchInput: 'Hae oppaasta',
    searchSubmit: 'Lähetä haku'
  },
  share: {
    emailLink: 'Lähetä linkki sähköpostilla',
    shareOnLinkedIn: 'Jaa LinkedInissä',
    shareOnReddit: 'Jaa Redditissä',
    shareOnBluesky: 'Jaa Blueskyssa',
    shareOnMastodon: 'Jaa Mastodonissa',
    copyLink: 'Kopioi linkki',
    copied: 'Kopioitu!',
    copyFailed: 'Kopiointi epäonnistui – kopioi osoite osoiteriviltä'
  },
  contents: {
    pageTitle: 'Sisällysluettelo',
    lead: 'Jokainen aihe on itsenäinen. Lue ne alusta loppuun julkisen arvon kurssina tai siirry suoraan aiheeseen, joka vastaa edessäsi olevaa päätöstä.',
    readingIn: (label) => `Luet kielellä ${label}. Vaihda kieltä otsakkeen kielivalitsimella.`,
    frontMatter: 'Johdanto',
    part: (n) => `Osa ${n}`,
    reference: 'Viite'
  },
  topic: {
    topicEyebrow: (n) => `Aihe ${n}`,
    paginationLabel: 'Aihe',
    onThisPage: 'Tällä sivulla',
    previous: 'Edellinen',
    next: 'Seuraava'
  },
  links: { label: 'Linkit', skills: 'Tekoälytaidot', llms: 'Tekoälyagenteille (llms.txt)', issues: 'Ilmoita virheestä' },
  results: {
    label: 'Hakutulokset',
    heading: (q) => `Haku: ${q}`,
    searching: 'Haetaan…',
    none: (q) => `Haulle ”${q}” ei löytynyt tuloksia.`,
    browse: 'Selaa sisällysluetteloa',
    failed: 'Hakuindeksin lataaminen epäonnistui.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'tulos' : 'tulosta'}`,
    button: 'Hae'
  },
  footer: {
    tagline:
      'Käytännönläheinen opas julkisen arvon luomisen parhaisiin käytäntöihin julkisella ja kolmannella sektorilla, kirjoitettu maailmanlaajuiselle yleisölle.',
    sourceAndContributions: 'Lähdekoodi ja kontribuutiot:',
    builtWith: 'Rakennettu työkaluilla',
    ledBy: 'Johtaja'
  }
};

const itIt: UiStrings = {
  siteTitle: 'Guida al valore pubblico',
  skipToContent: 'Vai al contenuto principale',
  nav: { contents: 'Indice', glossary: 'Glossario', index: 'Indice analitico', source: 'Codice sorgente' },
  breadcrumb: { home: 'Home', contents: 'Indice' },
  picker: { theme: 'Tema', locale: 'Lingua', textSize: 'Dimensione del testo', share: 'Condividi',
    search: 'Cerca',
    searchInput: 'Cerca nella guida',
    searchSubmit: 'Invia la ricerca'
  },
  share: {
    emailLink: 'Invia il link per email',
    shareOnLinkedIn: 'Condividi su LinkedIn',
    shareOnReddit: 'Condividi su Reddit',
    shareOnBluesky: 'Condividi su Bluesky',
    shareOnMastodon: 'Condividi su Mastodon',
    copyLink: 'Copia il link',
    copied: 'Copiato!',
    copyFailed: 'Copia non riuscita – copia l\'indirizzo dalla barra degli indirizzi'
  },
  contents: {
    pageTitle: 'Indice',
    lead: 'Ogni argomento è autonomo. Leggeteli dall\'inizio alla fine come un corso sul valore pubblico oppure passate direttamente all\'argomento che corrisponde alla decisione che avete davanti.',
    readingIn: (label) => `State leggendo in ${label}. Cambiate lingua con il selettore della lingua nell'intestazione.`,
    frontMatter: 'Introduzione',
    part: (n) => `Parte ${n}`,
    reference: 'Riferimento'
  },
  topic: {
    topicEyebrow: (n) => `Argomento ${n}`,
    paginationLabel: 'Argomento',
    onThisPage: 'In questa pagina',
    previous: 'Precedente',
    next: 'Successivo'
  },
  links: { label: 'Link', skills: 'Competenze per l\'IA', llms: 'Per gli agenti di IA (llms.txt)', issues: 'Segnala un errore' },
  results: {
    label: 'Risultati della ricerca',
    heading: (q) => `Ricerca: ${q}`,
    searching: 'Ricerca in corso…',
    none: (q) => `Nessun risultato per «${q}».`,
    browse: 'Sfoglia l\'indice',
    failed: 'Impossibile caricare l\'indice di ricerca.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'risultato' : 'risultati'}`,
    button: 'Cerca'
  },
  footer: {
    tagline:
      'Una guida pratica alle migliori pratiche per creare valore pubblico nel settore pubblico e nel terzo settore, scritta per un pubblico globale.',
    sourceAndContributions: 'Codice sorgente e contributi:',
    builtWith: 'Realizzato con',
    ledBy: 'Guidato da'
  }
};

const thTh: UiStrings = {
  siteTitle: 'คู่มือคุณค่าสาธารณะ',
  skipToContent: 'ข้ามไปยังเนื้อหาหลัก',
  nav: { contents: 'สารบัญ', glossary: 'อภิธานศัพท์', index: 'ดัชนี', source: 'ซอร์สโค้ด' },
  breadcrumb: { home: 'หน้าแรก', contents: 'สารบัญ' },
  picker: { theme: 'ธีม', locale: 'ภาษา', textSize: 'ขนาดตัวอักษร', share: 'แบ่งปัน',
    search: 'ค้นหา',
    searchInput: 'ค้นหาในคู่มือ',
    searchSubmit: 'ส่งคำค้นหา'
  },
  share: {
    emailLink: 'ส่งลิงก์ทางอีเมล',
    shareOnLinkedIn: 'แบ่งปันบน LinkedIn',
    shareOnReddit: 'แบ่งปันบน Reddit',
    shareOnBluesky: 'แบ่งปันบน Bluesky',
    shareOnMastodon: 'แบ่งปันบน Mastodon',
    copyLink: 'คัดลอกลิงก์',
    copied: 'คัดลอกแล้ว!',
    copyFailed: 'คัดลอกไม่สำเร็จ – โปรดคัดลอกที่อยู่จากแถบที่อยู่'
  },
  contents: {
    pageTitle: 'สารบัญ',
    lead: 'แต่ละหัวข้อเป็นเอกเทศในตัวเอง ท่านอ่านตั้งแต่ต้นจนจบเป็นหลักสูตรเรื่องคุณค่าสาธารณะ หรือข้ามไปยังหัวข้อที่ตรงกับการตัดสินใจที่อยู่ตรงหน้าท่านก็ได้',
    readingIn: (label) => `ท่านกำลังอ่านใน${label} เปลี่ยนภาษาได้จากตัวเลือกภาษาที่ส่วนหัว`,
    frontMatter: 'คำนำ',
    part: (n) => `ส่วนที่ ${n}`,
    reference: 'ข้อมูลอ้างอิง'
  },
  topic: {
    topicEyebrow: (n) => `หัวข้อ ${n}`,
    paginationLabel: 'หัวข้อ',
    onThisPage: 'ในหน้านี้',
    previous: 'ก่อนหน้า',
    next: 'ถัดไป'
  },
  links: { label: 'ลิงก์', skills: 'ทักษะสำหรับ AI', llms: 'สำหรับเอเจนต์ AI (llms.txt)', issues: 'แจ้งข้อผิดพลาด' },
  results: {
    label: 'ผลการค้นหา',
    heading: (q) => `ค้นหา: ${q}`,
    searching: 'กำลังค้นหา…',
    none: (q) => `ไม่พบผลลัพธ์สำหรับ “${q}”`,
    browse: 'เรียกดูสารบัญ',
    failed: 'โหลดดัชนีการค้นหาไม่สำเร็จ',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'ผลลัพธ์' : 'ผลลัพธ์'}`,
    button: 'ค้นหา'
  },
  footer: {
    tagline:
      'คู่มือปฏิบัติว่าด้วยแนวปฏิบัติที่ดีที่สุดในการสร้างคุณค่าสาธารณะในภาครัฐและภาคสังคม เขียนสำหรับผู้อ่านทั่วโลก',
    sourceAndContributions: 'ซอร์สโค้ดและการมีส่วนร่วม:',
    builtWith: 'สร้างด้วย',
    ledBy: 'นำโดย'
  }
};

const trTr: UiStrings = {
  siteTitle: 'Kamu Değeri Rehberi',
  skipToContent: 'Ana içeriğe geç',
  nav: { contents: 'İçindekiler', glossary: 'Sözlük', index: 'Dizin', source: 'Kaynak' },
  breadcrumb: { home: 'Ana sayfa', contents: 'İçindekiler' },
  picker: { theme: 'Tema', locale: 'Dil', textSize: 'Metin boyutu', share: 'Paylaş',
    search: 'Ara',
    searchInput: 'Rehberde ara',
    searchSubmit: 'Aramayı gönder'
  },
  share: {
    emailLink: 'Bağlantıyı e-postayla gönder',
    shareOnLinkedIn: 'LinkedIn\'de paylaş',
    shareOnReddit: 'Reddit\'te paylaş',
    shareOnBluesky: 'Bluesky\'de paylaş',
    shareOnMastodon: 'Mastodon\'da paylaş',
    copyLink: 'Bağlantıyı kopyala',
    copied: 'Kopyalandı!',
    copyFailed: 'Kopyalanamadı – lütfen adresi adres çubuğundan kopyalayın'
  },
  contents: {
    pageTitle: 'İçindekiler',
    lead: 'Her konu kendi başına yeterlidir. Rehberi kamu değeri üzerine bir kurs olarak baştan sona okuyabilir ya da önünüzdeki karara uyan konuya doğrudan geçebilirsiniz.',
    readingIn: (label) => `${label} dilinde okuyorsunuz. Dili üstbilgideki dil seçicisinden değiştirebilirsiniz.`,
    frontMatter: 'Önsöz',
    part: (n) => `Bölüm ${n}`,
    reference: 'Başvuru'
  },
  topic: {
    topicEyebrow: (n) => `Konu ${n}`,
    paginationLabel: 'Konu',
    onThisPage: 'Bu sayfada',
    previous: 'Önceki',
    next: 'Sonraki'
  },
  links: { label: 'Bağlantılar', skills: 'Yapay zekâ için beceriler', llms: 'Yapay zekâ ajanları için (llms.txt)', issues: 'Bir hata bildirin' },
  results: {
    label: 'Arama sonuçları',
    heading: (q) => `Ara: ${q}`,
    searching: 'Aranıyor…',
    none: (q) => `“${q}” için sonuç bulunamadı`,
    browse: 'İçindekileri gözden geçirin',
    failed: 'Arama dizini yüklenemedi',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'sonuç' : 'sonuç'}`,
    button: 'Ara'
  },
  footer: {
    tagline:
      'Kamu ve sosyal sektörde kamu değeri yaratmanın en iyi uygulamalarına dair pratik bir rehber, dünya çapındaki okurlar için yazılmıştır.',
    sourceAndContributions: 'Kaynak ve katkılar:',
    builtWith: 'Şununla geliştirildi:',
    ledBy: 'Yöneten:'
  }
};

const viVn: UiStrings = {
  siteTitle: 'Hướng dẫn Giá trị công',
  skipToContent: 'Chuyển đến nội dung chính',
  nav: { contents: 'Mục lục', glossary: 'Thuật ngữ', index: 'Chỉ mục', source: 'Nguồn' },
  breadcrumb: { home: 'Trang chủ', contents: 'Mục lục' },
  picker: { theme: 'Giao diện', locale: 'Ngôn ngữ', textSize: 'Cỡ chữ', share: 'Chia sẻ',
    search: 'Tìm kiếm',
    searchInput: 'Tìm trong hướng dẫn',
    searchSubmit: 'Gửi tìm kiếm'
  },
  share: {
    emailLink: 'Gửi liên kết qua email',
    shareOnLinkedIn: 'Chia sẻ trên LinkedIn',
    shareOnReddit: 'Chia sẻ trên Reddit',
    shareOnBluesky: 'Chia sẻ trên Bluesky',
    shareOnMastodon: 'Chia sẻ trên Mastodon',
    copyLink: 'Sao chép liên kết',
    copied: 'Đã sao chép!',
    copyFailed: 'Không sao chép được – vui lòng sao chép địa chỉ từ thanh địa chỉ'
  },
  contents: {
    pageTitle: 'Mục lục',
    lead: 'Mỗi chủ đề tự đứng được một mình. Bạn có thể đọc hướng dẫn từ đầu đến cuối như một khóa học về giá trị công, hoặc đi thẳng đến chủ đề phù hợp với quyết định trước mắt.',
    readingIn: (label) => `Bạn đang đọc bằng ${label}. Hãy đổi ngôn ngữ bằng bộ chọn ngôn ngữ ở đầu trang.`,
    frontMatter: 'Lời nói đầu',
    part: (n) => `Phần ${n}`,
    reference: 'Tham khảo'
  },
  topic: {
    topicEyebrow: (n) => `Chủ đề ${n}`,
    paginationLabel: 'Chủ đề',
    onThisPage: 'Trong trang này',
    previous: 'Trước',
    next: 'Tiếp'
  },
  links: { label: 'Liên kết', skills: 'Kỹ năng cho AI', llms: 'Dành cho tác tử AI (llms.txt)', issues: 'Báo lỗi' },
  results: {
    label: 'Kết quả tìm kiếm',
    heading: (q) => `Tìm: ${q}`,
    searching: 'Đang tìm…',
    none: (q) => `Không có kết quả cho “${q}”`,
    browse: 'Duyệt mục lục',
    failed: 'Không tải được chỉ mục tìm kiếm',
    count: (n, more) => `${n}${more ? '+' : ''} kết quả`,
    button: 'Tìm'
  },
  footer: {
    tagline:
      'Hướng dẫn thực hành về các thực hành tốt nhất để tạo giá trị công trong khu vực công và khu vực xã hội, viết cho độc giả trên toàn thế giới.',
    sourceAndContributions: 'Nguồn và đóng góp:',
    builtWith: 'Xây dựng bằng:',
    ledBy: 'Do dẫn dắt:'
  }
};

const bgUi: UiStrings = {
  siteTitle: 'Наръчник за публичната стойност',
  skipToContent: 'Към основното съдържание',
  nav: { contents: 'Съдържание', glossary: 'Речник', index: 'Азбучен указател', source: 'Изходен код' },
  breadcrumb: { home: 'Начало', contents: 'Съдържание' },
  picker: { theme: 'Тема на оформлението', locale: 'Език', textSize: 'Размер на текста', share: 'Споделяне',
    search: 'Търсене',
    searchInput: 'Търсене в наръчника',
    searchSubmit: 'Изпращане на търсенето'
  },
  share: {
    emailLink: 'Изпращане на връзката по имейл',
    shareOnLinkedIn: 'Споделяне в LinkedIn',
    shareOnReddit: 'Споделяне в Reddit',
    shareOnBluesky: 'Споделяне в Bluesky',
    shareOnMastodon: 'Споделяне в Mastodon',
    copyLink: 'Копиране на връзката',
    copied: 'Копирано!',
    copyFailed: 'Копирането не бе успешно – копирайте адреса от адресната лента'
  },
  contents: {
    pageTitle: 'Съдържание',
    lead: 'Всяка тема е самостоятелна. Прочетете наръчника от начало докрай като курс по публична стойност или преминете направо към темата, която отговаря на решението, пред което сте изправени.',
    readingIn: (label) => `Четете на ${label}. Сменете езика от избора на език в горната част на страницата.`,
    frontMatter: 'Предговор',
    part: (n) => `Част ${n}`,
    reference: 'Справочни материали'
  },
  topic: {
    topicEyebrow: (n) => `Тема ${n}`,
    paginationLabel: 'Тема',
    onThisPage: 'На тази страница',
    previous: 'Предишна',
    next: 'Следваща'
  },
  links: { label: 'Връзки', skills: 'Умения за ИИ', llms: 'За ИИ агенти (llms.txt)', issues: 'Подаване на сигнал за проблем' },
  results: {
    label: 'Резултати от търсенето',
    heading: (q) => `Търсене: ${q}`,
    searching: 'Търсене…',
    none: (q) => `Няма резултати за „${q}“.`,
    browse: 'Преглед на съдържанието',
    failed: 'Индексът за търсене не можа да бъде зареден.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'резултат' : 'резултата'}`,
    button: 'Търсене'
  },
  footer: {
    tagline:
      'практически наръчник с най-добри практики за създаване на публична стойност в държавното управление и социалния сектор, с обхват по целия свят.',
    sourceAndContributions: 'Изходен код и принос:',
    builtWith: 'Създадено с',
    ledBy: 'Ръководител:'
  }
};

const csUi: UiStrings = {
  siteTitle: 'Průvodce veřejnou hodnotou',
  skipToContent: 'Přejít na hlavní obsah',
  nav: { contents: 'Obsah', glossary: 'Slovníček', index: 'Rejstřík', source: 'Zdroj' },
  breadcrumb: { home: 'Domů', contents: 'Obsah' },
  picker: { theme: 'Motiv', locale: 'Jazyk', textSize: 'Velikost textu', share: 'Sdílet',
    search: 'Hledat',
    searchInput: 'Hledat v průvodci',
    searchSubmit: 'Odeslat hledání'
  },
  share: {
    emailLink: 'Poslat odkaz e-mailem',
    shareOnLinkedIn: 'Sdílet na LinkedIn',
    shareOnReddit: 'Sdílet na Reddit',
    shareOnBluesky: 'Sdílet na Bluesky',
    shareOnMastodon: 'Sdílet na Mastodon',
    copyLink: 'Kopírovat odkaz',
    copied: 'Zkopírováno!',
    copyFailed: 'Kopírování se nezdařilo – zkopírujte místo toho adresu z adresního řádku'
  },
  contents: {
    pageTitle: 'Obsah',
    lead: 'Každé téma je samostatné. Můžete číst od začátku do konce jako kurz veřejné hodnoty, nebo přejít přímo k tématu, které odpovídá rozhodnutí, před nímž stojíte.',
    readingIn: (label) => `Čtete v jazyce: ${label}. Jazyk změníte ve výběru jazyka v záhlaví.`,
    frontMatter: 'Úvodní části',
    part: (n) => `Část ${n}`,
    reference: 'Reference'
  },
  topic: {
    topicEyebrow: (n) => `Téma ${n}`,
    paginationLabel: 'Téma',
    onThisPage: 'Na této stránce',
    previous: 'Předchozí',
    next: 'Další'
  },
  links: { label: 'Odkazy', skills: 'Dovednosti pro AI', llms: 'Pro agenty AI (llms.txt)', issues: 'Nahlásit problém' },
  results: {
    label: 'Výsledky hledání',
    heading: (q) => `Hledání: ${q}`,
    searching: 'Hledání…',
    none: (q) => `Pro „${q}“ nebyly nalezeny žádné výsledky.`,
    browse: 'Procházet obsah',
    failed: 'Vyhledávací index se nepodařilo načíst.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'výsledek' : n >= 2 && n <= 4 ? 'výsledky' : 'výsledků'}`,
    button: 'Hledat'
  },
  footer: {
    tagline:
      'praktická příručka osvědčených postupů tvorby veřejné hodnoty ve veřejné správě a v sociálním sektoru, s celosvětovým záběrem.',
    sourceAndContributions: 'Zdroj a příspěvky:',
    builtWith: 'Vytvořeno s využitím',
    ledBy: 'Vede'
  }
};

const elUi: UiStrings = {
  siteTitle: 'Οδηγός Δημόσιας Αξίας',
  skipToContent: 'Μετάβαση στο κύριο περιεχόμενο',
  nav: { contents: 'Περιεχόμενα', glossary: 'Γλωσσάριο', index: 'Ευρετήριο', source: 'Πηγή' },
  breadcrumb: { home: 'Αρχική', contents: 'Περιεχόμενα' },
  picker: { theme: 'Θέμα εμφάνισης', locale: 'Γλώσσα', textSize: 'Μέγεθος κειμένου', share: 'Κοινοποίηση',
    search: 'Αναζήτηση',
    searchInput: 'Αναζήτηση στον οδηγό',
    searchSubmit: 'Υποβολή αναζήτησης'
  },
  share: {
    emailLink: 'Αποστολή συνδέσμου με email',
    shareOnLinkedIn: 'Κοινοποίηση στο LinkedIn',
    shareOnReddit: 'Κοινοποίηση στο Reddit',
    shareOnBluesky: 'Κοινοποίηση στο Bluesky',
    shareOnMastodon: 'Κοινοποίηση στο Mastodon',
    copyLink: 'Αντιγραφή συνδέσμου',
    copied: 'Αντιγράφηκε!',
    copyFailed: 'Η αντιγραφή απέτυχε — αντιγράψτε τη διεύθυνση από τη γραμμή διευθύνσεων'
  },
  contents: {
    pageTitle: 'Περιεχόμενα',
    lead: 'Κάθε θέμα είναι αυτοτελές. Διαβάστε τον οδηγό από την αρχή ως το τέλος ως μάθημα για τη δημόσια αξία ή μεταβείτε απευθείας στο θέμα που ταιριάζει με την απόφαση που έχετε μπροστά σας.',
    readingIn: (label) => `Διαβάζετε στα ${label}. Αλλάξτε γλώσσα από την επιλογή γλώσσας στην κεφαλίδα.`,
    frontMatter: 'Προλεγόμενα',
    part: (n) => `Μέρος ${n}`,
    reference: 'Αναφορά'
  },
  topic: {
    topicEyebrow: (n) => `Θέμα ${n}`,
    paginationLabel: 'Θέμα',
    onThisPage: 'Σε αυτή τη σελίδα',
    previous: 'Προηγούμενο',
    next: 'Επόμενο'
  },
  links: { label: 'Σύνδεσμοι', skills: 'Δεξιότητες τεχνητής νοημοσύνης', llms: 'Για πράκτορες τεχνητής νοημοσύνης (llms.txt)', issues: 'Αναφορά προβλήματος' },
  results: {
    label: 'Αποτελέσματα αναζήτησης',
    heading: (q) => `Αναζήτηση: ${q}`,
    searching: 'Αναζήτηση…',
    none: (q) => `Δεν βρέθηκαν αποτελέσματα για «${q}».`,
    browse: 'Περιήγηση στα περιεχόμενα',
    failed: 'Δεν ήταν δυνατή η φόρτωση του ευρετηρίου αναζήτησης.',
    count: (n, more) => `${n}${more ? '+' : ''} ${n === 1 ? 'αποτέλεσμα' : 'αποτελέσματα'}`,
    button: 'Αναζήτηση'
  },
  footer: {
    tagline:
      'ένα πρακτικό εγχειρίδιο βέλτιστων πρακτικών για τη δημιουργία δημόσιας αξίας στη διακυβέρνηση και στον κοινωνικό τομέα, με παγκόσμια εμβέλεια.',
    sourceAndContributions: 'Πηγή και συνεισφορές:',
    builtWith: 'Δημιουργήθηκε με το',
    ledBy: 'Υπό την ηγεσία του'
  }
};

const faUi: UiStrings = {
  siteTitle: 'راهنمای ارزش عمومی',
  skipToContent: 'رفتن به محتوای اصلی',
  nav: { contents: 'فهرست مطالب', glossary: 'واژه‌نامه', index: 'نمایه', source: 'منبع' },
  breadcrumb: { home: 'خانه', contents: 'فهرست مطالب' },
  picker: { theme: 'پوسته', locale: 'زبان', textSize: 'اندازهٔ متن', share: 'اشتراک‌گذاری',
    search: 'جست‌وجو',
    searchInput: 'جست‌وجو در راهنما',
    searchSubmit: 'ثبت جست‌وجو'
  },
  share: {
    emailLink: 'ارسال پیوند با ایمیل',
    shareOnLinkedIn: 'اشتراک‌گذاری در LinkedIn',
    shareOnReddit: 'اشتراک‌گذاری در Reddit',
    shareOnBluesky: 'اشتراک‌گذاری در Bluesky',
    shareOnMastodon: 'اشتراک‌گذاری در Mastodon',
    copyLink: 'کپی پیوند',
    copied: 'کپی شد!',
    copyFailed: 'کپی انجام نشد — نشانی را از نوار آدرس کپی کنید'
  },
  contents: {
    pageTitle: 'فهرست مطالب',
    lead: 'هر موضوع به‌تنهایی کامل است. می‌توانید آن را همچون یک دورهٔ آموزشی دربارهٔ ارزش عمومی از ابتدا تا انتها بخوانید، یا مستقیم به موضوعی بروید که با تصمیم پیش روی شما همخوان است.',
    readingIn: (label) => `در حال مطالعه به زبان ${label}. زبان را از انتخابگر زبان در سرصفحه تغییر دهید.`,
    frontMatter: 'بخش آغازین',
    part: (n) => `بخش ${n}`,
    reference: 'مرجع'
  },
  topic: {
    topicEyebrow: (n) => `موضوع ${n}`,
    paginationLabel: 'موضوع',
    onThisPage: 'در این صفحه',
    previous: 'قبلی',
    next: 'بعدی'
  },
  links: { label: 'پیوندها', skills: 'مهارت‌های هوش مصنوعی', llms: 'برای عامل‌های هوش مصنوعی (llms.txt)', issues: 'گزارش مشکل' },
  results: {
    label: 'نتایج جست‌وجو',
    heading: (q) => `جست‌وجو: ${q}`,
    searching: 'در حال جست‌وجو…',
    none: (q) => `نتیجه‌ای برای «${q}» یافت نشد.`,
    browse: 'مرور فهرست مطالب',
    failed: 'بارگذاری نمایهٔ جست‌وجو ممکن نشد.',
    count: (n, more) => `${n}${more ? '+' : ''} نتیجه`,
    button: 'جست‌وجو'
  },
  footer: {
    tagline:
      'راهنمایی عملی از بهترین روش‌ها برای آفرینش ارزش عمومی در دولت و بخش اجتماعی، با دامنه‌ای جهانی.',
    sourceAndContributions: 'منبع و مشارکت‌ها:',
    builtWith: 'ساخته‌شده با',
    ledBy: 'به رهبری'
  }
};

const gaUi: UiStrings = {
  siteTitle: 'Treoir um Luach Poiblí',
  skipToContent: 'Léim go dtí an príomhábhar',
  nav: { contents: 'Clár ábhair', glossary: 'Foclóir', index: 'Innéacs', source: 'Foinse' },
  breadcrumb: { home: 'Baile', contents: 'Clár ábhair' },
  picker: { theme: 'Cuma', locale: 'Teanga', textSize: 'Méid an téacs', share: 'Comhroinn',
    search: 'Cuardach',
    searchInput: 'Cuardaigh an treoir',
    searchSubmit: 'Cuir an cuardach isteach'
  },
  share: {
    emailLink: 'Seol an nasc trí ríomhphost',
    shareOnLinkedIn: 'Comhroinn ar LinkedIn',
    shareOnReddit: 'Comhroinn ar Reddit',
    shareOnBluesky: 'Comhroinn ar Bluesky',
    shareOnMastodon: 'Comhroinn ar Mastodon',
    copyLink: 'Cóipeáil an nasc',
    copied: 'Cóipeáilte!',
    copyFailed: 'Theip ar an gcóipeáil – cóipeáil seoladh an bhrabhsálaí ina ionad'
  },
  contents: {
    pageTitle: 'Clár ábhair',
    lead: 'Tá gach téama féinchuimsitheach. Is féidir an treoir a léamh ó thús deireadh mar chúrsa i luach poiblí, nó dul go díreach chuig an téama a oireann don chinneadh atá le déanamh.',
    readingIn: (label) => `Ag léamh i ${label}. Athraigh an teanga ón roghnóir teanga sa cheanntásc.`,
    frontMatter: 'Réamhábhar',
    part: (n) => `Cuid ${n}`,
    reference: 'Tagairt'
  },
  topic: {
    topicEyebrow: (n) => `Téama ${n}`,
    paginationLabel: 'Téama',
    onThisPage: 'Ar an leathanach seo',
    previous: 'Roimhe',
    next: 'Ar aghaidh'
  },
  links: { label: 'Naisc', skills: 'Scileanna AI', llms: "Do ghníomhairí AI (llms.txt)", issues: 'Tuairiscigh fadhb' },
  results: {
    label: 'Torthaí cuardaigh',
    heading: (q) => `Cuardach: ${q}`,
    searching: 'Ag cuardach…',
    none: (q) => `Gan torthaí do “${q}”.`,
    browse: 'Brabhsáil an clár ábhair',
    failed: 'Níorbh fhéidir an t-innéacs cuardaigh a luchtú.',
    count: (n, more) => `Torthaí: ${n}${more ? '+' : ''}`,
    button: 'Cuardaigh'
  },
  footer: {
    tagline:
      'lámhleabhar praiticiúil de dhea-chleachtais chun luach poiblí a chruthú sa rialtas agus san earnáil shóisialta, a bhfuil raon domhanda aige.',
    sourceAndContributions: 'Foinse agus ranníocaíochtaí:',
    builtWith: 'Tógtha le',
    ledBy: 'Faoi stiúir'
  }
};

const gdUi: UiStrings = {
  siteTitle: "Treòir Luach Phoblaich",
  skipToContent: "Leum dhan phrìomh susbaint",
  nav: { contents: "Clàr-innse", glossary: "Faclair", index: "Clàr-amais", source: "Tùs" },
  breadcrumb: { home: "Dachaigh", contents: "Clàr-innse" },
  picker: { theme: "Dreach", locale: "Cànan", textSize: "Meud an teacsa", share: "Co-roinn",
    search: "Lorg",
    searchInput: "Lorg san treòir",
    searchSubmit: "Cuir a-null an lorg"
  },
  share: {
    emailLink: "Cuir an ceangal air post-d",
    shareOnLinkedIn: "Co-roinn air LinkedIn",
    shareOnReddit: "Co-roinn air Reddit",
    shareOnBluesky: "Co-roinn air Bluesky",
    shareOnMastodon: "Co-roinn air Mastodon",
    copyLink: "Dèan lethbhreac dhen cheangal",
    copied: "Chaidh lethbhreac a dhèanamh!",
    copyFailed: "Dh’fhàillig an lethbhreac – dèanaibh lethbhreac de bhàr an t-seòlaidh na àite"
  },
  contents: {
    pageTitle: "Clàr-innse",
    lead: "Tha gach cuspair fèin-chumhaichte. Leughaibh o thòiseach gu deireadh e mar chùrsa ann an luach poblach, no rachaibh gu dìreach chun a’ chuspair a fhreagras air a’ cho-dhùnadh a tha romhaibh.",
    readingIn: (label) => `A’ leughadh ann an ${label}. Atharraichibh cànan bhon taghadair aig mullach na duilleige.`,
    frontMatter: "Roimh-ràdh",
    part: (n) => `Pàirt ${n}`,
    reference: "Iomradh"
  },
  topic: {
    topicEyebrow: (n) => `Cuspair ${n}`,
    paginationLabel: "Cuspair",
    onThisPage: "Air an duilleag seo",
    previous: "Roimhe",
    next: "Air adhart"
  },
  links: { label: "Ceanglaichean", skills: "Sgilean AI", llms: "Airson àidseantan AI (llms.txt)", issues: "Dèan aithris air duilgheadas" },
  results: {
    label: "Toraidhean an luirg",
    heading: (q) => `Lorg: ${q}`,
    searching: "A’ lorg…",
    none: (q) => `Cha deach toradh a lorg airson “${q}”.`,
    browse: "Brabhsaich an clàr-innse",
    failed: "Cha b’ urrainn clàr-amais an luirg a luchdadh.",
    count: (n, more) => `Toraidhean: ${n}${more ? '+' : ''}`,
    button: "Lorg"
  },
  footer: {
    tagline:
      "leabhar-làimhe practaigeach de na cleachdaidhean as fheàrr airson luach poblach a chruthachadh ann an riaghaltas agus san roinn shòisealta, air sgàile na cruinne.",
    sourceAndContributions: "Tùs agus tabhartasan:",
    builtWith: "Air a thogail leis an",
    ledBy: "Fo stiùir"
  }
};

const euUi: UiStrings = {
  siteTitle: 'Balio Publikoaren Gida',
  skipToContent: 'Joan eduki nagusira',
  nav: { contents: 'Edukia', glossary: 'Glosarioa', index: 'Aurkibide alfabetikoa', source: 'Iturria' },
  breadcrumb: { home: 'Hasiera', contents: 'Edukia' },
  picker: { theme: 'Itxura', locale: 'Hizkuntza', textSize: 'Testuaren tamaina', share: 'Partekatu',
    search: 'Bilatu',
    searchInput: 'Bilatu gidan',
    searchSubmit: 'Bidali bilaketa'
  },
  share: {
    emailLink: 'Bidali esteka posta elektronikoz',
    shareOnLinkedIn: 'Partekatu LinkedIn-en',
    shareOnReddit: 'Partekatu Reddit-en',
    shareOnBluesky: 'Partekatu Bluesky-n',
    shareOnMastodon: 'Partekatu Mastodon-en',
    copyLink: 'Kopiatu esteka',
    copied: 'Kopiatuta!',
    copyFailed: 'Ezin izan da kopiatu — kopiatu helbide-barra'
  },
  contents: {
    pageTitle: 'Edukia',
    lead: 'Gai bakoitza bere horretan ulergarria da. Irakurri hasieratik bukaeraraino balio publikoari buruzko ikastaro gisa, edo joan zuzenean zure aurrean duzun erabakiarekin bat datorren gaira.',
    readingIn: (label) => `${label} hizkuntzan irakurtzen. Aldatu hizkuntza goiburuko hautatzailetik.`,
    frontMatter: 'Sarrera-atala',
    part: (n) => `${n}. zatia`,
    reference: 'Erreferentziak'
  },
  topic: {
    topicEyebrow: (n) => `Gaia ${n}`,
    paginationLabel: 'Gaia',
    onThisPage: 'Orri honetan',
    previous: 'Aurrekoa',
    next: 'Hurrengoa'
  },
  links: { label: 'Estekak', skills: 'Adimen artifizialaren trebetasunak', llms: 'Adimen artifizialeko agenteentzat (llms.txt)', issues: 'Jakinarazi arazo bat' },
  results: {
    label: 'Bilaketaren emaitzak',
    heading: (q) => `Bilaketa: ${q}`,
    searching: 'Bilatzen…',
    none: (q) => `Ez da emaitzarik aurkitu “${q}” bilaketarako.`,
    browse: 'Arakatu edukia',
    failed: 'Ezin izan da bilaketa-indizea kargatu.',
    count: (n, more) => `${n}${more ? '+' : ''} emaitza`,
    button: 'Bilatu'
  },
  footer: {
    tagline:
      'gobernuan eta gizarte-sektorean balio publikoa sortzeko jardunbide egokien eskuliburu praktikoa, mundu osoko irismenarekin.',
    sourceAndContributions: 'Iturria eta ekarpenak:',
    builtWith: 'Hauekin eraikia:',
    ledBy: 'Zuzendaria:'
  }
};

const guUi: UiStrings = {
  siteTitle: 'જાહેર મૂલ્ય માર્ગદર્શિકા',
  skipToContent: 'મુખ્ય સામગ્રી પર જાઓ',
  nav: { contents: 'અનુક્રમણિકા', glossary: 'શબ્દાવલિ', index: 'સૂચિ', source: 'સ્રોત' },
  breadcrumb: { home: 'મુખ્ય પૃષ્ઠ', contents: 'અનુક્રમણિકા' },
  picker: { theme: 'થીમ', locale: 'ભાષા', textSize: 'લખાણનું કદ', share: 'શેર કરો',
    search: 'શોધો',
    searchInput: 'માર્ગદર્શિકામાં શોધો',
    searchSubmit: 'શોધ સબમિટ કરો'
  },
  share: {
    emailLink: 'લિંક ઇમેઇલ કરો',
    shareOnLinkedIn: 'LinkedIn પર શેર કરો',
    shareOnReddit: 'Reddit પર શેર કરો',
    shareOnBluesky: 'Bluesky પર શેર કરો',
    shareOnMastodon: 'Mastodon પર શેર કરો',
    copyLink: 'લિંક કૉપિ કરો',
    copied: 'કૉપિ થઈ ગયું!',
    copyFailed: 'કૉપિ થઈ શક્યું નહીં — તેને બદલે એડ્રેસ બારમાંનું સરનામું કૉપિ કરો'
  },
  contents: {
    pageTitle: 'અનુક્રમણિકા',
    lead: 'દરેક વિષય પોતાનામાં સંપૂર્ણ છે. જાહેર મૂલ્યના અભ્યાસક્રમ તરીકે શરૂઆતથી અંત સુધી વાંચો, અથવા તમારી સામેના નિર્ણયને અનુરૂપ વિષય પર સીધા જાઓ.',
    readingIn: (label) => `${label} માં વાંચી રહ્યા છો. હેડરમાંના ભાષા પસંદગીકારથી ભાષા બદલો.`,
    frontMatter: 'પ્રારંભિક સામગ્રી',
    part: (n) => `ભાગ ${n}`,
    reference: 'સંદર્ભ'
  },
  topic: {
    topicEyebrow: (n) => `વિષય ${n}`,
    paginationLabel: 'વિષય',
    onThisPage: 'આ પૃષ્ઠ પર',
    previous: 'પાછળનું',
    next: 'આગળનું'
  },
  links: { label: 'લિંક્સ', skills: 'AI સ્કિલ્સ', llms: 'AI એજન્ટો માટે (llms.txt)', issues: 'સમસ્યા નોંધાવો' },
  results: {
    label: 'શોધ પરિણામો',
    heading: (q) => `શોધ: ${q}`,
    searching: 'શોધી રહ્યા છીએ…',
    none: (q) => `“${q}” માટે કોઈ પરિણામ મળ્યું નથી.`,
    browse: 'અનુક્રમણિકા જુઓ',
    failed: 'શોધ સૂચિ લોડ થઈ શકી નથી.',
    count: (n, more) => `${n}${more ? '+' : ''} પરિણામ`,
    button: 'શોધો'
  },
  footer: {
    tagline:
      'સરકાર અને સામાજિક ક્ષેત્રમાં જાહેર મૂલ્ય સર્જવા માટેની શ્રેષ્ઠ પદ્ધતિઓની વ્યવહારુ માર્ગદર્શિકા, જેનો વ્યાપ સમગ્ર વિશ્વમાં છે.',
    sourceAndContributions: 'સ્રોત અને યોગદાન:',
    builtWith: 'આના વડે બનાવેલ:',
    ledBy: 'નેતૃત્વ:'
  }
};

const haUi: UiStrings = {
  siteTitle: "Jagorar Darajar Jama'a",
  skipToContent: "Tsallake zuwa babban abin da ke ciki",
  nav: { contents: "Abubuwan da ke ciki", glossary: "Ƙamus", index: "Fihirisa", source: "Tushe" },
  breadcrumb: { home: "Shafin farko", contents: "Abubuwan da ke ciki" },
  picker: { theme: "Salo", locale: "Harshe", textSize: "Girman rubutu", share: "Raba",
    search: "Bincike",
    searchInput: "Nemi a cikin jagoran",
    searchSubmit: "Aika bincike"
  },
  share: {
    emailLink: "Aika mahaɗi ta imel",
    shareOnLinkedIn: "Raba a LinkedIn",
    shareOnReddit: "Raba a Reddit",
    shareOnBluesky: "Raba a Bluesky",
    shareOnMastodon: "Raba a Mastodon",
    copyLink: "Kwafi mahaɗi",
    copied: "An kwafa!",
    copyFailed: "Kwafin bai yi nasara ba — a kwafi adireshin daga sandar adireshi"
  },
  contents: {
    pageTitle: "Abubuwan da ke ciki",
    lead: "Kowane batu cikakke ne da kansa. A karanta daga farko zuwa ƙarshe don samun cikakken kwas kan darajar jama'a, ko a je kai tsaye zuwa batun da ya dace da shawarar da ke gabanka.",
    readingIn: (label) => `Kana karantawa da ${label}. Ka canza harshe daga zaɓin harshe da ke saman shafi.`,
    frontMatter: "Gabatarwa",
    part: (n) => `Sashe na ${n}`,
    reference: "Bayanan nuni"
  },
  topic: {
    topicEyebrow: (n) => `Batu ${n}`,
    paginationLabel: "Batu",
    onThisPage: "A wannan shafi",
    previous: "Na baya",
    next: "Na gaba"
  },
  links: { label: "Mahaɗai", skills: "Ƙwarewar AI", llms: "Ga wakilan AI (llms.txt)", issues: "Bayar da rahoton matsala" },
  results: {
    label: "Sakamakon bincike",
    heading: (q) => `Bincike: ${q}`,
    searching: "Ana bincike…",
    none: (q) => `Babu sakamako ga “${q}”.`,
    browse: "Bincika abubuwan da ke ciki",
    failed: "Ba a iya loda fihirisar bincike ba.",
    count: (n, more) => `${n}${more ? '+' : ''} sakamako`,
    button: "Bincika"
  },
  footer: {
    tagline:
      "jagorar aiki mai amfani na mafi kyawun ayyuka wajen ƙirƙirar darajar jama'a a gwamnati da fannin zamantakewa, mai fa'ida a faɗin duniya.",
    sourceAndContributions: "Tushe da gudummawa:",
    builtWith: "An gina da",
    ledBy: "Karkashin jagorancin"
  }
};

const heUi: UiStrings = {
  siteTitle: "המדריך לערך ציבורי",
  skipToContent: "דלג לתוכן הראשי",
  nav: { contents: "תוכן העניינים", glossary: "מילון מונחים", index: "מפתח", source: "מקור" },
  breadcrumb: { home: "בית", contents: "תוכן העניינים" },
  picker: { theme: "ערכת נושא", locale: "שפה", textSize: "גודל טקסט", share: "שיתוף",
    search: "חיפוש",
    searchInput: "חיפוש במדריך",
    searchSubmit: "שליחת החיפוש"
  },
  share: {
    emailLink: "שליחת הקישור בדוא״ל",
    shareOnLinkedIn: "שיתוף ב-LinkedIn",
    shareOnReddit: "שיתוף ב-Reddit",
    shareOnBluesky: "שיתוף ב-Bluesky",
    shareOnMastodon: "שיתוף ב-Mastodon",
    copyLink: "העתקת הקישור",
    copied: "הועתק!",
    copyFailed: "ההעתקה נכשלה — העתיקו את הכתובת משורת הכתובת"
  },
  contents: {
    pageTitle: "תוכן העניינים",
    lead: "כל נושא עומד בפני עצמו. אפשר לקרוא ברצף כקורס בערך ציבורי, או לעבור ישירות לנושא התואם את ההחלטה העומדת לפניכם.",
    readingIn: (label) => `הקריאה ב${label}. ניתן להחליף שפה בבורר השפה שבכותרת העליונה.`,
    frontMatter: "פתיח",
    part: (n) => `חלק ${n}`,
    reference: "מראי מקום"
  },
  topic: {
    topicEyebrow: (n) => `נושא ${n}`,
    paginationLabel: "נושא",
    onThisPage: "בעמוד זה",
    previous: "הקודם",
    next: "הבא"
  },
  links: { label: "קישורים", skills: "כישורי בינה מלאכותית", llms: "לסוכני בינה מלאכותית (llms.txt)", issues: "דיווח על בעיה" },
  results: {
    label: "תוצאות חיפוש",
    heading: (q) => `חיפוש: ${q}`,
    searching: "מחפש…",
    none: (q) => `לא נמצאו תוצאות עבור ”${q}“.`,
    browse: "עיון בתוכן העניינים",
    failed: "לא ניתן היה לטעון את אינדקס החיפוש.",
    count: (n, more) => (n === 1 && !more ? "תוצאה אחת" : `${n}${more ? '+' : ''} תוצאות`),
    button: "חיפוש"
  },
  footer: {
    tagline:
      "מדריך מעשי לשיטות עבודה מיטביות ליצירת ערך ציבורי בממשל ובמגזר החברתי, בהיקף עולמי.",
    sourceAndContributions: "מקור ותרומות:",
    builtWith: "נבנה באמצעות",
    ledBy: "בהובלת"
  }
};

const hrUi: UiStrings = {
  siteTitle: 'Vodič kroz javnu vrijednost',
  skipToContent: 'Preskoči na glavni sadržaj',
  nav: { contents: 'Sadržaj', glossary: 'Pojmovnik', index: 'Kazalo', source: 'Izvor' },
  breadcrumb: { home: 'Početna', contents: 'Sadržaj' },
  picker: { theme: 'Tema prikaza', locale: 'Jezik', textSize: 'Veličina teksta', share: 'Podijeli',
    search: 'Pretraži',
    searchInput: 'Pretražite vodič',
    searchSubmit: 'Pošalji pretragu'
  },
  share: {
    emailLink: 'Pošalji poveznicu e-poštom',
    shareOnLinkedIn: 'Podijeli na LinkedInu',
    shareOnReddit: 'Podijeli na Redditu',
    shareOnBluesky: 'Podijeli na Blueskyju',
    shareOnMastodon: 'Podijeli na Mastodonu',
    copyLink: 'Kopiraj poveznicu',
    copied: 'Kopirano!',
    copyFailed: 'Kopiranje nije uspjelo – umjesto toga kopirajte adresu iz adresne trake'
  },
  contents: {
    pageTitle: 'Sadržaj',
    lead: 'Svaka je tema zaokružena cjelina. Čitajte od početka do kraja kao tečaj o javnoj vrijednosti ili idite izravno na temu koja odgovara odluci pred vama.',
    readingIn: (label) => `Čitate na jeziku: ${label}. Jezik promijenite u izborniku jezika u zaglavlju.`,
    frontMatter: 'Uvodni dio',
    part: (n) => `Dio ${n}`,
    reference: 'Referentni dio'
  },
  topic: {
    topicEyebrow: (n) => `Tema ${n}`,
    paginationLabel: 'Tema',
    onThisPage: 'Na ovoj stranici',
    previous: 'Prethodna',
    next: 'Sljedeća'
  },
  links: { label: 'Poveznice', skills: 'Vještine za umjetnu inteligenciju', llms: 'Za AI agente (llms.txt)', issues: 'Prijavite problem' },
  results: {
    label: 'Rezultati pretrage',
    heading: (q) => `Pretraga: ${q}`,
    searching: 'Pretraživanje…',
    none: (q) => `Nema rezultata za „${q}”.`,
    browse: 'Pregledajte sadržaj',
    failed: 'Indeks pretraživanja nije se mogao učitati.',
    count: (n, more) => {
      const m10 = n % 10, m100 = n % 100;
      const one = !more && m10 === 1 && m100 !== 11;
      return `${n}${more ? '+' : ''} ${one ? 'rezultat' : 'rezultata'}`;
    },
    button: 'Pretraži'
  },
  footer: {
    tagline:
      'praktični priručnik najboljih praksi za stvaranje javne vrijednosti u državnoj upravi i društvenom sektoru, s globalnim dosegom.',
    sourceAndContributions: 'Izvor i doprinosi:',
    builtWith: 'Izrađeno pomoću:',
    ledBy: 'Voditelj:'
  }
};

const huUi: UiStrings = {
  siteTitle: 'Közérték-útmutató',
  skipToContent: 'Ugrás a fő tartalomhoz',
  nav: { contents: 'Tartalom', glossary: 'Szójegyzék', index: 'Tárgymutató', source: 'Forrás' },
  breadcrumb: { home: 'Főoldal', contents: 'Tartalom' },
  picker: { theme: 'Megjelenés', locale: 'Nyelv', textSize: 'Szövegméret', share: 'Megosztás',
    search: 'Keresés',
    searchInput: 'Keresés az útmutatóban',
    searchSubmit: 'Keresés indítása'
  },
  share: {
    emailLink: 'Hivatkozás küldése e-mailben',
    shareOnLinkedIn: 'Megosztás a LinkedIn-en',
    shareOnReddit: 'Megosztás a Redditen',
    shareOnBluesky: 'Megosztás a Bluesky-on',
    shareOnMastodon: 'Megosztás a Mastodonon',
    copyLink: 'Hivatkozás másolása',
    copied: 'Átmásolva!',
    copyFailed: 'A másolás nem sikerült — másolja ki inkább a címsor tartalmát'
  },
  contents: {
    pageTitle: 'Tartalom',
    lead: 'Minden téma önállóan is megáll. Olvassa végig a közértékről szóló tanfolyamként, vagy ugorjon közvetlenül ahhoz a témához, amely az Ön előtt álló döntéshez illik.',
    readingIn: (label) => `Olvasási nyelv: ${label}. A nyelvet a fejléc nyelvválasztójával válthatja.`,
    frontMatter: 'Bevezető rész',
    part: (n) => `${n}. rész`,
    reference: 'Hivatkozások'
  },
  topic: {
    topicEyebrow: (n) => `Téma ${n}`,
    paginationLabel: 'Téma',
    onThisPage: 'Ezen az oldalon',
    previous: 'Előző',
    next: 'Következő'
  },
  links: { label: 'Hivatkozások', skills: 'MI-képességek', llms: 'MI-ügynököknek (llms.txt)', issues: 'Hiba bejelentése' },
  results: {
    label: 'Keresési találatok',
    heading: (q) => `Keresés: ${q}`,
    searching: 'Keresés…',
    none: (q) => `Nincs találat a(z) „${q}” kifejezésre.`,
    browse: 'Tartalom böngészése',
    failed: 'A keresési indexet nem sikerült betölteni.',
    count: (n, more) => `${n}${more ? '+' : ''} találat`,
    button: 'Keresés'
  },
  footer: {
    tagline:
      'gyakorlati kézikönyv a közérték megteremtésének bevált módszereiről a kormányzatban és a társadalmi szektorban, világszintű hatókörrel.',
    sourceAndContributions: 'Forrás és közreműködés:',
    builtWith: 'Készült ezzel:',
    ledBy: 'Vezeti:'
  }
};

const jvUi: UiStrings = {
  siteTitle: 'Pandhuan Nilai Publik',
  skipToContent: 'Langsung menyang isi utama',
  nav: { contents: 'Daftar Isi', glossary: 'Glosarium', index: 'Indeks', source: 'Sumber' },
  breadcrumb: { home: 'Ngarep', contents: 'Daftar Isi' },
  picker: { theme: 'Tema', locale: 'Basa', textSize: 'Ukuran teks', share: 'Bagekake',
    search: 'Golek',
    searchInput: 'Golek ing pandhuan',
    searchSubmit: 'Kirim panelusuran'
  },
  share: {
    emailLink: 'Kirim Tautan lumantar Email',
    shareOnLinkedIn: 'Bagekake ing LinkedIn',
    shareOnReddit: 'Bagekake ing Reddit',
    shareOnBluesky: 'Bagekake ing Bluesky',
    shareOnMastodon: 'Bagekake ing Mastodon',
    copyLink: 'Salin Tautan',
    copied: 'Wis disalin!',
    copyFailed: 'Panyalinan gagal — mangga salin alamat saka bar alamat'
  },
  contents: {
    pageTitle: 'Daftar Isi',
    lead: 'Saben topik bisa dibaca kanthi mandhiri. Mangga waca saka wiwitan nganti pungkasan minangka kursus babagan nilai publik, utawa langsung menyang topik sing cocog karo keputusan sing kaadhepi.',
    readingIn: (label) => `Maca ing ${label}. Basa bisa diowahi saka pamilih ing sirah kaca.`,
    frontMatter: 'Bab pambuka',
    part: (n) => `Bagian ${n}`,
    reference: 'Rujukan'
  },
  topic: {
    topicEyebrow: (n) => `Topik ${n}`,
    paginationLabel: 'Topik',
    onThisPage: 'Ing kaca iki',
    previous: 'Sadurunge',
    next: 'Sabanjure'
  },
  links: { label: 'Tautan', skills: 'Kaprigelan AI', llms: 'Kanggo agen AI (llms.txt)', issues: 'Laporake masalah' },
  results: {
    label: 'Asil panelusuran',
    heading: (q) => `Panelusuran: ${q}`,
    searching: 'Lagi nggolek…',
    none: (q) => `Ora ana asil kanggo “${q}”.`,
    browse: 'Jelajahi daftar isi',
    failed: 'Indeks panelusuran ora bisa dimuat.',
    count: (n, more) => `${n}${more ? '+' : ''} asil`,
    button: 'Golek'
  },
  footer: {
    tagline:
      'buku pandhuan praktis babagan praktik paling apik kanggo nggawe nilai publik ing pamarentahan lan sektor sosial, kanthi jangkoan sa-donya.',
    sourceAndContributions: 'Sumber lan kontribusi:',
    builtWith: 'Dibangun nganggo',
    ledBy: 'Dipimpin dening'
  }
};

const kmUi: UiStrings = {
  siteTitle: 'មគ្គុទ្ទេសក៍តម្លៃសាធារណៈ',
  skipToContent: 'រំលងទៅមាតិកាសំខាន់',
  nav: { contents: 'មាតិកា', glossary: 'សទ្ទានុក្រម', index: 'លិបិក្រម', source: 'ប្រភព' },
  breadcrumb: { home: 'ទំព័រដើម', contents: 'មាតិកា' },
  picker: { theme: 'រចនាប័ទ្ម', locale: 'ភាសា', textSize: 'ទំហំអក្សរ', share: 'ចែករំលែក',
    search: 'ស្វែងរក',
    searchInput: 'ស្វែងរកក្នុងមគ្គុទ្ទេសក៍',
    searchSubmit: 'ដាក់ស្នើការស្វែងរក'
  },
  share: {
    emailLink: 'ផ្ញើតំណតាមអ៊ីមែល',
    shareOnLinkedIn: 'ចែករំលែកលើ LinkedIn',
    shareOnReddit: 'ចែករំលែកលើ Reddit',
    shareOnBluesky: 'ចែករំលែកលើ Bluesky',
    shareOnMastodon: 'ចែករំលែកលើ Mastodon',
    copyLink: 'ចម្លងតំណ',
    copied: 'បានចម្លង!',
    copyFailed: 'ចម្លងមិនបានសម្រេច – សូមចម្លងអាសយដ្ឋានពីរបារអាសយដ្ឋានជំនួសវិញ'
  },
  contents: {
    pageTitle: 'មាតិកា',
    lead: 'ប្រធានបទនីមួយៗមានខ្លឹមសារពេញលេញក្នុងខ្លួនឯង។ លោកអ្នកអាចអានពីដើមដល់ចប់ជាវគ្គសិក្សាស្តីពីតម្លៃសាធារណៈ ឬចូលទៅកាន់ប្រធានបទដែលត្រូវនឹងការសម្រេចចិត្តនៅចំពោះមុខលោកអ្នកដោយផ្ទាល់ក៏បាន។',
    readingIn: (label) => `កំពុងអានជា${label}។ សូមប្តូរភាសាតាមរយៈប្រអប់ជ្រើសរើសភាសានៅផ្នែកក្បាលទំព័រ។`,
    frontMatter: 'បុព្វកថា',
    part: (n) => `ផ្នែកទី ${n}`,
    reference: 'ឯកសារយោង'
  },
  topic: {
    topicEyebrow: (n) => `ប្រធានបទ ${n}`,
    paginationLabel: 'ប្រធានបទ',
    onThisPage: 'ក្នុងទំព័រនេះ',
    previous: 'មុន',
    next: 'បន្ទាប់'
  },
  links: { label: 'តំណ', skills: 'ជំនាញសម្រាប់ AI', llms: 'សម្រាប់ភ្នាក់ងារ AI (llms.txt)', issues: 'រាយការណ៍បញ្ហា' },
  results: {
    label: 'លទ្ធផលស្វែងរក',
    heading: (q) => `ស្វែងរក៖ ${q}`,
    searching: 'កំពុងស្វែងរក…',
    none: (q) => `រកមិនឃើញលទ្ធផលសម្រាប់ “${q}” ទេ។`,
    browse: 'រុករកមាតិកា',
    failed: 'មិនអាចផ្ទុកលិបិក្រមស្វែងរកបានទេ។',
    count: (n, more) => `${n}${more ? '+' : ''} លទ្ធផល`,
    button: 'ស្វែងរក'
  },
  footer: {
    tagline:
      'សៀវភៅណែនាំជាក់ស្តែងស្តីពីការអនុវត្តល្អបំផុតសម្រាប់បង្កើតតម្លៃសាធារណៈក្នុងរដ្ឋាភិបាល និងវិស័យសង្គម ដែលមានវិសាលភាពទូទាំងពិភពលោក។',
    sourceAndContributions: 'ប្រភព និងការរួមចំណែក៖',
    builtWith: 'បង្កើតឡើងដោយប្រើ៖',
    ledBy: 'ដឹកនាំដោយ៖'
  }
};

const knUi: UiStrings = {
  siteTitle: 'ಸಾರ್ವಜನಿಕ ಮೌಲ್ಯ ಮಾರ್ಗದರ್ಶಿ',
  skipToContent: 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ',
  nav: { contents: 'ವಿಷಯಸೂಚಿ', glossary: 'ಪದಕೋಶ', index: 'ಅನುಕ್ರಮಣಿಕೆ', source: 'ಮೂಲ' },
  breadcrumb: { home: 'ಮುಖಪುಟ', contents: 'ವಿಷಯಸೂಚಿ' },
  picker: { theme: 'ಥೀಮ್', locale: 'ಭಾಷೆ', textSize: 'ಅಕ್ಷರ ಗಾತ್ರ', share: 'ಹಂಚಿಕೊಳ್ಳಿ',
    search: 'ಹುಡುಕಿ',
    searchInput: 'ಮಾರ್ಗದರ್ಶಿಯಲ್ಲಿ ಹುಡುಕಿ',
    searchSubmit: 'ಹುಡುಕಾಟ ಸಲ್ಲಿಸಿ'
  },
  share: {
    emailLink: 'ಲಿಂಕ್ ಅನ್ನು ಇಮೇಲ್ ಮಾಡಿ',
    shareOnLinkedIn: 'LinkedIn ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
    shareOnReddit: 'Reddit ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
    shareOnBluesky: 'Bluesky ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
    shareOnMastodon: 'Mastodon ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
    copyLink: 'ಲಿಂಕ್ ನಕಲಿಸಿ',
    copied: 'ನಕಲಿಸಲಾಗಿದೆ!',
    copyFailed: 'ನಕಲಿಸಲು ಆಗಲಿಲ್ಲ — ಬದಲಿಗೆ ವಿಳಾಸ ಪಟ್ಟಿಯಿಂದ ವಿಳಾಸವನ್ನು ನಕಲಿಸಿ'
  },
  contents: {
    pageTitle: 'ವಿಷಯಸೂಚಿ',
    lead: 'ಪ್ರತಿಯೊಂದು ವಿಷಯವೂ ಸ್ವಯಂಪೂರ್ಣವಾಗಿದೆ. ಸಾರ್ವಜನಿಕ ಮೌಲ್ಯದ ಕುರಿತ ಪಠ್ಯಕ್ರಮದಂತೆ ಮೊದಲಿನಿಂದ ಕೊನೆಯವರೆಗೆ ಓದಿ, ಅಥವಾ ನಿಮ್ಮ ಮುಂದಿರುವ ನಿರ್ಧಾರಕ್ಕೆ ಹೊಂದುವ ವಿಷಯಕ್ಕೆ ನೇರವಾಗಿ ಹೋಗಿ.',
    readingIn: (label) => `${label} ಭಾಷೆಯಲ್ಲಿ ಓದುತ್ತಿದ್ದೀರಿ. ಶೀರ್ಷಿಕೆಯಲ್ಲಿರುವ ಭಾಷಾ ಆಯ್ಕೆಯಿಂದ ಭಾಷೆಯನ್ನು ಬದಲಿಸಿ.`,
    frontMatter: 'ಮುನ್ನುಡಿ ವಿಭಾಗ',
    part: (n) => `ಭಾಗ ${n}`,
    reference: 'ಉಲ್ಲೇಖ'
  },
  topic: {
    topicEyebrow: (n) => `ವಿಷಯ ${n}`,
    paginationLabel: 'ವಿಷಯ',
    onThisPage: 'ಈ ಪುಟದಲ್ಲಿ',
    previous: 'ಹಿಂದಿನದು',
    next: 'ಮುಂದಿನದು'
  },
  links: { label: 'ಲಿಂಕ್‌ಗಳು', skills: 'AI ಕೌಶಲಗಳು', llms: 'AI ಏಜೆಂಟ್‌ಗಳಿಗಾಗಿ (llms.txt)', issues: 'ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ' },
  results: {
    label: 'ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು',
    heading: (q) => `ಹುಡುಕಾಟ: ${q}`,
    searching: 'ಹುಡುಕಲಾಗುತ್ತಿದೆ…',
    none: (q) => `“${q}” ಗಾಗಿ ಯಾವುದೇ ಫಲಿತಾಂಶಗಳಿಲ್ಲ.`,
    browse: 'ವಿಷಯಸೂಚಿಯನ್ನು ನೋಡಿ',
    failed: 'ಹುಡುಕಾಟ ಸೂಚಿಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    count: (n, more) => `${n}${more ? '+' : ''} ಫಲಿತಾಂಶ${n === 1 ? '' : 'ಗಳು'}`,
    button: 'ಹುಡುಕಿ'
  },
  footer: {
    tagline:
      'ಸರ್ಕಾರ ಮತ್ತು ಸಾಮಾಜಿಕ ಕ್ಷೇತ್ರದಲ್ಲಿ ಸಾರ್ವಜನಿಕ ಮೌಲ್ಯವನ್ನು ಸೃಷ್ಟಿಸಲು ಅತ್ಯುತ್ತಮ ಪದ್ಧತಿಗಳ ಪ್ರಾಯೋಗಿಕ ಕೈಪಿಡಿ, ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ವಿಶ್ವವ್ಯಾಪಿ.',
    sourceAndContributions: 'ಮೂಲ ಮತ್ತು ಕೊಡುಗೆಗಳು:',
    builtWith: 'ಇದನ್ನು ಬಳಸಿ ನಿರ್ಮಿಸಲಾಗಿದೆ:',
    ledBy: 'ನೇತೃತ್ವ:'
  }
};

const bhoIn: UiStrings = {
  siteTitle: 'सार्वजनिक मूल्य मार्गदर्शिका',
  skipToContent: 'मुख्य सामग्री पर जाईं',
  nav: { contents: 'विषय-सूची', glossary: 'शब्दावली', index: 'अनुक्रमणिका', source: 'स्रोत' },
  breadcrumb: { home: 'मुख्य पन्ना', contents: 'विषय-सूची' },
  picker: { theme: 'थीम', locale: 'भाषा', textSize: 'पाठ के आकार', share: 'साझा करीं',
    search: 'खोजीं',
    searchInput: 'मार्गदर्शिका में खोजीं',
    searchSubmit: 'खोज भेजीं'
  },
  share: {
    emailLink: 'ईमेल से लिंक भेजीं',
    shareOnLinkedIn: 'LinkedIn पर साझा करीं',
    shareOnReddit: 'Reddit पर साझा करीं',
    shareOnBluesky: 'Bluesky पर साझा करीं',
    shareOnMastodon: 'Mastodon पर साझा करीं',
    copyLink: 'लिंक कॉपी करीं',
    copied: 'कॉपी हो गइल!',
    copyFailed: 'कॉपी ना भइल — एकर बदले पता पट्टी से कॉपी करीं'
  },
  contents: {
    pageTitle: 'विषय-सूची',
    lead: 'हर विषय अपने में पूरा बा। सार्वजनिक मूल्य के पाठ्यक्रम के रूप में शुरू से आखिर तक पढ़ीं, भा सीधे ओह विषय पर जाईं जे रउआ सामने के फैसला से मेल खाला।',
    readingIn: (label) => `रउआ ${label} में पढ़ रहल बानी। ऊपर के चुनाव से भाषा बदलीं।`,
    frontMatter: 'शुरुआती सामग्री',
    part: (n) => `भाग ${n}`,
    reference: 'संदर्भ'
  },
  topic: {
    topicEyebrow: (n) => `विषय ${n}`,
    paginationLabel: 'विषय',
    onThisPage: 'एह पन्ना पर',
    previous: 'पिछला',
    next: 'अगिला'
  },
  links: { label: 'लिंक', skills: 'एआई कौशल', llms: 'एआई एजेंट खातिर (llms.txt)', issues: 'समस्या बताईं' },
  results: {
    label: 'खोज नतीजा',
    heading: (q) => `खोज: ${q}`,
    searching: 'खोजल जा रहल बा…',
    none: (q) => `“${q}” खातिर कवनो नतीजा ना मिलल।`,
    browse: 'विषय-सूची देखीं',
    failed: 'खोज सूचकांक लोड ना हो सकल।',
    count: (n, more) => `${n}${more ? '+' : ''} नतीजा`,
    button: 'खोजीं'
  },
  footer: {
    tagline:
      'सरकार आ सामाजिक क्षेत्र में सार्वजनिक मूल्य बनावे के सर्वोत्तम अभ्यास के एगो व्यावहारिक पुस्तिका, पूरा दुनिया के दायरा में।',
    sourceAndContributions: 'स्रोत आ योगदान:',
    builtWith: 'एकरा से बनल',
    ledBy: 'अगुआई:'
  }
};

const lbLu: UiStrings = {
  siteTitle: 'Guide zum ëffentleche Wäert',
  skipToContent: 'Direkt bei den Haaptinhalt',
  nav: { contents: 'Inhalt', glossary: 'Glossar', index: 'Register', source: 'Quell' },
  breadcrumb: { home: 'Haaptsäit', contents: 'Inhalt' },
  picker: { theme: 'Design', locale: 'Sprooch', textSize: 'Schrëftgréisst', share: 'Deelen',
    search: 'Sichen',
    searchInput: 'Am Guide sichen',
    searchSubmit: 'Sich ofschécken'
  },
  share: {
    emailLink: 'Link per E-Mail schécken',
    shareOnLinkedIn: 'Op LinkedIn deelen',
    shareOnReddit: 'Op Reddit deelen',
    shareOnBluesky: 'Op Bluesky deelen',
    shareOnMastodon: 'Op Mastodon deelen',
    copyLink: 'Link kopéieren',
    copied: 'Kopéiert!',
    copyFailed: 'Kopéiere gescheitert — kopéiert d’Adress aus der Adresszeil'
  },
  contents: {
    pageTitle: 'Inhalt',
    lead: 'All Thema steet fir sech. Liest vun Ufank bis Enn als Cours iwwer den ëffentleche Wäert, oder gitt direkt bei dat Thema, dat zu der Decisioun passt, virun där Dir stitt.',
    readingIn: (label) => `Dir liest op ${label}. Wiesselt d’Sprooch iwwer de Wieler am Kapp vun der Säit.`,
    frontMatter: 'Virwuert',
    part: (n) => `Deel ${n}`,
    reference: 'Referenz'
  },
  topic: {
    topicEyebrow: (n) => `Thema ${n}`,
    paginationLabel: 'Themen',
    onThisPage: 'Op dëser Säit',
    previous: 'Virdrun',
    next: 'Nächst'
  },
  links: { label: 'Linken', skills: 'KI-Skills', llms: 'Fir KI-Agenten (llms.txt)', issues: 'E Problem mellen' },
  results: {
    label: 'Sichresultater',
    heading: (q) => `Sich: ${q}`,
    searching: 'Gëtt gesicht…',
    none: (q) => `Keng Resultater fir „${q}“.`,
    browse: 'Den Inhalt duerchkucken',
    failed: 'De Sichindex konnt net gelueden ginn.',
    count: (n, more) => `${n}${more ? '+' : ''} Resultater`,
    button: 'Sichen'
  },
  footer: {
    tagline:
      'E praktesche Guide zu de beschte Praktike fir ëffentleche Wäert an der Regierung an am Sozialsecteur ze schafen, mat weltwäitem Bléck.',
    sourceAndContributions: 'Quell a Bäiträg:',
    builtWith: 'Gebaut mat',
    ledBy: 'Geleet vun:'
  }
};

const ltLt: UiStrings = {
  siteTitle: 'Viešosios vertės vadovas',
  skipToContent: 'Pereiti prie pagrindinio turinio',
  nav: { contents: 'Turinys', glossary: 'Žodynėlis', index: 'Rodyklė', source: 'Šaltinis' },
  breadcrumb: { home: 'Pradžia', contents: 'Turinys' },
  picker: { theme: 'Apipavidalinimas', locale: 'Kalba', textSize: 'Teksto dydis', share: 'Dalytis',
    search: 'Paieška',
    searchInput: 'Ieškoti vadove',
    searchSubmit: 'Vykdyti paiešką'
  },
  share: {
    emailLink: 'Siųsti nuorodą el. paštu',
    shareOnLinkedIn: 'Dalytis LinkedIn',
    shareOnReddit: 'Dalytis Reddit',
    shareOnBluesky: 'Dalytis Bluesky',
    shareOnMastodon: 'Dalytis Mastodon',
    copyLink: 'Kopijuoti nuorodą',
    copied: 'Nukopijuota!',
    copyFailed: 'Nukopijuoti nepavyko — nukopijuokite adresą iš adreso juostos'
  },
  contents: {
    pageTitle: 'Turinys',
    lead: 'Kiekviena tema savarankiška. Skaitykite nuo pradžios iki galo kaip viešosios vertės kursą arba eikite tiesiai prie temos, atitinkančios jūsų laukiantį sprendimą.',
    readingIn: (label) => `Skaitote lokalę ${label}. Kalbą pakeiskite parinkikliu puslapio viršuje.`,
    frontMatter: 'Įžanginė dalis',
    part: (n) => `${n} dalis`,
    reference: 'Informacija'
  },
  topic: {
    topicEyebrow: (n) => `Tema ${n}`,
    paginationLabel: 'Temos',
    onThisPage: 'Šiame puslapyje',
    previous: 'Ankstesnė',
    next: 'Kita'
  },
  links: { label: 'Nuorodos', skills: 'DI įgūdžiai', llms: 'DI agentams (llms.txt)', issues: 'Pranešti apie problemą' },
  results: {
    label: 'Paieškos rezultatai',
    heading: (q) => `Paieška: ${q}`,
    searching: 'Ieškoma…',
    none: (q) => `Pagal „${q}“ nieko nerasta.`,
    browse: 'Naršyti turinį',
    failed: 'Nepavyko įkelti paieškos rodyklės.',
    count: (n, more) => `Rezultatų: ${n}${more ? '+' : ''}`,
    button: 'Ieškoti'
  },
  footer: {
    tagline:
      'Praktinis vadovas apie geriausią viešosios vertės kūrimo praktiką valdžioje ir socialiniame sektoriuje, žvelgiant į visą pasaulį.',
    sourceAndContributions: 'Šaltinis ir indėliai:',
    builtWith: 'Sukurta naudojant',
    ledBy: 'Vadovauja:'
  }
};

const lvLv: UiStrings = {
  siteTitle: 'Publiskās vērtības ceļvedis',
  skipToContent: 'Pāriet uz galveno saturu',
  nav: { contents: 'Saturs', glossary: 'Glosārijs', index: 'Rādītājs', source: 'Avots' },
  breadcrumb: { home: 'Sākums', contents: 'Saturs' },
  picker: { theme: 'Noformējums', locale: 'Valoda', textSize: 'Teksta lielums', share: 'Dalīties',
    search: 'Meklēšana',
    searchInput: 'Meklēt ceļvedī',
    searchSubmit: 'Veikt meklēšanu'
  },
  share: {
    emailLink: 'Sūtīt saiti pa e-pastu',
    shareOnLinkedIn: 'Dalīties LinkedIn',
    shareOnReddit: 'Dalīties Reddit',
    shareOnBluesky: 'Dalīties Bluesky',
    shareOnMastodon: 'Dalīties Mastodon',
    copyLink: 'Kopēt saiti',
    copied: 'Nokopēts!',
    copyFailed: 'Neizdevās nokopēt — nokopējiet adresi no adreses joslas'
  },
  contents: {
    pageTitle: 'Saturs',
    lead: 'Katra tēma ir patstāvīga. Lasiet no sākuma līdz beigām kā publiskās vērtības kursu vai ejiet tieši pie tēmas, kas atbilst jūsu priekšā esošajam lēmumam.',
    readingIn: (label) => `Jūs lasāt lokalizāciju ${label}. Valodu mainiet ar izvēlni lapas augšā.`,
    frontMatter: 'Ievaddaļa',
    part: (n) => `${n}. daļa`,
    reference: 'Uzziņas'
  },
  topic: {
    topicEyebrow: (n) => `Tēma ${n}`,
    paginationLabel: 'Tēmas',
    onThisPage: 'Šajā lapā',
    previous: 'Iepriekšējā',
    next: 'Nākamā'
  },
  links: { label: 'Saites', skills: 'MI prasmes', llms: 'MI aģentiem (llms.txt)', issues: 'Ziņot par problēmu' },
  results: {
    label: 'Meklēšanas rezultāti',
    heading: (q) => `Meklēšana: ${q}`,
    searching: 'Meklē…',
    none: (q) => `Pēc „${q}“ nekas netika atrasts.`,
    browse: 'Pārlūkot saturu',
    failed: 'Neizdevās ielādēt meklēšanas indeksu.',
    count: (n, more) => `Rezultāti: ${n}${more ? '+' : ''}`,
    button: 'Meklēt'
  },
  footer: {
    tagline:
      'Praktisks ceļvedis par labāko praksi publiskās vērtības radīšanā valdībā un sociālajā sektorā, ar skatu uz visu pasauli.',
    sourceAndContributions: 'Avots un ieguldījumi:',
    builtWith: 'Veidots ar',
    ledBy: 'Vada:'
  }
};

const mrIn: UiStrings = {
  siteTitle: 'सार्वजनिक मूल्य मार्गदर्शक',
  skipToContent: 'मुख्य मजकुराकडे जा',
  nav: { contents: 'अनुक्रमणिका', glossary: 'शब्दकोश', index: 'निर्देशसूची', source: 'स्रोत' },
  breadcrumb: { home: 'मुख्यपृष्ठ', contents: 'अनुक्रमणिका' },
  picker: { theme: 'थीम', locale: 'भाषा', textSize: 'अक्षराचा आकार', share: 'शेअर करा',
    search: 'शोध',
    searchInput: 'मार्गदर्शकात शोधा',
    searchSubmit: 'शोध सुरू करा'
  },
  share: {
    emailLink: 'दुवा ईमेलने पाठवा',
    shareOnLinkedIn: 'LinkedIn वर शेअर करा',
    shareOnReddit: 'Reddit वर शेअर करा',
    shareOnBluesky: 'Bluesky वर शेअर करा',
    shareOnMastodon: 'Mastodon वर शेअर करा',
    copyLink: 'दुवा कॉपी करा',
    copied: 'कॉपी झाला!',
    copyFailed: 'कॉपी करता आले नाही — पत्ता पट्टीतून पत्ता कॉपी करा'
  },
  contents: {
    pageTitle: 'अनुक्रमणिका',
    lead: 'प्रत्येक विषय स्वतंत्र आहे. सार्वजनिक मूल्याचा अभ्यासक्रम म्हणून सुरुवातीपासून शेवटापर्यंत वाचा, किंवा तुमच्यासमोरील निर्णयाशी जुळणाऱ्या विषयाकडे थेट जा.',
    readingIn: (label) => `तुम्ही ${label} आवृत्ती वाचत आहात. भाषा बदलण्यासाठी पानाच्या वरील पर्याय वापरा.`,
    frontMatter: 'प्रारंभिक भाग',
    part: (n) => `भाग ${n}`,
    reference: 'संदर्भ'
  },
  topic: {
    topicEyebrow: (n) => `विषय ${n}`,
    paginationLabel: 'विषय',
    onThisPage: 'या पानावर',
    previous: 'मागील',
    next: 'पुढील'
  },
  links: { label: 'दुवे', skills: 'AI कौशल्ये', llms: 'AI एजंटसाठी (llms.txt)', issues: 'समस्या कळवा' },
  results: {
    label: 'शोध निकाल',
    heading: (q) => `शोध: ${q}`,
    searching: 'शोधत आहे…',
    none: (q) => `“${q}” साठी काहीही आढळले नाही.`,
    browse: 'अनुक्रमणिका पाहा',
    failed: 'शोध निर्देशिका लोड करता आली नाही.',
    count: (n, more) => `निकाल: ${n}${more ? '+' : ''}`,
    button: 'शोधा'
  },
  footer: {
    tagline:
      'शासन आणि सामाजिक क्षेत्रात सार्वजनिक मूल्य निर्माण करण्याच्या सर्वोत्तम पद्धतींचे व्यावहारिक, जागतिक दृष्टीचे मार्गदर्शक.',
    sourceAndContributions: 'स्रोत आणि योगदान:',
    builtWith: 'यावर बांधलेले',
    ledBy: 'नेतृत्व:'
  }
};

const mtMt: UiStrings = {
  siteTitle: 'Gwida għall-Valur Pubbliku',
  skipToContent: 'Aqbeż għall-kontenut ewlieni',
  nav: { contents: 'Werrej', glossary: 'Glossarju', index: 'Indiċi', source: 'Sors' },
  breadcrumb: { home: 'Paġna ewlenija', contents: 'Werrej' },
  picker: { theme: 'Tema', locale: 'Lingwa', textSize: 'Daqs tat-test', share: 'Aqsam',
    search: 'Fittex',
    searchInput: 'Fittex fil-gwida',
    searchSubmit: 'Ibda t-tfittxija'
  },
  share: {
    emailLink: 'Ibgħat il-link bl-email',
    shareOnLinkedIn: 'Aqsam fuq LinkedIn',
    shareOnReddit: 'Aqsam fuq Reddit',
    shareOnBluesky: 'Aqsam fuq Bluesky',
    shareOnMastodon: 'Aqsam fuq Mastodon',
    copyLink: 'Ikkopja l-link',
    copied: 'Ikkupjat!',
    copyFailed: 'Ma stajniex nikkupjaw — ikkopja l-indirizz mill-bar tal-indirizz'
  },
  contents: {
    pageTitle: 'Werrej',
    lead: 'Kull suġġett jista\' jinqara waħdu. Aqra mill-bidu sal-aħħar bħala kors dwar il-valur pubbliku, jew mur direttament fis-suġġett li jaqbel mad-deċiżjoni li għandek quddiemek.',
    readingIn: (label) => `Qed taqra l-edizzjoni ${label}. Uża l-għażla fin-naħa ta\' fuq tal-paġna biex tibdel il-lingwa.`,
    frontMatter: 'Paġni tal-bidu',
    part: (n) => `Parti ${n}`,
    reference: 'Referenza'
  },
  topic: {
    topicEyebrow: (n) => `Suġġett ${n}`,
    paginationLabel: 'Suġġetti',
    onThisPage: 'F\'din il-paġna',
    previous: 'Preċedenti',
    next: 'Li jmiss'
  },
  links: { label: 'Links', skills: 'Ħiliet tal-IA', llms: 'Għall-aġenti tal-IA (llms.txt)', issues: 'Irrapporta problema' },
  results: {
    label: 'Riżultati tat-tfittxija',
    heading: (q) => `Tfittxija: ${q}`,
    searching: 'Qed infittxu…',
    none: (q) => `Ma nstab xejn għal “${q}”.`,
    browse: 'Ara l-werrej',
    failed: 'Ma stajniex ntellgħu l-indiċi tat-tfittxija.',
    count: (n, more) => `Riżultati: ${n}${more ? '+' : ''}`,
    button: 'Fittex'
  },
  footer: {
    tagline:
      'Gwida prattika, b\'perspettiva globali, għall-aħjar prattiki fil-ħolqien tal-valur pubbliku fil-gvern u fis-settur soċjali.',
    sourceAndContributions: 'Sors u kontribuzzjonijiet:',
    builtWith: 'Mibni bi',
    ledBy: 'Immexxi minn'
  }
};

const pa001: UiStrings = {
  siteTitle: 'ਜਨਤਕ ਮੁੱਲ ਗਾਈਡ',
  skipToContent: 'ਮੁੱਖ ਸਮੱਗਰੀ ਤੇ ਜਾਓ',
  nav: { contents: 'ਸੂਚੀ', glossary: 'ਸ਼ਬਦਾਵਲੀ', index: 'ਸੂਚਕ-ਅੰਕ', source: 'ਸਰੋਤ' },
  breadcrumb: { home: 'ਮੁੱਖ ਪੰਨਾ', contents: 'ਸੂਚੀ' },
  picker: { theme: 'ਥੀਮ', locale: 'ਭਾਸ਼ਾ', textSize: 'ਅੱਖਰ ਆਕਾਰ', share: 'ਸਾਂਝਾ ਕਰੋ',
    search: 'ਖੋਜੋ',
    searchInput: 'ਗਾਈਡ ਵਿੱਚ ਖੋਜੋ',
    searchSubmit: 'ਖੋਜ ਸ਼ੁਰੂ ਕਰੋ'
  },
  share: {
    emailLink: 'ਲਿੰਕ ਈਮੇਲ ਕਰੋ',
    shareOnLinkedIn: 'LinkedIn ਤੇ ਸਾਂਝਾ ਕਰੋ',
    shareOnReddit: 'Reddit ਤੇ ਸਾਂਝਾ ਕਰੋ',
    shareOnBluesky: 'Bluesky ਤੇ ਸਾਂਝਾ ਕਰੋ',
    shareOnMastodon: 'Mastodon ਤੇ ਸਾਂਝਾ ਕਰੋ',
    copyLink: 'ਲਿੰਕ ਕਾਪੀ ਕਰੋ',
    copied: 'ਕਾਪੀ ਹੋ ਗਿਆ!',
    copyFailed: 'ਕਾਪੀ ਨਹੀਂ ਹੋ ਸਕਿਆ — ਪਤਾ ਪੱਟੀ ਤੋਂ ਪਤਾ ਕਾਪੀ ਕਰੋ'
  },
  contents: {
    pageTitle: 'ਸੂਚੀ',
    lead: 'ਹਰ ਵਿਸ਼ਾ ਆਪਣੇ ਆਪ ਵਿੱਚ ਪੜ੍ਹਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਇਸ ਨੂੰ ਜਨਤਕ ਮੁੱਲ ਦੇ ਕੋਰਸ ਵਜੋਂ ਸ਼ੁਰੂ ਤੋਂ ਅੰਤ ਤੱਕ ਪੜ੍ਹੋ, ਜਾਂ ਸਿੱਧੇ ਉਸ ਵਿਸ਼ੇ ਤੇ ਜਾਓ ਜੋ ਤੁਹਾਡੇ ਸਾਹਮਣੇ ਦੇ ਫ਼ੈਸਲੇ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।',
    readingIn: (label) => `ਤੁਸੀਂ ${label} ਸੰਸਕਰਣ ਪੜ੍ਹ ਰਹੇ ਹੋ। ਭਾਸ਼ਾ ਬਦਲਣ ਲਈ ਪੰਨੇ ਦੇ ਉੱਪਰ ਦੀ ਚੋਣ ਵਰਤੋ।`,
    frontMatter: 'ਸ਼ੁਰੂਆਤੀ ਪੰਨੇ',
    part: (n) => `ਭਾਗ ${n}`,
    reference: 'ਹਵਾਲਾ'
  },
  topic: {
    topicEyebrow: (n) => `ਵਿਸ਼ਾ ${n}`,
    paginationLabel: 'ਵਿਸ਼ੇ',
    onThisPage: 'ਇਸ ਪੰਨੇ ਤੇ',
    previous: 'ਪਿਛਲਾ',
    next: 'ਅਗਲਾ'
  },
  links: { label: 'ਲਿੰਕ', skills: 'ਏ.ਆਈ. ਸਕਿੱਲਜ਼', llms: 'ਏ.ਆਈ. ਏਜੰਟਾਂ ਲਈ (llms.txt)', issues: 'ਸਮੱਸਿਆ ਦੱਸੋ' },
  results: {
    label: 'ਖੋਜ ਨਤੀਜੇ',
    heading: (q) => `ਖੋਜ: ${q}`,
    searching: 'ਖੋਜ ਜਾਰੀ ਹੈ…',
    none: (q) => `“${q}” ਲਈ ਕੁਝ ਨਹੀਂ ਮਿਲਿਆ।`,
    browse: 'ਸੂਚੀ ਵੇਖੋ',
    failed: 'ਖੋਜ ਸੂਚਕ-ਅੰਕ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ।',
    count: (n, more) => `ਨਤੀਜੇ: ${n}${more ? '+' : ''}`,
    button: 'ਖੋਜੋ'
  },
  footer: {
    tagline: 'ਸਰਕਾਰ ਅਤੇ ਸਮਾਜਿਕ ਖੇਤਰ ਵਿੱਚ ਜਨਤਕ ਮੁੱਲ ਸਿਰਜਣ ਦੇ ਉੱਤਮ ਅਭਿਆਸਾਂ ਲਈ ਵਿਵਹਾਰਕ, ਵਿਸ਼ਵ-ਦ੍ਰਿਸ਼ਟੀ ਵਾਲੀ ਗਾਈਡ।',
    sourceAndContributions: 'ਸਰੋਤ ਅਤੇ ਯੋਗਦਾਨ:',
    builtWith: 'ਇਸ ਨਾਲ ਬਣਾਇਆ',
    ledBy: 'ਅਗਵਾਈ'
  }
};

const pcmNg: UiStrings = {
  siteTitle: 'Public Value Guide',
  skipToContent: 'Skip go di main content',
  nav: { contents: 'Wetin dey inside', glossary: 'Glossary', index: 'Index', source: 'Source' },
  breadcrumb: { home: 'Home', contents: 'Wetin dey inside' },
  picker: { theme: 'Theme', locale: 'Language', textSize: 'Text size', share: 'Share',
    search: 'Search',
    searchInput: 'Search di guide',
    searchSubmit: 'Start search'
  },
  share: {
    emailLink: 'Send link by email',
    shareOnLinkedIn: 'Share for LinkedIn',
    shareOnReddit: 'Share for Reddit',
    shareOnBluesky: 'Share for Bluesky',
    shareOnMastodon: 'Share for Mastodon',
    copyLink: 'Copy link',
    copied: 'Don copy am!',
    copyFailed: 'We no fit copy am — copy di address from di address bar'
  },
  contents: {
    pageTitle: 'Wetin dey inside',
    lead: 'Each topik fit stand alone. Read from start to finish like course for public value, or jump straight go di topik wey match di decision wey dey your front.',
    readingIn: (label) => `You dey read di ${label} edition. Use di picker for di top of di page to change language.`,
    frontMatter: 'Front matter',
    part: (n) => `Part ${n}`,
    reference: 'Reference'
  },
  topic: {
    topicEyebrow: (n) => `Topik ${n}`,
    paginationLabel: 'Topiks',
    onThisPage: 'For dis page',
    previous: 'Before',
    next: 'Next'
  },
  links: { label: 'Links', skills: 'AI skills', llms: 'For AI agents (llms.txt)', issues: 'Report problem' },
  results: {
    label: 'Search results',
    heading: (q) => `Search: ${q}`,
    searching: 'We dey search…',
    none: (q) => `We no find anything for “${q}”.`,
    browse: 'Look di contents',
    failed: 'We no fit load di search index.',
    count: (n, more) => `Results: ${n}${more ? '+' : ''}`,
    button: 'Search'
  },
  footer: {
    tagline:
      'Practical guide, with global view, for best practices to create public value inside government and di social sector.',
    sourceAndContributions: 'Source and contributions:',
    builtWith: 'Dem build am with',
    ledBy: 'Led by'
  }
};

const plPl: UiStrings = {
  siteTitle: 'Przewodnik po wartości publicznej',
  skipToContent: 'Przejdź do treści głównej',
  nav: { contents: 'Spis treści', glossary: 'Słownik', index: 'Indeks', source: 'Źródło' },
  breadcrumb: { home: 'Strona główna', contents: 'Spis treści' },
  picker: { theme: 'Motyw', locale: 'Język', textSize: 'Rozmiar tekstu', share: 'Udostępnij',
    search: 'Szukaj',
    searchInput: 'Przeszukaj przewodnik',
    searchSubmit: 'Rozpocznij wyszukiwanie'
  },
  share: {
    emailLink: 'Wyślij link e-mailem',
    shareOnLinkedIn: 'Udostępnij na LinkedIn',
    shareOnReddit: 'Udostępnij na Reddit',
    shareOnBluesky: 'Udostępnij na Bluesky',
    shareOnMastodon: 'Udostępnij na Mastodon',
    copyLink: 'Kopiuj link',
    copied: 'Skopiowano!',
    copyFailed: 'Nie udało się skopiować — skopiuj adres z paska adresu'
  },
  contents: {
    pageTitle: 'Spis treści',
    lead: 'Każdy temat może stać samodzielnie. Czytaj od początku do końca jak kurs wartości publicznej albo przejdź prosto do tematu, który odpowiada decyzji, przed którą stoisz.',
    readingIn: (label) => `Czytasz wydanie: ${label}. Użyj selektora u góry strony, aby zmienić język.`,
    frontMatter: 'Część wstępna',
    part: (n) => `Część ${n}`,
    reference: 'Materiały referencyjne'
  },
  topic: {
    topicEyebrow: (n) => `Temat ${n}`,
    paginationLabel: 'Tematy',
    onThisPage: 'Na tej stronie',
    previous: 'Poprzedni',
    next: 'Następny'
  },
  links: { label: 'Odnośniki', skills: 'Umiejętności AI', llms: 'Dla agentów AI (llms.txt)', issues: 'Zgłoś problem' },
  results: {
    label: 'Wyniki wyszukiwania',
    heading: (q) => `Wyszukiwanie: ${q}`,
    searching: 'Szukam…',
    none: (q) => `Brak wyników dla „${q}”.`,
    browse: 'Przeglądaj spis treści',
    failed: 'Nie udało się wczytać indeksu wyszukiwania.',
    count: (n, more) => `Wyniki: ${n}${more ? '+' : ''}`,
    button: 'Szukaj'
  },
  footer: {
    tagline:
      'Praktyczny przewodnik, z perspektywą globalną, po najlepszych praktykach tworzenia wartości publicznej w rządzie i sektorze społecznym.',
    sourceAndContributions: 'Źródło i wkład:',
    builtWith: 'Zbudowano za pomocą',
    ledBy: 'Kierowany przez'
  }
};

const roRo: UiStrings = {
  siteTitle: 'Ghidul valorii publice',
  skipToContent: 'Sari la conținutul principal',
  nav: { contents: 'Cuprins', glossary: 'Glosar', index: 'Index', source: 'Sursă' },
  breadcrumb: { home: 'Acasă', contents: 'Cuprins' },
  picker: { theme: 'Temă', locale: 'Limbă', textSize: 'Dimensiunea textului', share: 'Distribuie',
    search: 'Caută',
    searchInput: 'Caută în ghid',
    searchSubmit: 'Pornește căutarea'
  },
  share: {
    emailLink: 'Trimite linkul prin e-mail',
    shareOnLinkedIn: 'Distribuie pe LinkedIn',
    shareOnReddit: 'Distribuie pe Reddit',
    shareOnBluesky: 'Distribuie pe Bluesky',
    shareOnMastodon: 'Distribuie pe Mastodon',
    copyLink: 'Copiază linkul',
    copied: 'Copiat!',
    copyFailed: 'Copierea a eșuat — copiază adresa din bara de adrese'
  },
  contents: {
    pageTitle: 'Cuprins',
    lead: 'Fiecare temă poate fi citită de sine stătătoare. Citește de la început până la sfârșit ca pe un curs de valoare publică sau mergi direct la tema care corespunde deciziei cu care te confrunți.',
    readingIn: (label) => `Citești ediția: ${label}. Folosește selectorul din partea de sus a paginii pentru a schimba limba.`,
    frontMatter: 'Părți introductive',
    part: (n) => `Partea ${n}`,
    reference: 'Material de referință'
  },
  topic: {
    topicEyebrow: (n) => `Tema ${n}`,
    paginationLabel: 'Teme',
    onThisPage: 'Pe această pagină',
    previous: 'Anterioara',
    next: 'Următoarea'
  },
  links: { label: 'Legături', skills: 'Abilități IA', llms: 'Pentru agenți IA (llms.txt)', issues: 'Raportează o problemă' },
  results: {
    label: 'Rezultatele căutării',
    heading: (q) => `Căutare: ${q}`,
    searching: 'Se caută…',
    none: (q) => `Niciun rezultat pentru „${q}”.`,
    browse: 'Răsfoiește cuprinsul',
    failed: 'Indexul de căutare nu a putut fi încărcat.',
    count: (n, more) => `Rezultate: ${n}${more ? '+' : ''}`,
    button: 'Caută'
  },
  footer: {
    tagline:
      'Un ghid practic, cu perspectivă globală, despre cele mai bune practici pentru crearea de valoare publică în administrație și în sectorul social.',
    sourceAndContributions: 'Sursă și contribuții:',
    builtWith: 'Construit cu',
    ledBy: 'Coordonat de'
  }
};

const skSk: UiStrings = {
  siteTitle: 'Sprievodca verejnou hodnotou',
  skipToContent: 'Prejsť na hlavný obsah',
  nav: { contents: 'Obsah', glossary: 'Slovník', index: 'Register', source: 'Zdroj' },
  breadcrumb: { home: 'Domov', contents: 'Obsah' },
  picker: { theme: 'Téma', locale: 'Jazyk', textSize: 'Veľkosť textu', share: 'Zdieľať',
    search: 'Hľadať',
    searchInput: 'Hľadať v príručke',
    searchSubmit: 'Spustiť vyhľadávanie'
  },
  share: {
    emailLink: 'Poslať odkaz e-mailom',
    shareOnLinkedIn: 'Zdieľať na LinkedIn',
    shareOnReddit: 'Zdieľať na Reddit',
    shareOnBluesky: 'Zdieľať na Bluesky',
    shareOnMastodon: 'Zdieľať na Mastodon',
    copyLink: 'Kopírovať odkaz',
    copied: 'Skopírované!',
    copyFailed: 'Kopírovanie zlyhalo — skopírujte adresu z adresného riadka'
  },
  contents: {
    pageTitle: 'Obsah',
    lead: 'Každá téma sa dá čítať samostatne. Čítajte od začiatku do konca ako kurz verejnej hodnoty, alebo prejdite priamo k téme, ktorá zodpovedá rozhodnutiu, ktorému čelíte.',
    readingIn: (label) => `Čítate vydanie: ${label}. Jazyk zmeníte výberom v hornej časti stránky.`,
    frontMatter: 'Úvodné časti',
    part: (n) => `Časť ${n}`,
    reference: 'Referenčný materiál'
  },
  topic: {
    topicEyebrow: (n) => `Téma ${n}`,
    paginationLabel: 'Témy',
    onThisPage: 'Na tejto stránke',
    previous: 'Predchádzajúca',
    next: 'Nasledujúca'
  },
  links: { label: 'Odkazy', skills: 'Zručnosti AI', llms: 'Pre agentov AI (llms.txt)', issues: 'Nahlásiť problém' },
  results: {
    label: 'Výsledky vyhľadávania',
    heading: (q) => `Hľadanie: ${q}`,
    searching: 'Hľadá sa…',
    none: (q) => `Žiadne výsledky pre „${q}“.`,
    browse: 'Prezrieť obsah',
    failed: 'Index vyhľadávania sa nepodarilo načítať.',
    count: (n, more) => `Výsledky: ${n}${more ? '+' : ''}`,
    button: 'Hľadať'
  },
  footer: {
    tagline:
      'Praktická príručka s globálnym rozhľadom o najlepších postupoch tvorby verejnej hodnoty vo verejnej správe a v sociálnom sektore.',
    sourceAndContributions: 'Zdroj a príspevky:',
    builtWith: 'Vytvorené pomocou',
    ledBy: 'Vedie'
  }
};

const slSi: UiStrings = {
  siteTitle: 'Vodnik po javni vrednosti',
  skipToContent: 'Preskoči na glavno vsebino',
  nav: { contents: 'Vsebina', glossary: 'Slovar', index: 'Kazalo', source: 'Vir' },
  breadcrumb: { home: 'Domov', contents: 'Vsebina' },
  picker: { theme: 'Tema', locale: 'Jezik', textSize: 'Velikost besedila', share: 'Deli',
    search: 'Iskanje',
    searchInput: 'Iskanje po priročniku',
    searchSubmit: 'Zaženi iskanje'
  },
  share: {
    emailLink: 'Pošlji povezavo po e-pošti',
    shareOnLinkedIn: 'Deli na LinkedIn',
    shareOnReddit: 'Deli na Reddit',
    shareOnBluesky: 'Deli na Bluesky',
    shareOnMastodon: 'Deli na Mastodon',
    copyLink: 'Kopiraj povezavo',
    copied: 'Kopirano!',
    copyFailed: 'Kopiranje ni uspelo — kopirajte naslov iz naslovne vrstice'
  },
  contents: {
    pageTitle: 'Vsebina',
    lead: 'Vsako temo je mogoče brati samostojno. Berite od začetka do konca kot tečaj javne vrednosti ali pojdite neposredno na temo, ki ustreza odločitvi, s katero se soočate.',
    readingIn: (label) => `Berete izdajo: ${label}. Jezik zamenjate z izbirnikom na vrhu strani.`,
    frontMatter: 'Uvodni deli',
    part: (n) => `Del ${n}`,
    reference: 'Referenčno gradivo'
  },
  topic: {
    topicEyebrow: (n) => `Tema ${n}`,
    paginationLabel: 'Teme',
    onThisPage: 'Na tej strani',
    previous: 'Prejšnja',
    next: 'Naslednja'
  },
  links: { label: 'Povezave', skills: 'Spretnosti UI', llms: 'Za agente UI (llms.txt)', issues: 'Prijavite težavo' },
  results: {
    label: 'Rezultati iskanja',
    heading: (q) => `Iskanje: ${q}`,
    searching: 'Iščem …',
    none: (q) => `Ni rezultatov za »${q}«.`,
    browse: 'Prebrskaj vsebino',
    failed: 'Iskalnega indeksa ni bilo mogoče naložiti.',
    count: (n, more) => `Rezultatov: ${n}${more ? '+' : ''}`,
    button: 'Išči'
  },
  footer: {
    tagline:
      'Praktičen priročnik z globalnim pogledom o najboljših praksah ustvarjanja javne vrednosti v javni upravi in socialnem sektorju.',
    sourceAndContributions: 'Vir in prispevki:',
    builtWith: 'Izdelano z',
    ledBy: 'Vodi'
  }
};

const taIn: UiStrings = {
  siteTitle: 'பொது மதிப்பு வழிகாட்டி',
  skipToContent: 'முதன்மை உள்ளடக்கத்துக்குச் செல்',
  nav: { contents: 'உள்ளடக்கம்', glossary: 'சொற்களஞ்சியம்', index: 'அகரவரிசை', source: 'மூலம்' },
  breadcrumb: { home: 'முகப்பு', contents: 'உள்ளடக்கம்' },
  picker: { theme: 'தோற்றம்', locale: 'மொழி', textSize: 'எழுத்து அளவு', share: 'பகிர்',
    search: 'தேடல்',
    searchInput: 'வழிகாட்டியில் தேடுங்கள்',
    searchSubmit: 'தேடலை இயக்கு'
  },
  share: {
    emailLink: 'இணைப்பை மின்னஞ்சலில் அனுப்பு',
    shareOnLinkedIn: 'LinkedIn-இல் பகிர்',
    shareOnReddit: 'Reddit-இல் பகிர்',
    shareOnBluesky: 'Bluesky-இல் பகிர்',
    shareOnMastodon: 'Mastodon-இல் பகிர்',
    copyLink: 'இணைப்பை நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது!',
    copyFailed: 'நகலெடுக்க இயலவில்லை — முகவரிப் பட்டையிலிருந்து முகவரியை நகலெடுக்கவும்'
  },
  contents: {
    pageTitle: 'உள்ளடக்கம்',
    lead: 'ஒவ்வொரு தலைப்பையும் தனியாகப் படிக்கலாம். பொது மதிப்புப் பாடமாக முதலிலிருந்து முடிவு வரை படிக்கலாம், அல்லது உங்கள் முன் உள்ள முடிவுக்குப் பொருந்தும் தலைப்புக்கு நேராகச் செல்லலாம்.',
    readingIn: (label) => `நீங்கள் படிக்கும் பதிப்பு: ${label}. பக்கத்தின் மேலுள்ள தேர்வியால் மொழியை மாற்றலாம்.`,
    frontMatter: 'முன்னுரைப் பகுதிகள்',
    part: (n) => `பகுதி ${n}`,
    reference: 'குறிப்புப் பொருள்'
  },
  topic: {
    topicEyebrow: (n) => `தலைப்பு ${n}`,
    paginationLabel: 'தலைப்புகள்',
    onThisPage: 'இந்தப் பக்கத்தில்',
    previous: 'முந்தையது',
    next: 'அடுத்தது'
  },
  links: { label: 'இணைப்புகள்', skills: 'AI திறன்கள்', llms: 'AI முகவர்களுக்கு (llms.txt)', issues: 'சிக்கலைத் தெரிவிக்கவும்' },
  results: {
    label: 'தேடல் முடிவுகள்',
    heading: (q) => `தேடல்: ${q}`,
    searching: 'தேடுகிறது …',
    none: (q) => `"${q}" என்பதற்கு முடிவுகள் இல்லை.`,
    browse: 'உள்ளடக்கத்தைப் பாருங்கள்',
    failed: 'தேடல் அட்டவணையை ஏற்ற இயலவில்லை.',
    count: (n, more) => `முடிவுகள்: ${n}${more ? '+' : ''}`,
    button: 'தேடு'
  },
  footer: {
    tagline:
      'பொது நிர்வாகத்திலும் சமூகத் துறையிலும் பொது மதிப்பை உருவாக்குவதற்கான சிறந்த நடைமுறைகள் குறித்த, உலகளாவிய பார்வையுடன் கூடிய நடைமுறை வழிகாட்டி.',
    sourceAndContributions: 'மூலமும் பங்களிப்புகளும்:',
    builtWith: 'உருவாக்கப் பயன்பட்டது:',
    ledBy: 'தலைமை'
  }
};

const teIn: UiStrings = {
  siteTitle: 'ప్రజా విలువ మార్గదర్శిని',
  skipToContent: 'ప్రధాన కంటెంట్‌కు వెళ్లు',
  nav: { contents: 'విషయ సూచిక', glossary: 'పదకోశం', index: 'అనుక్రమణిక', source: 'మూలం' },
  breadcrumb: { home: 'హోమ్', contents: 'విషయ సూచిక' },
  picker: { theme: 'రూపం', locale: 'భాష', textSize: 'అక్షరాల పరిమాణం', share: 'షేర్ చేయి',
    search: 'వెతుకు',
    searchInput: 'గైడ్‌లో వెతకండి',
    searchSubmit: 'వెతుకులాట ప్రారంభించు'
  },
  share: {
    emailLink: 'లింక్‌ను ఇమెయిల్ చేయి',
    shareOnLinkedIn: 'LinkedInలో షేర్ చేయి',
    shareOnReddit: 'Redditలో షేర్ చేయి',
    shareOnBluesky: 'Blueskyలో షేర్ చేయి',
    shareOnMastodon: 'Mastodonలో షేర్ చేయి',
    copyLink: 'లింక్‌ను కాపీ చేయి',
    copied: 'కాపీ అయింది!',
    copyFailed: 'కాపీ చేయలేకపోయాం — చిరునామా బార్ నుండి URLను కాపీ చేయండి'
  },
  contents: {
    pageTitle: 'విషయ సూచిక',
    lead: 'ప్రతి అంశాన్ని విడిగా చదవవచ్చు. ప్రజా విలువ కోర్సుగా మొదటి నుండి చివరి వరకు చదవవచ్చు, లేదా మీ ముందున్న నిర్ణయానికి సరిపోయే అంశానికి నేరుగా వెళ్లవచ్చు.',
    readingIn: (label) => `మీరు చదువుతున్న వెర్షన్: ${label}. పేజీ పైన ఉన్న ఎంపికతో భాషను మార్చవచ్చు.`,
    frontMatter: 'ముందు భాగం',
    part: (n) => `భాగం ${n}`,
    reference: 'సూచన సామగ్రి'
  },
  topic: {
    topicEyebrow: (n) => `అంశం ${n}`,
    paginationLabel: 'అంశాలు',
    onThisPage: 'ఈ పేజీలో',
    previous: 'మునుపటిది',
    next: 'తదుపరిది'
  },
  links: { label: 'లింక్‌లు', skills: 'AI నైపుణ్యాలు', llms: 'AI ఏజెంట్ల కోసం (llms.txt)', issues: 'సమస్యను నివేదించండి' },
  results: {
    label: 'వెతుకులాట ఫలితాలు',
    heading: (q) => `వెతుకులాట: ${q}`,
    searching: 'వెతుకుతోంది …',
    none: (q) => `"${q}" కోసం ఫలితాలు లేవు.`,
    browse: 'విషయ సూచికను చూడండి',
    failed: 'వెతుకులాట సూచికను లోడ్ చేయలేకపోయాం.',
    count: (n, more) => `ఫలితాలు: ${n}${more ? '+' : ''}`,
    button: 'వెతుకు'
  },
  footer: {
    tagline:
      'ప్రజా పరిపాలనలో, సామాజిక రంగంలో ప్రజా విలువను సృష్టించడానికి ఉత్తమ ఆచరణల గురించి, ప్రపంచ దృక్పథంతో కూడిన ఆచరణాత్మక గైడ్.',
    sourceAndContributions: 'మూలం, సహకారాలు:',
    builtWith: 'దీనితో నిర్మించబడింది:',
    ledBy: 'నేతృత్వం'
  }
};

const tlPh: UiStrings = {
  siteTitle: 'Gabay sa Halagang Pampubliko',
  skipToContent: 'Lumaktaw sa pangunahing nilalaman',
  nav: { contents: 'Mga Nilalaman', glossary: 'Talasalitaan', index: 'Indeks', source: 'Source' },
  breadcrumb: { home: 'Home', contents: 'Mga Nilalaman' },
  picker: { theme: 'Tema', locale: 'Wika', textSize: 'Laki ng teksto', share: 'Ibahagi',
    search: 'Maghanap',
    searchInput: 'Maghanap sa gabay',
    searchSubmit: 'Simulan ang paghahanap'
  },
  share: {
    emailLink: 'I-email ang link',
    shareOnLinkedIn: 'Ibahagi sa LinkedIn',
    shareOnReddit: 'Ibahagi sa Reddit',
    shareOnBluesky: 'Ibahagi sa Bluesky',
    shareOnMastodon: 'Ibahagi sa Mastodon',
    copyLink: 'Kopyahin ang link',
    copied: 'Nakopya na!',
    copyFailed: 'Hindi makopya — kopyahin ang URL mula sa address bar'
  },
  contents: {
    pageTitle: 'Mga Nilalaman',
    lead: 'Maaaring basahin nang mag-isa ang bawat paksa. Basahin mula umpisa hanggang dulo bilang kurso sa pampublikong halaga, o dumiretso sa paksang tumutugma sa pasyang hinaharap ninyo.',
    readingIn: (label) => `Binabasa ninyo ang bersyong ${label}. Palitan ang wika gamit ang pagpipilian sa itaas ng pahina.`,
    frontMatter: 'Panimulang bahagi',
    part: (n) => `Bahagi ${n}`,
    reference: 'Sangguniang materyal'
  },
  topic: {
    topicEyebrow: (n) => `Paksa ${n}`,
    paginationLabel: 'Mga paksa',
    onThisPage: 'Sa pahinang ito',
    previous: 'Nakaraan',
    next: 'Susunod'
  },
  links: { label: 'Mga link', skills: 'Mga kasanayan sa AI', llms: 'Para sa mga AI agent (llms.txt)', issues: 'Mag-ulat ng isyu' },
  results: {
    label: 'Mga resulta ng paghahanap',
    heading: (q) => `Paghahanap: ${q}`,
    searching: 'Naghahanap …',
    none: (q) => `Walang resulta para sa "${q}".`,
    browse: 'Tingnan ang mga nilalaman',
    failed: 'Hindi mai-load ang indeks ng paghahanap.',
    count: (n, more) => `Mga resulta: ${n}${more ? '+' : ''}`,
    button: 'Maghanap'
  },
  footer: {
    tagline:
      'Praktikal at may pandaigdigang pananaw na gabay sa pinakamahuhusay na praktika sa paglikha ng pampublikong halaga sa pampublikong administrasyon at sosyal na sektor.',
    sourceAndContributions: 'Source at mga ambag:',
    builtWith: 'Binuo gamit ang:',
    ledBy: 'Pinamumunuan ni'
  }
};

const STRINGS: Record<string, UiStrings> = {
  'en-gb-oxendict': enGbOxendict,
  'en-gb': enGb,
  'en-us': enUs,
  'en-001': en001,
  'cy-gb': cyGb,
  'cy-ar': cyGb,
  'cy-001': cy001,
  'es-001': es001,
  'es-es': es001,
  'es-mx': es001,
  'fr-001': fr001,
  'fr-ca': fr001,
  'fr-fr': fr001,
  'de-de': deDe,
  'de-at': deDe,
  'zh-cn': zhCn,
  'zh-th': zhCn,
  'ar-001': ar001,
  'ar-eg': ar001,
  'ar-dz': ar001,
  'hi-in': hiIn,
  'hi-np': hiIn,
  'ja-jp': jaJp,
  'ru-ru': ruRu,
  'ru-by': ruRu,
  'ko-kr': koKr,
  'sv-se': svSe,
  'nl-nl': nlNl,
  'is-is': isIs,
  'zh-001': zh001,
  'hi-001': hi001,
  'ja-001': ja001,
  'ko-001': ko001,
  'sv-001': sv001,
  'nl-001': nl001,
  'is-001': is001,
  'ru-001': ruRu,
  'sw-tz': swTz,
  'sw-001': swTz,
  'id-001': id001,
  'bn-001': bn001,
  'bn-bd': bn001,
  'bn-in': bn001,
  'de-001': deDe,
  'id-id': id001,
  'id-my': id001,
  'zh-tw': zhTw,
  'pt-001': pt001,
  'pt-br': pt001,
  'pt-pt': pt001,
  'ur-001': ur001,
  'da-001': da001,
  'et-ee': etEe,
  'et-001': etEe,
  'fi-fi': fiFi,
  'fi-001': fiFi,
  'it-it': itIt,
  'it-001': itIt,
  'th-th': thTh,
  'th-001': thTh,
  'tr-tr': trTr,
  'tr-001': trTr,
  'vi-vn': viVn,
  'vi-001': viVn,
  'bg-001': bgUi,
  'bg-bg': bgUi,
  'cs-001': csUi,
  'cs-cz': csUi,
  'el-001': elUi,
  'el-gr': elUi,
  'el-cy': elUi,
  'fa-001': faUi,
  'ga-001': gaUi,
  'ga-ie': gaUi,
  'gd-001': gdUi,
  'gd-gb': gdUi,
  'eu-001': euUi,
  'eu-es': euUi,
  'da-dk': da001,
  'en-ie': enGb,
  'gu-001': guUi,
  'ha-001': haUi,
  'he-001': heUi,
  'hr-001': hrUi,
  'hr-hr': hrUi,
  'hu-001': huUi,
  'hu-hu': huUi,
  'jv-001': jvUi,
  'km-001': kmUi,
  'km-kh': kmUi,
  'kn-001': knUi,
  'fr-be': fr001,
  'fr-lu': fr001,
  'nl-be': nl001,
  'fa-ir': faUi,
  'gu-in': guUi,
  'ha-ng': haUi,
  'kn-in': knUi,
  'ur-pk': ur001,
  'bho-in': bhoIn,
  'bho-001': bhoIn,
  'lb-lu': lbLu,
  'lb-001': lbLu,
  'lt-lt': ltLt,
  'lt-001': ltLt,
  'lv-lv': lvLv,
  'lv-001': lvLv,
  'mr-in': mrIn,
  'mr-001': mrIn,
  'mt-mt': mtMt,
  'mt-001': mtMt,
  'pa-001': pa001,
  'pcm-ng': pcmNg,
  'pcm-001': pcmNg,
  'pl-pl': plPl,
  'pl-001': plPl,
  'ro-ro': roRo,
  'ro-001': roRo,
  'sk-sk': skSk,
  'sk-001': skSk,
  'sl-si': slSi,
  'sl-001': slSi,
  'ta-in': taIn,
  'ta-001': taIn,
  'te-in': teIn,
  'te-001': teIn,
  'tl-ph': tlPh,
  'tl-001': tlPh
};

/** UI chrome strings for `locale`, falling back to English if the locale is unknown. */
export function ui(locale: string | undefined): UiStrings {
  return (locale && STRINGS[locale]) || en;
}
