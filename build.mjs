// Builds the static site. No dependencies: `node build.mjs`.
// English -> repository root (served at marcinmoskala.com by GitHub Pages).
// Polish  -> _pl/ (published to the marcinmoskala.pl repository by scripts/publish-pl.sh).
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { readdirSync } from "node:fs";
import { site, books, shelf, about, projects, games, offeredTalks } from "./src/content.mjs";
import { strings, confText } from "./src/strings.mjs";

const talks = JSON.parse(readFileSync("src/talks.json", "utf8"));
const OUT = { en: ".", pl: "_pl" };

// ---------- articles (articles/*.md: front matter + Markdown) ----------
function inline(text) {
  return esc(text)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}
function markdown(src) {
  return src.trim().split(/\n{2,}/).map((b) => {
    const h = b.match(/^(#{2,3}) (.+)$/);
    if (h) return `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;
    if (/^- /m.test(b)) return `<ul>${b.split("\n").map((l) => `<li>${inline(l.replace(/^- /, ""))}</li>`).join("")}</ul>`;
    return `<p>${inline(b.replace(/\n/g, " "))}</p>`;
  }).join("\n        ");
}
const articles = existsSync("articles")
  ? readdirSync("articles").filter((f) => f.endsWith(".md")).map((f) => {
      const m = readFileSync(join("articles", f), "utf8").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      if (!m) throw new Error(`Article ${f} has no front matter`);
      const meta = Object.fromEntries(m[1].split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]));
      for (const k of ["title", "date", "lang", "description"]) if (!meta[k]) throw new Error(`Article ${f}: missing ${k}`);
      return { ...meta, slug: f.replace(/\.md$/, ""), body: m[2] };
    }).sort((a, b) => b.date.localeCompare(a.date))
  : [];
// false: articles are unlisted. They open under their own address, but there is no Blog tab, no list
// (/blog/ goes to the home page), no sitemap entry, and search engines are asked not to index them.
const BLOG_LISTED = false;
const articlesIn = (lang) => articles.filter((a) => a.lang === lang);
const PAGES = (lang) => ["/", "/projects/", "/games/", ...games.map((g) => `/games/${g.slug}/`), "/talks/", ...(BLOG_LISTED && articlesIn(lang).length ? ["/blog/", ...articlesIn(lang).map((a) => `/blog/${a.slug}/`)] : []), "/conf/"];

// ---------- helpers ----------
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const L = (v, lang) => (v && typeof v === "object" && !Array.isArray(v) && "en" in v ? v[lang] : v);
const fill = (s) => s.replaceAll("{linkedin}", site.linkedin);
const isVideo = (url = "") => /youtube\.com|youtu\.be|vimeo\.com/.test(url);
const validate = () => {
  const types = new Set(Object.keys(strings.en.types));
  const seen = new Set();
  for (const x of talks) {
    if (!/^\d{4}(-\d{2}(-\d{2})?)?$/.test(x.date)) throw new Error(`Bad date: ${JSON.stringify(x)}`);
    if (!types.has(x.type)) throw new Error(`Unknown type: ${JSON.stringify(x)}`);
    if (!x.event) throw new Error(`Missing event: ${JSON.stringify(x)}`);
    const key = `${x.date}|${x.title}|${x.event}`;
    if (seen.has(key)) throw new Error(`Duplicate talk: ${key}`);
    seen.add(key);
  }
};

function shortDate(date, locale) {
  const [y, m, d] = date.split("-").map(Number);
  if (!m) return "";
  const opts = d ? { month: "short", day: "numeric" } : { month: "short" };
  return new Date(Date.UTC(y, m - 1, d || 1)).toLocaleDateString(locale, { ...opts, timeZone: "UTC" });
}

function monthYear(date, locale) {
  const [y, m] = date.split("-").map(Number);
  if (!m) return String(y);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(locale, { month: "short", year: "numeric", timeZone: "UTC" });
}

function talkTitle(x, s) {
  let title = x.title;
  for (const [a, b] of s.titleFixes) title = title.replace(a, b);
  return title;
}

function talkRow(x, s, { withYear = false } = {}) {
  // A talk whose title we don't know is listed under the event name.
  const title = esc(x.title ? talkTitle(x, s) : x.event);
  const place = x.place && !x.event.includes(x.place) ? s.places[x.place] || x.place : null;
  const where = [x.title ? x.event : null, place].filter(Boolean).map(esc).join(", ");
  const kind = [s.types[x.type], x.lang === "PL" && s.lang !== "pl" ? s.inPolish : null].filter(Boolean).join(" · ");
  const marker = x.url ? `<span class="marker" aria-hidden="true">${isVideo(x.url) ? "▶" : "↗"}</span>` : "";
  const label = withYear ? monthYear(x.date, s.locale) : shortDate(x.date, s.locale);
  const langAttr = x.lang === "PL" && s.lang !== "pl" ? ` lang="pl"` : "";
  return `<li data-type="${x.type}">
      <time datetime="${x.date}">${esc(label)}</time>
      <div><${x.url ? `a href="${esc(x.url)}"` : "span"} class="title"${langAttr}>${title}${marker}</${x.url ? "a" : "span"}>
        <div class="where">${where} <span class="kind">${esc(kind)}</span></div></div>
    </li>`;
}

// lang attribute for names that are not in the page language
const langOf = (text, lang, explicit) => {
  const l = explicit || (/od podstaw|Podaj Dalej/.test(text) ? "pl" : null);
  return l && l !== lang ? ` lang="${l}"` : "";
};

function fan(keys) {
  const n = keys.length;
  return `<div class="fan" style="--n:${n}">${keys.map((k, i) => {
    const b = books[k];
    return `<a href="${esc(b.url)}" style="--i:${i - (n - 1) / 2};z-index:${n - Math.abs(Math.round(i - (n - 1) / 2))}" title="${esc(b.name)}"><img src="${b.cover}" alt="${esc(b.name)}" width="300" height="450" loading="lazy"></a>`;
  }).join("")}</div>`;
}

// Overlapping screenshots, each a link; the first one is in front.
function shots(list, lang) {
  return `<div class="shots">${list.map((s, i) => {
    const name = L(s.name, lang);
    return `<a href="${esc(s.url)}" style="z-index:${list.length - i}" title="${esc(name)}"><img src="${s.image}" alt="${esc(name)}" width="640" height="400" loading="lazy"></a>`;
  }).join("")}</div>`;
}

function card(p, lang) {
  const name = esc(L(p.name, lang));
  const media = p.fan
    ? fan(p.fan)
    : p.shots
      ? shots(p.shots, lang)
    : p.url
      ? `<a class="shot" href="${esc(p.url)}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="800" height="500" loading="lazy"></a>`
      : `<div class="shot"><img src="${p.image}" alt="" width="800" height="500" loading="lazy"></div>`;
  const links = [
    ...(p.bookLinks ? p.fan.map((k) => ({ name: books[k].name, url: books[k].url, lang: books[k].lang })) : []),
    ...(p.shots || []).map((s) => ({ name: L(s.name, lang), url: s.url })),
    ...(p.links || []).map((x) => ({ name: L(x.name, lang), url: x.url })),
  ];
  return `
      <article class="card" id="${p.id}">
        ${media}
        <h3>${p.url ? `<a href="${esc(p.url)}"${langOf(name, lang)}>${name}</a>` : `<span${langOf(name, lang)}>${name}</span>`}</h3>
        ${p.meta ? `<p class="meta">${esc(L(p.meta, lang))}</p>` : ""}
        <p class="desc">${esc(L(p.desc, lang)).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')}</p>
        ${links.length ? `<p class="card-links">${links.map((x) => `<a href="${esc(x.url)}"${langOf(x.name, lang, x.lang)}>${esc(x.name)}</a>`).join("")}</p>` : ""}
      </article>`;
}

// ---------- layout ----------
function layout({ lang, path, altPath = path, title, description, body, active, jsonLd, scripts = "", noindex = false, ogImage, ogType }) {
  const s = strings[lang];
  const other = s.otherLang;
  const url = site.domains[lang] + path;
  const fullTitle = title ? `${title} — ${site.name}` : site.name;
  const nav = ["about", "projects", "talks", ...(BLOG_LISTED && articlesIn(lang).length ? ["blog"] : [])].map((k) => {
    const href = k === "about" ? "/" : `/${k}/`;
    return `<a href="${href}"${active === k ? ` aria-current="page"` : ""}>${s.nav[k]}</a>`;
  }).join("");
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description || s.metaDescription)}">
  ${noindex ? `<meta name="robots" content="noindex">` : `<link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="${lang}" href="${url}">
  <link rel="alternate" hreflang="${other}" href="${site.domains[other] + altPath}">
  <link rel="alternate" hreflang="x-default" href="${site.domains.en + path}">`}
  <meta property="og:type" content="${ogType || (path === "/" ? "profile" : "website")}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description || s.metaDescription)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${site.domains[lang]}${ogImage || site.portrait}">
  <meta property="og:locale" content="${s.locale.replace("-", "_")}">
  <meta name="twitter:card" content="${ogImage ? "summary_large_image" : "summary"}">
  <meta name="twitter:site" content="@marcinmoskala">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400..600;1,7..72,400&family=JetBrains+Mono:wght@400;500&display=swap&subset=latin-ext" rel="stylesheet">
  <link rel="stylesheet" href="/style.css?v=${VERSION}">
  ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ""}
</head>
<body>
  <div class="wrap">
    <header class="top">
      <a class="name" href="/">${site.name}</a>
      <nav aria-label="${lang === "pl" ? "Główna" : "Main"}">${nav}<a class="lang" href="${site.domains[other] + altPath}" hreflang="${other}" lang="${other}">${s.otherLabel}</a></nav>
    </header>
    <main id="main">
${body}
    </main>
    <footer>
      <span>© ${new Date().getFullYear()} ${site.name}</span>
    </footer>
  </div>
  ${scripts}
</body>
</html>
`;
}

// ---------- pages ----------
function homePage(lang) {
  const s = strings[lang];
  const recent = talks.filter((x) => x.url).slice(0, 5);
  const body = `
      <section class="intro">
        <img class="portrait" src="${site.portrait}" alt="${site.name}" width="112" height="112" fetchpriority="high">
        <div>
          <h1>${site.name}</h1>
          <p class="subtitle">${esc(L(about.subtitle, lang))}</p>
        </div>
      </section>
      <div class="prose">
        ${L(about.bio, lang).map((p) => `<p>${p}</p>`).join("\n        ")}
        <p class="contact">${fill(L(about.contact, lang))}</p>
        <p class="elsewhere">${site.social.map((x) => `<a href="${x.url}">${x.name}</a>`).join(" · ")}</p>
      </div>

      <h2>${esc(s.books)}</h2>
      <div class="shelf">
        ${shelf[lang].map((k) => {
          const b = books[k];
          return `<a class="book" href="${b.url}"><img src="${b.cover}" alt="" width="300" height="450"><span${/od podstaw/.test(b.name) && lang === "en" ? ` lang="pl"` : ""}>${esc(b.name)}</span></a>`;
        }).join("\n        ")}
      </div>

      <h2>${esc(s.recentTalks)}</h2>
      <ol class="talks">
        ${recent.map((x) => talkRow(x, s, { withYear: true })).join("\n        ")}
      </ol>
      <p><a href="/talks/">${esc(s.allTalks)}</a></p>`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": `${site.domains.en}/#person`, name: site.name, url: site.domains[lang] + "/",
        image: site.domains[lang] + site.portrait, jobTitle: s.jobTitle,
        worksFor: [{ "@type": "Organization", name: "Bank Pekao", url: "https://www.pekao.com.pl" }],
        founder: { "@type": "Organization", name: "kt.academy", url: "https://kt.academy" },
        sameAs: site.social.map((x) => x.url) },
      ...["ek", "kc", "ke", "fk", "ak"].map((k) => ({ "@type": "Book", name: books[k].name, url: books[k].url,
        image: site.domains[lang] + books[k].cover, author: { "@id": `${site.domains.en}/#person` } })),
    ],
  };
  return layout({ lang, path: "/", body, active: "about", jsonLd });
}

function projectsPage(lang) {
  const s = strings[lang];
  const body = `
      <h1>${esc(s.titles.projects)}</h1>
      <p class="subtitle">${esc(s.projectsSubtitle)}</p>
      <div class="cards">${projects.featured.map((p) => card(p, lang)).join("")}
      </div>`;
  return layout({ lang, path: "/projects/", title: s.titles.projects, body, active: "projects" });
}

// ---------- games ----------
const gameName = (g, lang) => L(g.name, lang);
const nameLang = (g, lang) => (typeof g.lang === "string" && g.lang !== lang ? ` lang="${g.lang}"` : "");
const shotSrc = (g, lang, i) => `/static/img/games/${g.slug}/${lang}-${i}.jpg`;

const imgSize = (g) => { const [w, h] = g.landscape ? [1100, 506] : g.shotSize || [480, 1043]; return `width="${w}" height="${h}"`; };
const stageStyle = (g) => `--c1:${g.theme[0]};--c2:${g.theme[1]}`;

function storeButtons(g, lang) {
  const s = strings[lang].games;
  const btn = (label, url, primary) => url
    ? `<a class="btn${primary ? " primary" : ""}" href="${esc(url)}">${esc(label)}</a>`
    : `<span class="btn off">${esc(label)} <small>${esc(s.soon)}</small></span>`;
  return `<p class="get">${btn(s.play, g.web, true)}${btn(s.appStore, g.ios)}${btn(s.googlePlay, g.android)}</p>`;
}

// Links from posts and articles carry utm_source; the games record it, so pass it on to the game.
const utmScript = `<script>
(() => {
  const utm = [...new URLSearchParams(location.search)].filter(([k]) => k.startsWith("utm_"));
  if (!utm.length) return;
  for (const a of document.querySelectorAll('.get a.primary, a[href^="/games/"]')) {
    const url = new URL(a.href);
    for (const [k, v] of utm) url.searchParams.set(k, v);
    a.href = url.href;
  }
})();
</script>`;

function gamesPage(lang) {
  const s = strings[lang], gs = s.games;
  const items = games.map((g) => `
        <article class="card" id="${g.slug}">
          <a class="stage small${g.landscape ? " land" : ""}" href="/games/${g.slug}/" tabindex="-1" aria-hidden="true" style="${stageStyle(g)}">${(g.landscape ? [1, 2] : [1, 2, 3]).map((i) => `<img src="${shotSrc(g, lang, i)}" alt="" ${imgSize(g)} loading="lazy">`).join("")}</a>
          <h3><a href="/games/${g.slug}/"${nameLang(g, lang)}>${esc(gameName(g, lang))}</a></h3>
          <p class="meta">${esc(L(g.ages, lang))}</p>
          <p class="desc">${esc(L(g.summary, lang))}</p>
        </article>`).join("");
  const body = `
      <h1>${esc(gs.title)}</h1>
      <p class="subtitle">${esc(gs.subtitle)}</p>
      <div class="cards">${items}
      </div>`;
  const jsonLd = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: games.map((g, i) => ({
    "@type": "ListItem", position: i + 1, url: `${site.domains[lang]}/games/${g.slug}/`, name: gameName(g, lang) })) };
  return layout({ lang, path: "/games/", title: gs.title, description: gs.meta, body, active: "projects", jsonLd, scripts: utmScript });
}

function gamePage(g, lang) {
  const s = strings[lang], gs = s.games;
  const name = gameName(g, lang), alt = g.altName ? L(g.altName, lang) : null;
  const shotsHtml = Array.from({ length: g.shots }, (_, i) =>
    `<img src="${shotSrc(g, lang, i + 1)}" alt="${esc(L(g.shotAlts, lang)[i])}" ${imgSize(g)}${i < 3 ? ` fetchpriority="high"` : ` loading="lazy"`}>`).join("");
  // Optional video (g.video: URL of an mp4), shown right under the screenshots.
  const videoHtml = g.video ? `\n      <video class="trailer" controls preload="metadata" playsinline${g.poster ? ` poster="${g.poster}"` : ""} src="${esc(g.video)}"></video>` : "";
  const others = games.filter((x) => x !== g).map((x) => `<a href="/games/${x.slug}/"${nameLang(x, lang)}>${esc(gameName(x, lang))}</a>`).join("");
  const body = `
      <p class="crumb"><a href="/games/">${esc(gs.back)}</a></p>
      <h1${nameLang(g, lang)}>${esc(name)}</h1>
      <p class="subtitle">${esc(L(g.tagline, lang))}</p>
      ${storeButtons(g, lang)}
      <div class="stage wide${g.landscape ? " land" : ""}" style="${stageStyle(g)}">${shotsHtml}</div>${videoHtml}
      <div class="prose game">
        ${L(g.idea, lang).map((p) => `<p>${p}</p>`).join("\n        ")}
        <h2>${esc(L(g.insideTitle, lang))}</h2>
        <ul>${L(g.inside, lang).map((x) => `<li>${x}</li>`).join("")}</ul>
      </div>
      <div class="prose game">
        <h2>${lang === "pl" ? "Warto wiedzieć" : "Good to know"}</h2>
        <ul>${L(g.facts, lang).map((x) => `<li>${x}</li>`).join("")}</ul>
      </div>
      ${storeButtons(g, lang)}
      <h2>${esc(gs.more)}</h2>
      <p class="more">${others}</p>`;
  const stores = [g.ios && "iOS", g.android && "Android"].filter(Boolean);
  const jsonLd = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: alt ? `${name} (${alt})` : name,
    applicationCategory: g.slug === "polytopia-trainer" ? "GameApplication" : "EducationalApplication",
    operatingSystem: ["Web", ...stores].join(", "), url: site.domains[lang] + `/games/${g.slug}/`,
    description: L(g.summary, lang), image: site.domains[lang] + g.cover, isAccessibleForFree: true,
    inLanguage: g.slug === "polytopia-trainer" ? "en" : ["pl", "en"],
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    screenshot: Array.from({ length: g.shots }, (_, i) => site.domains[lang] + shotSrc(g, lang, i + 1)),
    author: { "@type": "Person", name: site.name, url: site.domains[lang] + "/" } };
  return layout({ lang, path: `/games/${g.slug}/`, title: L(g.title, lang), description: L(g.summary, lang), body, active: "projects", jsonLd, ogImage: g.cover, scripts: utmScript });
}

function talksPage(lang) {
  const s = strings[lang];
  const counts = {};
  talks.forEach((x) => (counts[x.type] = (counts[x.type] || 0) + 1));
  const types = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  const filters = [["all", talks.length], ...types.map((tp) => [tp, counts[tp]])]
    .map(([f, n]) => `<button type="button" data-f="${f}" aria-pressed="${f === "all"}">${esc(f === "all" ? (lang === "pl" ? "wszystkie" : "all") : s.types[f])} <span class="n">${n}</span></button>`).join("");
  const byYear = {};
  talks.forEach((x) => (byYear[x.date.slice(0, 4)] ??= []).push(x));
  const years = Object.keys(byYear).sort().reverse().map((y) => `
        <section class="year" data-year="${y}">
          <h3>${y}</h3>
          <ol class="talks">
            ${byYear[y].map((x) => talkRow(x, s)).join("\n            ")}
          </ol>
        </section>`).join("");
  const body = `
      <h1>${esc(s.titles.talks)}</h1>

      <div class="filters" role="group" aria-label="${esc(s.filterLabel)}">${filters}</div>
      <div id="talk-list">${years}
      </div>`;
  return layout({ lang, path: "/talks/", title: s.titles.talks, body, active: "talks",
    scripts: `<script src="/talks.js?v=${VERSION}"></script>` });
}

function blogPage(lang) {
  const s = strings[lang];
  const rows = articlesIn(lang).map((a) => `<li>
      <time datetime="${a.date}">${esc(monthYear(a.date, s.locale))}</time>
      <div><a href="/blog/${a.slug}/" class="title">${esc(a.title)}</a>
        <div class="where">${esc(a.description)}</div></div>
    </li>`).join("\n        ");
  const body = `
      <h1>${esc(s.titles.blog)}</h1>
      <ol class="talks">
        ${rows}
      </ol>`;
  return layout({ lang, path: "/blog/", altPath: "/", title: s.titles.blog, body, active: "blog" });
}

function articlePage(a, lang) {
  const s = strings[lang];
  const body = `${BLOG_LISTED ? `
      <p class="crumb"><a href="/blog/">${esc(s.blogBack)}</a></p>` : ""}
      <h1>${esc(a.title)}</h1>
      <p class="subtitle"><time datetime="${a.date}">${esc(new Date(a.date + "T00:00:00Z").toLocaleDateString(s.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }))}</time></p>
      <div class="prose article">
        ${markdown(a.body)}
      </div>`;
  const jsonLd = { "@context": "https://schema.org", "@type": "BlogPosting", headline: a.title, description: a.description,
    datePublished: a.date, inLanguage: a.lang, url: site.domains[lang] + `/blog/${a.slug}/`,
    author: { "@type": "Person", name: site.name, url: site.domains[lang] + "/" } };
  return layout({ lang, path: `/blog/${a.slug}/`, altPath: "/", title: a.title, description: a.description, body, active: "blog", jsonLd, ogType: "article", noindex: !BLOG_LISTED });
}

function confPage(lang) {
  const s = strings[lang];
  const c = confText[lang];
  const body = `
      <h1>${esc(s.titles.conf)}</h1>
      <div class="prose">
        <p>${c.intro}</p>
        <h2>${esc(c.termsHeading)}</h2>
        <ul>${c.terms.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <h2>${esc(c.talksHeading)}</h2>
        <ul class="items">${offeredTalks.map((x) => `<li><div class="head"><b>${esc(x.title)}</b>${x.video ? `<a class="meta" href="${x.video}">▶ ${esc(c.video)}</a>` : ""}</div><p>${esc(L(x.desc, lang))}</p></li>`).join("")}</ul>
        <h2>${esc(c.workshopsHeading)}</h2>
        <p>${c.workshops}</p>
        <h2>${esc(c.contactHeading)}</h2>
        <p>${fill(c.contact)}</p>
      </div>`;
  return layout({ lang, path: "/conf/", title: s.titles.conf, body });
}

function notFoundPage(lang) {
  const s = strings[lang];
  return layout({ lang, path: "/404.html", title: s.titles.notFound, body: `
      <h1>404</h1>
      <p class="subtitle">${s.notFound}</p>`, noindex: true });
}

const redirectPage = (to) => `<!doctype html>
<html><head><meta charset="utf-8"><title>Redirecting…</title>
<link rel="canonical" href="${to}"><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${to}"></head>
<body><a href="${to}">${to}</a></body></html>
`;

// ---------- write ----------
const VERSION = Date.now().toString(36);
const write = (path, content) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, content); };

validate();
rmSync(OUT.pl, { recursive: true, force: true });
for (const lang of ["en", "pl"]) {
  const out = OUT[lang];
  write(join(out, "index.html"), homePage(lang));
  write(join(out, "projects/index.html"), projectsPage(lang));
  write(join(out, "games/index.html"), gamesPage(lang));
  for (const g of games) write(join(out, `games/${g.slug}/index.html`), gamePage(g, lang));
  write(join(out, "talks/index.html"), talksPage(lang));
  if (articlesIn(lang).length) {
    write(join(out, "blog/index.html"), BLOG_LISTED ? blogPage(lang) : redirectPage("/"));
    for (const a of articlesIn(lang)) write(join(out, `blog/${a.slug}/index.html`), articlePage(a, lang));
  }
  write(join(out, "conf/index.html"), confPage(lang));
  write(join(out, "404.html"), notFoundPage(lang));
  write(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES(lang).map((p) => `  <url><loc>${site.domains[lang]}${p}</loc></url>`).join("\n")}
</urlset>
`);
  write(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.domains[lang]}/sitemap.xml\n`);
  if (lang === "pl") {
    for (const f of ["style.css", "talks.js", "favicon.svg", ".nojekyll"]) cpSync(f, join(out, f));
    for (const d of ["static/img/books", "static/img/games", "static/img/projects", "static/video", "static/press", "privacy-policy"]) cpSync(d, join(out, d), { recursive: true });
    cpSync("static/img/portrait.jpg", join(out, "static/img/portrait.jpg"));
    write(join(out, "CNAME"), "marcinmoskala.pl\n");
  }
}

// Old URLs from the previous Jekyll site that may still be linked from elsewhere.
write("conf.html", redirectPage("/conf/"));
write("skills.html", redirectPage("/"));
write("delegates/index.html", redirectPage("https://kt.academy/article/ak-property-delegation"));
if (!articlesIn("en").length) write("blog/index.html", redirectPage("https://kt.academy/article"));
write("blog-pl/index.html", redirectPage("https://kt.academy/article"));

console.log(`Built ${talks.length} talks, ${projects.featured.length} project cards → ./ (en) and ${OUT.pl}/ (pl)`);
