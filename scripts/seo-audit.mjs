import { existsSync } from "node:fs";

const workerPath = new URL("../dist/server/index.js", import.meta.url);

if (!existsSync(workerPath)) {
  console.error("Audit SEO impossible : dist/server/index.js est absent. Lancez d'abord `npm run build`.");
  process.exit(1);
}

workerPath.searchParams.set("seo-audit", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerPath.href);

const responseCache = new Map();
const failures = [];
const warnings = [];
const searchableAgents = ["googlebot", "oai-searchbot", "perplexitybot", "claude-searchbot"];
const jsonOutput = process.argv.includes("--json");

function fail(message) {
  failures.push(message);
}

function warn(message) {
  warnings.push(message);
}

async function render(pathname, accept = "text/html") {
  const cacheKey = `${accept}:${pathname}`;
  if (!responseCache.has(cacheKey)) {
    responseCache.set(
      cacheKey,
      worker.fetch(
        new Request(`http://localhost${pathname}`, { headers: { accept } }),
        {
          ASSETS: {
            fetch: async () => new Response("Not found", { status: 404 }),
          },
        },
        {
          waitUntil() {},
          passThroughOnException() {},
        },
      ),
    );
  }

  const response = await responseCache.get(cacheKey);
  return response.clone();
}

function decodeEntities(value) {
  const named = new Map([
    ["amp", "&"],
    ["apos", "'"],
    ["gt", ">"],
    ["lt", "<"],
    ["nbsp", " "],
    ["quot", '"'],
  ]);

  return value.replace(/&(#(?:x[0-9a-f]+|\d+)|[a-z]+);/gi, (entity, body) => {
    if (body.startsWith("#")) {
      const hexadecimal = body[1]?.toLowerCase() === "x";
      const codePoint = Number.parseInt(body.slice(hexadecimal ? 2 : 1), hexadecimal ? 16 : 10);
      if (Number.isSafeInteger(codePoint) && codePoint >= 0 && codePoint <= 0x10ffff) {
        return String.fromCodePoint(codePoint);
      }
      return entity;
    }

    return named.get(body.toLowerCase()) ?? entity;
  });
}

function findTagEnd(source, from) {
  let quote = null;
  for (let index = from; index < source.length; index += 1) {
    const character = source[index];
    if (quote) {
      if (character === quote) quote = null;
    } else if (character === '"' || character === "'") {
      quote = character;
    } else if (character === ">") {
      return index;
    }
  }
  return -1;
}

function parseAttributes(source) {
  const attributes = new Map();
  let index = 0;

  while (index < source.length) {
    while (/\s|\//.test(source[index] ?? "")) index += 1;
    if (index >= source.length) break;

    const nameStart = index;
    while (index < source.length && !/[\s=/>]/.test(source[index])) index += 1;
    const name = source.slice(nameStart, index).toLowerCase();
    if (!name) {
      index += 1;
      continue;
    }

    while (/\s/.test(source[index] ?? "")) index += 1;
    let value = "";
    if (source[index] === "=") {
      index += 1;
      while (/\s/.test(source[index] ?? "")) index += 1;
      const quote = source[index];
      if (quote === '"' || quote === "'") {
        index += 1;
        const valueStart = index;
        while (index < source.length && source[index] !== quote) index += 1;
        value = source.slice(valueStart, index);
        if (source[index] === quote) index += 1;
      } else {
        const valueStart = index;
        while (index < source.length && !/[\s>]/.test(source[index])) index += 1;
        value = source.slice(valueStart, index);
      }
    }

    if (!attributes.has(name)) attributes.set(name, decodeEntities(value));
  }

  return attributes;
}

function scanMarkup(source) {
  const lowerSource = source.toLowerCase();
  const tokens = [];
  let cursor = 0;

  while (cursor < source.length) {
    const start = source.indexOf("<", cursor);
    if (start === -1) break;

    if (source.startsWith("<!--", start)) {
      const commentEnd = source.indexOf("-->", start + 4);
      cursor = commentEnd === -1 ? source.length : commentEnd + 3;
      continue;
    }

    const end = findTagEnd(source, start + 1);
    if (end === -1) break;

    const raw = source.slice(start + 1, end).trim();
    if (!raw || raw.startsWith("!") || raw.startsWith("?")) {
      cursor = end + 1;
      continue;
    }

    const closing = raw.startsWith("/");
    const nameStart = closing ? 1 : 0;
    let nameEnd = nameStart;
    while (nameEnd < raw.length && !/[\s/>]/.test(raw[nameEnd])) nameEnd += 1;
    const name = raw.slice(nameStart, nameEnd).toLowerCase();
    if (!name) {
      cursor = end + 1;
      continue;
    }

    const token = {
      attributes: closing ? new Map() : parseAttributes(raw.slice(nameEnd)),
      closing,
      end: end + 1,
      name,
      start,
    };
    tokens.push(token);

    if (!closing && (name === "script" || name === "style")) {
      const closeStart = lowerSource.indexOf(`</${name}`, end + 1);
      if (closeStart === -1) break;
      const closeEnd = findTagEnd(source, closeStart + name.length + 2);
      if (closeEnd === -1) break;
      tokens.push({ attributes: new Map(), closing: true, end: closeEnd + 1, name, start: closeStart });
      cursor = closeEnd + 1;
      continue;
    }

    cursor = end + 1;
  }

  return tokens;
}

function plainText(fragment) {
  const tokens = scanMarkup(fragment);
  let result = "";
  let cursor = 0;
  for (const token of tokens) {
    if (token.start > cursor) result += fragment.slice(cursor, token.start);
    cursor = token.end;
  }
  result += fragment.slice(cursor);
  return decodeEntities(result).replace(/\s+/g, " ").trim();
}

function elementTexts(source, tokens, elementName) {
  const starts = [];
  const values = [];
  for (const token of tokens) {
    if (token.name !== elementName) continue;
    if (!token.closing) {
      starts.push(token.end);
    } else if (starts.length > 0) {
      const contentStart = starts.pop();
      values.push(plainText(source.slice(contentStart, token.start)));
    }
  }
  return values;
}

function attributeValues(tokens, tagName, attributeName, predicate = () => true) {
  return tokens
    .filter((token) => !token.closing && token.name === tagName && predicate(token.attributes))
    .map((token) => token.attributes.get(attributeName))
    .filter((value) => typeof value === "string" && value.trim());
}

function normalizedText(value) {
  return value.replace(/\s+/g, " ").trim().toLocaleLowerCase("fr");
}

function normalizeUrl(value, base) {
  const url = new URL(value, base);
  url.hash = "";
  if (url.pathname !== "/") url.pathname = url.pathname.replace(/\/+$/, "");
  return url.href;
}

function pathnameForWorker(url) {
  return `${url.pathname}${url.search}`;
}

function extractMetadata(html) {
  const tokens = scanMarkup(html);
  const headStart = tokens.find((token) => token.name === "head" && !token.closing);
  const headEnd = headStart
    ? tokens.find((token) => token.name === "head" && token.closing && token.start >= headStart.end)
    : null;
  const headHtml = headStart && headEnd ? html.slice(headStart.end, headEnd.start) : "";
  const headTokens = scanMarkup(headHtml);
  const titles = elementTexts(headHtml, headTokens, "title").filter(Boolean);
  const headings = elementTexts(html, tokens, "h1").filter(Boolean);
  const descriptions = attributeValues(
    headTokens,
    "meta",
    "content",
    (attributes) => attributes.get("name")?.toLowerCase() === "description",
  );
  const canonicals = attributeValues(headTokens, "link", "href", (attributes) =>
    (attributes.get("rel") ?? "")
      .toLowerCase()
      .split(/\s+/)
      .includes("canonical"),
  );
  const robots = attributeValues(headTokens, "meta", "content", (attributes) => {
    const name = attributes.get("name")?.toLowerCase();
    return name === "robots" || name === "googlebot";
  });
  const hrefs = [...new Set(attributeValues(tokens, "a", "href"))];
  const ids = new Set(tokens.flatMap((token) => token.attributes.get("id") ?? []));
  const jsonLd = tokens.flatMap((token, index) => {
    if (token.name !== "script" || token.attributes.get("type") !== "application/ld+json") return [];
    return html.slice(token.end, tokens[index + 1]?.start);
  });

  return { canonicals, descriptions, headings, hrefs, ids, jsonLd, robots, titles };
}

function isNoIndex(response, metadata) {
  const directives = [...metadata.robots, response.headers.get("x-robots-tag") ?? ""];
  return directives.some((value) => /(^|[\s,])(?:noindex|none)([\s,]|$)/i.test(value));
}

function countValidJsonLd(blocks, pageUrl) {
  let valid = 0;
  for (const [index, block] of blocks.entries()) {
    try {
      const parsed = JSON.parse(block);
      if (!parsed || typeof parsed !== "object" || (Array.isArray(parsed) && parsed.length === 0)) {
        throw new Error("Un objet ou une liste de données est attendu.");
      }
      valid += 1;
    } catch (error) {
      fail(`${pageUrl} contient un bloc JSON-LD invalide (${index + 1}) : ${error.message}`);
    }
  }
  return valid;
}

function discoverablePages(linksByPage) {
  const visited = new Set(["/"]);
  const queue = ["/"];
  for (const pathname of queue) {
    for (const href of linksByPage.get(pathname) ?? []) {
      if (visited.has(href)) continue;
      visited.add(href);
      queue.push(href);
    }
  }
  return visited;
}

function addUniqueValue(index, value, pageUrl) {
  const key = normalizedText(value);
  if (!index.has(key)) index.set(key, []);
  index.get(key).push(pageUrl);
}

function reportDuplicates(label, index) {
  for (const pageUrls of index.values()) {
    if (pageUrls.length > 1) fail(`${label} dupliqué sur : ${pageUrls.join(", ")}`);
  }
}

function isPrimaryHtmlPath(url) {
  const lastSegment = url.pathname.split("/").filter(Boolean).at(-1) ?? "";
  return !lastSegment.includes(".") || lastSegment.toLowerCase().endsWith(".html");
}

function parseRobots(source) {
  const groups = [];
  const sitemaps = [];
  let group = null;

  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.split("#", 1)[0].trim();
    if (!line) continue;
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();

    if (key === "sitemap") {
      sitemaps.push(value);
      continue;
    }

    if (key === "user-agent") {
      if (!group || group.directives.length > 0) {
        group = { agents: [], directives: [] };
        groups.push(group);
      }
      group.agents.push(value.toLowerCase());
      continue;
    }

    if (group && (key === "allow" || key === "disallow")) {
      group.directives.push({ key, value });
    }
  }

  return { groups, sitemaps };
}

function robotCanCrawl(groups, agent, pathname) {
  const specific = groups.filter((group) => group.agents.includes(agent));
  const matchingGroups = specific.length ? specific : groups.filter((group) => group.agents.includes("*"));
  let matchedLength = -1;
  let allowed = true;

  for (const { key, value } of matchingGroups.flatMap((group) => group.directives)) {
    if (!value) continue;
    const exactEnd = value.endsWith("$");
    const path = exactEnd ? value.slice(0, -1) : value;
    const pattern = path.split("*").map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*");
    if (!new RegExp(`^${pattern}${exactEnd ? "$" : ""}`).test(pathname)) continue;
    const length = path.replaceAll("*", "").length;
    if (length > matchedLength || (length === matchedLength && key === "allow")) {
      matchedLength = length;
      allowed = key === "allow";
    }
  }

  return allowed;
}

async function main() {
  const sitemapResponse = await render("/sitemap.xml", "application/xml,text/xml;q=0.9,*/*;q=0.8");
  if (sitemapResponse.status !== 200) {
    fail(`/sitemap.xml répond avec le statut ${sitemapResponse.status}`);
  }
  const sitemapXml = await sitemapResponse.text();
  const sitemapTokens = scanMarkup(sitemapXml);
  const sitemapLocations = elementTexts(sitemapXml, sitemapTokens, "loc").filter(Boolean);
  if (sitemapLocations.length === 0) fail("Le sitemap ne contient aucune URL <loc>.");

  const parsedSitemapUrls = [];
  for (const location of sitemapLocations) {
    try {
      parsedSitemapUrls.push(new URL(location));
    } catch {
      fail(`URL invalide dans le sitemap : ${location}`);
    }
  }

  const duplicateSitemapUrls = parsedSitemapUrls
    .map((url) => normalizeUrl(url.href, url.href))
    .filter((url, index, urls) => urls.indexOf(url) !== index);
  if (duplicateSitemapUrls.length > 0) {
    fail(`URL(s) dupliquée(s) dans le sitemap : ${[...new Set(duplicateSitemapUrls)].join(", ")}`);
  }

  const siteOrigins = new Set(parsedSitemapUrls.map((url) => url.origin));
  if (siteOrigins.size > 1) {
    fail(`Le sitemap mélange plusieurs origines : ${[...siteOrigins].join(", ")}`);
  }
  const siteOrigin = parsedSitemapUrls[0]?.origin ?? "https://www.3h36agency.fr";

  const noIndexPaths = [
    "/mentions-legales",
    "/conditions-generales-vente",
    "/politique-confidentialite",
    "/cookies",
    "/observatoire-geo-savoie",
    "/diagnostic-acquisition-locale",
    "/offre-lancement",
  ];

  for (const pathname of noIndexPaths) {
    if (parsedSitemapUrls.some((url) => url.pathname === pathname)) {
      fail(`${pathname} ne doit pas figurer dans le sitemap tant qu'elle est noindex.`);
    }

    const response = await render(pathname);
    if (response.status !== 200) {
      fail(`${pathname} doit rester accessible avec un statut 200 (statut ${response.status}).`);
      continue;
    }

    const metadata = extractMetadata(await response.text());
    if (!isNoIndex(response, metadata)) {
      fail(`${pathname} doit declarer noindex tant que son contenu n'est pas publiable dans l'index.`);
    }
  }

  const titleIndex = new Map();
  const descriptionIndex = new Map();
  const canonicalIndex = new Map();
  const internalLinks = new Map();
  const pageMetadata = new Map();
  const linksByPage = new Map();
  let auditedPages = 0;
  let jsonLdBlocks = 0;

  for (const pageUrl of parsedSitemapUrls) {
    let response;
    try {
      response = await render(pathnameForWorker(pageUrl));
    } catch (error) {
      fail(`${pageUrl.href} ne peut pas être rendu : ${error instanceof Error ? error.message : String(error)}`);
      continue;
    }

    if (response.status !== 200) {
      fail(`${pageUrl.href} répond avec le statut ${response.status}`);
      continue;
    }

    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().startsWith("text/html")) {
      fail(`${pageUrl.href} n'est pas une page HTML (Content-Type : ${contentType || "absent"})`);
      continue;
    }

    auditedPages += 1;
    const html = await response.text();
    const metadata = extractMetadata(html);
    pageMetadata.set(pathnameForWorker(pageUrl), metadata);
    jsonLdBlocks += countValidJsonLd(metadata.jsonLd, pageUrl.href);

    if (metadata.titles.length !== 1) {
      fail(`${pageUrl.href} doit contenir exactement un <title> (trouvé : ${metadata.titles.length})`);
    } else {
      addUniqueValue(titleIndex, metadata.titles[0], pageUrl.href);
      if ([...metadata.titles[0]].length > 70) {
        warn(`Title long (${[...metadata.titles[0]].length} caractères) : ${pageUrl.href}`);
      }
    }

    if (metadata.descriptions.length !== 1) {
      fail(`${pageUrl.href} doit contenir exactement une meta description (trouvé : ${metadata.descriptions.length})`);
    } else {
      addUniqueValue(descriptionIndex, metadata.descriptions[0], pageUrl.href);
      if ([...metadata.descriptions[0]].length > 170) {
        warn(`Meta description longue (${[...metadata.descriptions[0]].length} caractères) : ${pageUrl.href}`);
      }
    }

    if (metadata.headings.length === 0) {
      fail(`${pageUrl.href} ne contient aucun H1 renseigné.`);
    }

    if (metadata.canonicals.length !== 1) {
      fail(`${pageUrl.href} doit contenir exactement un canonical (trouvé : ${metadata.canonicals.length})`);
    } else {
      try {
        const canonical = normalizeUrl(metadata.canonicals[0], pageUrl.href);
        addUniqueValue(canonicalIndex, canonical, pageUrl.href);
        if (canonical !== normalizeUrl(pageUrl.href, pageUrl.href)) {
          fail(`${pageUrl.href} déclare un canonical différent : ${canonical}`);
        }
      } catch {
        fail(`${pageUrl.href} déclare un canonical invalide : ${metadata.canonicals[0]}`);
      }
    }

    if (isNoIndex(response, metadata)) {
      fail(`${pageUrl.href} est noindex alors qu'elle figure dans le sitemap.`);
    }

    const crawlLinks = new Set();
    linksByPage.set(pageUrl.pathname, crawlLinks);
    for (const href of metadata.hrefs) {
      let target;
      try {
        target = new URL(href, pageUrl.href);
      } catch {
        fail(`${pageUrl.href} contient un href invalide : ${href}`);
        continue;
      }

      if (!["http:", "https:"].includes(target.protocol) || target.origin !== siteOrigin) continue;
      if (!isPrimaryHtmlPath(target)) continue;
      const key = pathnameForWorker(target);
      crawlLinks.add(target.pathname);
      if (!internalLinks.has(key)) internalLinks.set(key, { sources: new Set(), fragments: new Set() });
      const link = internalLinks.get(key);
      link.sources.add(pageUrl.href);
      if (target.hash) link.fragments.add(target.hash.slice(1));
    }
  }

  reportDuplicates("Title", titleIndex);
  reportDuplicates("Meta description", descriptionIndex);
  reportDuplicates("Canonical", canonicalIndex);

  let checkedFragments = 0;
  for (const [pathname, { sources, fragments }] of internalLinks) {
    try {
      const response = await render(pathname);
      if (response.status < 200 || response.status >= 400) {
        fail(`Lien interne cassé vers ${pathname} (statut ${response.status}), trouvé sur : ${[...sources].join(", ")}`);
        continue;
      }
      if (!response.ok || !fragments.size) continue;
      const metadata = pageMetadata.get(pathname) ?? extractMetadata(await response.text());
      for (const fragment of fragments) {
        checkedFragments += 1;
        if (!metadata.ids.has(decodeURIComponent(fragment))) fail(`Ancre introuvable : ${pathname}#${fragment}`);
      }
    } catch (error) {
      fail(
        `Lien interne impossible à rendre vers ${pathname}, trouvé sur ${[...sources].join(", ")} : ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  }

  const reachable = discoverablePages(linksByPage);
  const reachableCount = [...linksByPage.keys()].filter((pathname) => reachable.has(pathname)).length;
  const unreachable = parsedSitemapUrls.filter((url) => !reachable.has(url.pathname));
  for (const url of unreachable) warn(`Page du sitemap sans chemin depuis l’accueil : ${url.href}`);

  const robotsResponse = await render("/robots.txt", "text/plain,*/*;q=0.8");
  if (robotsResponse.status !== 200) fail(`/robots.txt répond avec le statut ${robotsResponse.status}`);
  const robotsText = await robotsResponse.text();
  const robots = parseRobots(robotsText);
  const sitemapInRobots = robots.sitemaps.some((value) => {
    try {
      return new URL(value).href === `${siteOrigin}/sitemap.xml`;
    } catch {
      return false;
    }
  });
  if (!sitemapInRobots) fail("robots.txt ne référence pas /sitemap.xml avec une URL absolue valide.");

  for (const agent of searchableAgents) {
    const blocked = parsedSitemapUrls.filter((url) =>
      !robotCanCrawl(robots.groups, agent, pathnameForWorker(url)),
    );
    if (blocked.length) fail(`robots.txt bloque ${agent} sur : ${blocked.map((url) => url.pathname).join(", ")}`);
    if (robotCanCrawl(robots.groups, agent, "/api/contact")) fail(`robots.txt n’exclut plus /api/ pour ${agent}.`);
  }

  const feedResponse = await render("/feed.xml", "application/rss+xml,application/xml;q=0.9,*/*;q=0.8");
  if (feedResponse.status !== 200) {
    fail(`/feed.xml repond avec le statut ${feedResponse.status}`);
  } else {
    const feedContentType = feedResponse.headers.get("content-type") ?? "";
    const feedXml = await feedResponse.text();
    if (!feedContentType.toLowerCase().includes("xml") || !/<rss\b/i.test(feedXml)) {
      fail("/feed.xml ne renvoie pas un flux RSS XML valide.");
    }
  }

  if (jsonOutput) {
    console.log(JSON.stringify({
      siteOrigin,
      indexablePagesChecked: auditedPages,
      reachableFromHome: reachableCount,
      internalRoutes: internalLinks.size,
      checkedFragments,
      jsonLdBlocks,
      searchableAgents,
      warnings,
      failures,
    }, null, 2));
    if (failures.length > 0) process.exitCode = 1;
    return;
  }

  if (failures.length > 0) {
    console.error(`\nAudit SEO échoué — ${failures.length} problème(s) détecté(s) :`);
    failures.forEach((message, index) => console.error(`${index + 1}. ${message}`));
    process.exitCode = 1;
    return;
  }

  if (warnings.length > 0) {
    console.warn(`Audit SEO : ${warnings.length} recommandation(s) non bloquante(s) :`);
    warnings.forEach((message, index) => console.warn(`${index + 1}. ${message}`));
  }

  console.log(`Audit SEO réussi — ${auditedPages} pages indexables et ${internalLinks.size} routes internes vérifiées.`);
  console.log(`${jsonLdBlocks} blocs JSON-LD de syntaxe valide, ${checkedFragments} ancres vérifiées et ${reachableCount}/${auditedPages} pages du sitemap accessibles depuis l’accueil.`);
  console.log("Sitemap, métadonnées, canoniques, indexabilité, liens internes et robots SEO/GEO : OK.");
}

await main();
