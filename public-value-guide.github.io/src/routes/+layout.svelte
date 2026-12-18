<script lang="ts">
  import SearchGate from '#lib/SearchGate.svelte';
  import { page } from '$app/state';
  import { goto } from '$app/navigation';
  import {
    SkipLink,
    GrailLayout,
    GrailLayoutTopHeader,
    GrailLayoutCenterMain,
    GrailLayoutBottomFooter
  } from '@lilydesignsystem/svelte-headless';
  import PickerBar, { DEFAULT_THEMES } from '@lilydesignsystem/svelte-picker-bar';
  // The picker menus' option lists are left empty while prerendering: written
  // into every page they bloat the build past GitHub Pages' 1 GB limit.
  import { browser } from '$app/env';
  import { SOURCE_REPO, SKILLS_REPO, LOCALES, LOCALE_SLUGS, DEFAULT_LOCALE } from '#lib/book.js';
  import { ui } from '#lib/i18n.js';

  /**
   * Every Lily default theme, in the order the spec asks for: alphabetical by
   * the name shown (as `DEFAULT_THEMES` already is), with the UK and US themes
   * moved to the end. `sortThemes: false` below keeps the picker from sorting
   * them back in among the rest. `scripts/sync-themes.sh` copies every theme
   * in `@lilydesignsystem/themes`, so each one here has a stylesheet.
   *
   * `NEWER_THEMES` are in `@lilydesignsystem/themes` 0.16.0 but not yet in
   * `svelte-picker-bar` 0.12.0's `DEFAULT_THEMES`; the `Set` drops the
   * duplicates once it lists them, and this array can then go.
   */
  const NEWER_THEMES = [
    'argentina-poncho',
    'australia-health-design-system',
    'australia-new-south-wales-design-system',
    'australia-queensland-government-design-system',
    'italy-designers-italia',
    'united-arab-emirates-aegov-design-system',
    'united-nations'
  ];
  const isUkOrUsTheme = (slug: string) =>
    slug.startsWith('united-kingdom-') || slug.startsWith('united-states-');
  const THEMES = [
    // Outside the UK and US, slugs sort in the same order as the names shown.
    ...[...new Set([...DEFAULT_THEMES, ...NEWER_THEMES])]
      .filter((slug) => !isUkOrUsTheme(slug))
      .sort(),
    ...DEFAULT_THEMES.filter(isUkOrUsTheme)
  ];

  let { children } = $props();

  const LOCALE_LABELS: Record<string, string> = Object.fromEntries(
    LOCALES.map((locale) => [locale.slug, locale.label])
  );

  // The locale of the page currently showing, when there is one — set on
  // every `/<slug>/...` route, absent on locale-neutral pages
  // (home, glossary, index). The header chrome (nav, picker, footer) reads
  // this locale's own strings; locale-neutral pages fall back to English,
  // `ui()`'s default when passed `undefined`.
    const currentLocale = $derived(page.params.locale);
  // On locale-neutral pages (home, glossary, index) the URL names no locale, so
  // the picker shows the reader's saved or detected one. The chrome must follow
  // that same locale, or the picker would say German over English navigation.
  // The picker reports it through `onChange`, which fires on mount as well as on
  // a real choice. Locale pages ignore it: the URL always wins there.
  let pickerLocale = $state<string | undefined>();
  const chromeLocale = $derived(currentLocale ?? pickerLocale);
  const t = $derived(ui(chromeLocale));

  /**
   * The cross-locale topic slug map is large (hundreds of KB), so it is not
   * embedded in every page. It is one static file, fetched the first time a
   * reader switches language on a topic page.
   */
  let slugMapPromise: Promise<Record<string, Record<string, string>>> | undefined;
  function loadSlugMap(): Promise<Record<string, Record<string, string>>> {
    slugMapPromise ??= fetch('/locale-slugs.json')
      .then((r) => (r.ok ? r.json() : {}))
      .catch(() => {
        slugMapPromise = undefined;
        return {};
      });
    return slugMapPromise;
  }

  /**
   * Where switching to `newLocale` should go from the page showing now.
   *
   * A topic page jumps to the *same topic* in the new locale via the
   * cross-locale slug map (most topics share a slug across locales, but a
   * Welsh topic directory does not). Anywhere else lands on the new
   * locale's contents page, since locale-neutral pages (home, glossary,
   * index) have no per-locale equivalent to jump to.
   */
  async function targetPathForLocale(newLocale: string): Promise<string> {
    const topicMatch = page.url.pathname.match(/^\/[^/]+\/topics\/([^/]+)\/?$/);
    if (topicMatch && page.data?.ref) {
      const key: string = page.data.ref.number || `front:${page.data.ref.slug}`;
      const mapped = (await loadSlugMap())[key]?.[newLocale];
      if (mapped) return `/${newLocale}/topics/${mapped}/`;
    }
    return `/${newLocale}/contents/`;
  }

  /**
   * The locale picker fires `onChange` once on mount (to apply the initial
   * `lang`/`dir`) as well as on a genuine user selection — the two are
   * indistinguishable from here, see the Lily locale-picker source. Treat the
   * very first call as that mount-time initialisation, never navigation; only
   * calls after that come from the reader actually choosing a language.
   */
  let readyToNavigate = false;

  async function handleLocaleChange(newLocale: string): Promise<void> {
    pickerLocale = newLocale;
    if (!readyToNavigate) {
      readyToNavigate = true;
      return;
    }
    // Already showing this locale, so there is nowhere to go.
    if (newLocale === currentLocale) return;
    const target = await targetPathForLocale(newLocale);
    if (target !== page.url.pathname) goto(target);
  }

  // "Contents" follows whichever locale is currently showing, falling back
  // to the house-style default on locale-neutral pages.
  const siteLinks = $derived([
    { href: `/${currentLocale ?? pickerLocale ?? DEFAULT_LOCALE}/contents/`, label: t.nav.contents },
    { href: '/glossary/', label: t.nav.glossary },
    { href: '/index/', label: t.nav.index }
  ]);

  // Read at share time (inside each href, not as a static prop), so it
  // reflects whatever page is showing even after a client-side
  // navigation the layout itself doesn't re-run for.
  function pageTitle(): string {
    return typeof document !== 'undefined' ? document.title : '';
  }

  const shareTargets = $derived([
    {
      id: 'email',
      label: t.share.emailLink,
      href: (url: string) =>
        `mailto:?subject=${encodeURIComponent(pageTitle())}&body=${encodeURIComponent(url)}`,
      newTab: false
    },
    {
      id: 'linkedin',
      label: t.share.shareOnLinkedIn,
      href: (url: string) =>
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    },
    {
      id: 'reddit',
      label: t.share.shareOnReddit,
      href: (url: string) =>
        `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(pageTitle())}`
    },
    {
      id: 'bluesky',
      label: t.share.shareOnBluesky,
      href: (url: string) =>
        `https://bsky.app/intent/compose?text=${encodeURIComponent(`${pageTitle()} ${url}`)}`
    },
    {
      id: 'mastodon',
      label: t.share.shareOnMastodon,
      href: (url: string) =>
        `https://mastodonshare.com/?text=${encodeURIComponent(pageTitle())}&url=${encodeURIComponent(url)}`
    }
  ]);

  /**
   * The link picker's list: the site's own pages (navigated in-app) and the
   * project's places elsewhere (new tab). Labels are in the reader's locale;
   * GitHub, Codeberg, GitLab and Lily are names, not words.
   */
  const projectLinks = $derived([
    {
      label: t.nav.contents,
      href: `/${currentLocale ?? pickerLocale ?? DEFAULT_LOCALE}/contents/`,
      current: page.url.pathname.endsWith('/contents/')
    },
    { label: t.nav.glossary, href: '/glossary/', current: page.url.pathname === '/glossary/' },
    { label: t.nav.index, href: '/index/', current: page.url.pathname === '/index/' },
    { label: t.links.llms, href: '/llms.txt', newTab: true },
    { label: `${t.nav.source} — GitHub`, href: SOURCE_REPO, newTab: true },
    { label: `${t.nav.source} — Codeberg`, href: 'https://codeberg.org/public-value-guide/public-value-guide', newTab: true },
    { label: `${t.nav.source} — GitLab`, href: 'https://gitlab.com/public-value-guide/public-value-guide', newTab: true },
    { label: t.links.skills, href: SKILLS_REPO, newTab: true },
    { label: t.links.issues, href: `${SOURCE_REPO}/issues`, newTab: true },
    { label: 'Lily Design System', href: 'https://github.com/LilyDesignSystem', newTab: true }
  ]);

  /** Keep the header search in-app: `/?query` is the site's own search route. */
  function searchNavigate(href: string) {
    goto(href);
  }
</script>

<SkipLink href="#main" label={t.skipToContent} />

<GrailLayout class="site">
  <GrailLayoutTopHeader class="site-header">
    <a class="site-brand" href="/">
      <span class="site-brand-icon" aria-hidden="true">⚖</span>
      <span class="site-brand-title">{t.siteTitle}</span>
    </a>

    <nav class="site-nav" aria-label="Site">
      {#each siteLinks as link (link.href)}
        <a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>
          {link.label}
        </a>
      {/each}
      <a href={SOURCE_REPO} rel="noopener">{t.nav.source}</a>
    </nav>

    <PickerBar
      class="site-controls"
      labels={{
        theme: t.picker.theme,
        locale: t.picker.locale,
        textSize: t.picker.textSize,
        share: t.picker.share,
        link: t.links.label,
        search: t.picker.search,
        searchInput: t.picker.searchInput,
        searchSubmit: t.picker.searchSubmit
      }}
      links={projectLinks}
      linkProps={{ navigate: searchNavigate }}
      searchProps={{ navigate: searchNavigate }}
      themesUrl="/assets/themes/"
      themes={browser ? THEMES : []}
      themeProps={{
        defaultValue: 'light',
        detectFromSystem: true,
        sortThemes: false,
        themeLabels: {
          'united-arab-emirates-aegov-design-system': 'United Arab Emirates AEGOV Design System'
        },
        storageKey: 'public-value-guide-theme'
      }}
      locales={browser ? LOCALE_SLUGS : []}
      localeProps={{
        value: currentLocale,
        defaultValue: DEFAULT_LOCALE,
        storageKey: 'public-value-guide-locale',
        localeLabels: LOCALE_LABELS,
        onChange: handleLocaleChange
      }}
      textSizeProps={{ storageKey: 'public-value-guide-text-size' }}
      shareTargets={shareTargets}
      shareProps={{
        copyLabel: t.share.copyLink,
        copiedLabel: t.share.copied,
        copyFailedLabel: t.share.copyFailed
      }}
    />
  </GrailLayoutTopHeader>

  <GrailLayoutCenterMain class="site-main" id="main">
    <SearchGate {children} locale={chromeLocale ?? DEFAULT_LOCALE} strings={t.results} />
  </GrailLayoutCenterMain>

  <GrailLayoutBottomFooter class="site-footer">
    <p>
      <strong>{t.siteTitle}</strong> — {t.footer.tagline}
    </p>
    <p>
      {t.footer.sourceAndContributions} <a href={SOURCE_REPO} rel="noopener"
        >github.com/public-value-guide</a
      >. {t.footer.builtWith}
      <a href="https://github.com/LilyDesignSystem" rel="noopener">Lily Design System™</a>.
    </p>
    <p>
      {t.footer.ledBy}
      <a href="https://linkedin.com/in/joelparkerhenderson" rel="noopener">Joel Parker Henderson</a>.
    </p>
  </GrailLayoutBottomFooter>
</GrailLayout>
