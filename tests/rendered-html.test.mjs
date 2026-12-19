import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/", init = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      ...init,
      headers: { accept: "text/html", ...init.headers },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the agency homepage and prioritizes the requested projects", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  const title = html.match(/<h1 id="hero-title">(.*?)<\/h1>/)?.[1];
  assert.equal(title?.replace(/<[^>]+>/g, ""), "Agence web, SEO et Google Ads en Savoie.");
  assert.doesNotMatch(html, /Cadrer avant de produire|Mesurer ce qui compte|expertise-number/);
  for (const image of ["feuille-de-route", "aviszen-responsive", "suivi-acquisition"]) {
    assert.ok(html.includes(`/images/expertises/${image}.webp`));
  }
  assert.match(html, /panorama-savoie\.webp/);
  assert.match(html, /class="client-belt-heading">.*Projets réalisés.*href="\/realisations"[^>]*>Voir les études de cas/);
  assert.doesNotMatch(html, /client-pause|Mettre le défilement en pause/);
  assert.match(html, /class="client-group" aria-hidden="true"/);
  assert.match(html, /<h2 id="intro-title">Un groupement <em>d’indépendants<\/em> basé à Chambéry\.<\/h2>/i);
  assert.match(html, /Web · SEO · Google Ads/i);
  assert.deepEqual([...html.matchAll(/<h2 id="expertise-([^"]+)"/g)].map((match) => match[1]), [
    "strategie", "digital", "acquisition",
  ]);
  assert.match(html, /Voir l’étude de cas AvisZen/i);
  assert.match(html, /class="brand-hour">3h</i);
  assert.match(html, /class="brand-minute">36</i);
  assert.doesNotMatch(html, /brand-spark|Le cadre de travail|Ce qui doit rester clair/i);

  const orderedCaseLinks = [
    "/realisations/plum",
    "/realisations/urgeza",
    "/realisations/aviszen",
    "/realisations/delco-ink",
  ];

  let previousIndex = -1;
  for (const href of orderedCaseLinks) {
    const index = html.indexOf(`href="${href}"`);
    assert.ok(index > previousIndex, `${href} doit apparaître dans l’ordre prioritaire`);
    previousIndex = index;
  }
});

test("renders crawlable desktop and mobile navigation for priority SEO pages", async () => {
  const response = await render();
  assert.equal(response.status, 200);

  const html = await response.text();
  const headerHtml = html.match(/<header class="site-header">[\s\S]*?<\/header>/i)?.[0] ?? "";
  assert.ok(headerHtml, "Le header doit etre rendu dans le HTML initial");
  assert.match(headerHtml, /aria-controls="desktop-solutions-navigation"/i);
  assert.match(headerHtml, /aria-controls="desktop-secteurs-navigation"/i);
  assert.match(headerHtml, /aria-controls="desktop-projects-navigation"/i);
  assert.match(headerHtml, /aria-controls="desktop-resources-navigation"/i);
  assert.match(headerHtml, /aria-controls="desktop-agency-navigation"/i);
  assert.match(headerHtml, /id="mobile-navigation-panel"/i);

  for (const href of [
    "/strategie-digitale-savoie",
    "/referencement-seo",
    "/geo",
    "/gestion-google-ads",
    "/secteurs/batiment",
    "/secteurs/pme",
    "/agence-web-chambery",
    "/realisations/plum",
    "/ressources/seo-vs-geo-pme",
    "/a-propos",
  ]) {
    assert.ok(headerHtml.includes(`href="${href}"`), `${href} doit rester accessible depuis le header`);
  }

  assert.doesNotMatch(headerHtml, /href="\/observatoire-geo-savoie"/i);
});

test("keeps the footer focused on the core services", async () => {
  const html = await (await render("/")).text();
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "";
  const expertiseLinks = footer.match(/<h2>Expertises<\/h2>([\s\S]*?)<\/div>/)?.[1] ?? "";
  assert.deepEqual([...expertiseLinks.matchAll(/href="([^"]+)"/g)].map((match) => match[1]), [
    "/strategie-digitale-savoie",
    "/services#offres-web",
    "/referencement-seo",
    "/gestion-google-ads",
  ]);
  assert.match(await (await render("/services")).text(), /id="offres-web"/);
});

const cases = [
  ["plum", "Plum", "https://plum-dun-six.vercel.app/"],
  ["urgeza", "URGEZA", "https://urgeza.com/"],
  ["aviszen", "AvisZen", "https://www.monaviszen.fr/"],
  ["delco-ink", "Delco Ink", "https://www.delco-ink.fr/"],
  ["wildeye", "WildEye", "https://wild-eye-theta.vercel.app/"],
  ["cramdesk", "CramDesk", "https://www.cramdesk.com/"],
];

test("shows only current projects in the portfolio and homepage", async () => {
  for (const path of ["/", "/realisations"]) {
    const html = await (await render(path)).text();
    assert.doesNotMatch(html, /flowsaver|loris[- ]lazulis/i);
    assert.match(html, /cramdesk-atelier\.webp/);
    assert.ok(html.replaceAll("<!-- -->", "").includes(`${cases.length} projets`));
  }
});

for (const [slug, name, website] of cases) {
  test(`renders the ${name} case study with a separate live-site link`, async () => {
    const response = await render(`/realisations/${slug}`);
    assert.equal(response.status, 200);

    const html = await response.text();
    assert.match(html, new RegExp(`<h1>${name}<\\/h1>`, "i"));
    assert.match(html, /Lire l’étude de cas/i);
    assert.match(html, /Voir le site web/i);
    assert.ok(html.includes(`href="${website}"`));
  });
}

test("renders a direct contact journey without self-categorising the project", async () => {
  const response = await render("/contact");
  assert.equal(response.status, 200);

  const html = (await response.text()).match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? "";
  assert.doesNotMatch(html, /contact-promise|Un premier échange.*simple et utile/i);
  assert.match(html, /Parlons de l’essentiel/i);
  assert.match(html, /Pas besoin d’un brief complet/i);
  assert.match(html, /Votre sujet principal/i);
  assert.match(html, /Site web &amp; outils/i);
  assert.match(html, /Google Ads \(SEA\) &amp; acquisition/i);
  assert.match(html, /Stratégie et pilotage/i);
  assert.match(html, /Votre entreprise ou activité/i);
  assert.match(html, /Envoyer ma demande/i);
  assert.doesNotMatch(html, /Sélectionnez un sujet pour continuer|2 étapes/i);
  assert.doesNotMatch(html, /Site web, acquisition &amp; outils|Photo &amp; vidéo|Identité &amp; contenu/i);
  assert.doesNotMatch(html, /Google Ads<\/span>|Budget indicatif|Accompagnement mensuel/i);
});

test("keeps a direct contact journey on the homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /href="\/contact"/i);
  assert.match(html, /Commençons par remettre le besoin au clair/i);
  assert.match(html, /06 11 15 75 01/i);
  assert.match(html, /contact@3h36agency\.fr/i);
  assert.match(html, /Parler de votre projet/i);
});

test("identifies the agency contact with a link to published work", async () => {
  const response = await render("/a-propos");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Loris Ducroux/i);
  assert.match(html, /Voir les réalisations/i);
  assert.doesNotMatch(html, /Lilian|Photo à remplacer|Deux indépendants/i);
});

test("connects the Google Ads service to a preselected contact topic", async () => {
  const serviceResponse = await render("/gestion-google-ads");
  assert.equal(serviceResponse.status, 200);
  assert.match(await serviceResponse.text(), /href="\/contact\?sujet=sea"/);

  const contactResponse = await render("/contact?sujet=sea");
  assert.equal(contactResponse.status, 200);
  const html = await contactResponse.text();
  assert.match(html, /<option(?=[^>]*\bvalue="sea")(?=[^>]*\bselected(?:=""|\s|>))[^>]*>/);
  assert.match(html, /rel="canonical" href="https:\/\/www\.3h36agency\.fr\/contact"/);
});

test("keeps the strategy page indexable and retires discontinued offers and projects", async () => {
  const retired = ["/identite-visuelle-chambery", "/photo-video-entreprise-savoie", "/secteurs/batiment/photo-video", "/realisations/flowsaver", "/realisations/loris-lazulis"];
  const sitemap = await (await render("/sitemap.xml", { headers: { accept: "application/xml" } })).text();
  assert.ok(sitemap.includes("/strategie-digitale-savoie"));
  const strategy = await render("/strategie-digitale-savoie");
  assert.equal(strategy.status, 200);
  assert.match(await strategy.text(), /Stratégie digitale et pilotage de projet en Savoie/);

  for (const pathname of retired) {
    assert.ok(!sitemap.includes(pathname), pathname);
    assert.equal((await render(pathname)).status, 404, pathname);
  }
});

test("pairs service and sector headings with a relevant visual and a contact route", async () => {
  for (const [path, image] of [
    ["/agence-web-chambery", "ville-alpine"],
    ["/secteurs/batiment", "artisan-menuiserie"],
    ["/secteurs/pme", "feuille-de-route"],
    ["/secteurs/startups", "aviszen-responsive"],
    ["/gestion-google-ads", "suivi-acquisition"],
  ]) {
    const html = await (await render(path)).text();
    const hero = html.match(/<header class="service-hero">([\s\S]*?)<\/header>/)?.[1];
    assert.ok(hero?.includes(`/images/expertises/${image}.webp`), path);
    assert.match(hero, /<h1>[^<]+<\/h1>/);
    assert.match(hero, /href="\/contact/);
  }
});

test("keeps the BTP page as a complete SEO and service page", async () => {
  const response = await render("/site-internet-batiment-savoie");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /class="site-header"/i);
  assert.match(html, /Sites internet pour artisans du bâtiment en Savoie/i);
  assert.match(html, /Des chantiers visibles seulement sur les réseaux sociaux/i);
  assert.match(html, /Vos questions avant de commencer/i);
});

test("renders the acquisition campaign with the agency header and its two-step diagnostic", async () => {
  const response = await render("/diagnostic-acquisition-locale");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /class="site-header"/i);
  assert.match(html, /rel="canonical" href="https:\/\/www\.3h36agency\.fr\/diagnostic-acquisition-locale"/);
  assert.match(html, /Recevez-vous vraiment les bonnes/i);
  assert.match(html, /Faisons le point avant de vous recommander/i);
  assert.match(html, /data-step="1"/i);
  assert.match(html, /Votre activité/i);
  assert.match(html, /Pilote d’acquisition locale/i);
  assert.match(html, /690 € HT/i);
  assert.match(html, /Diagnostic, 15 à 30 min/i);
  assert.match(html, /Pilote d’acquisition, 30 jours/i);
  assert.match(html, /Vous décidez/i);
  assert.match(html, /Pilote Google Ads en Savoie/i);
  assert.match(html, /Google mérite votre budget/i);
  assert.match(html, /Trois réalisations web et SEO à consulter/i);
  assert.match(html, /href="\/realisations\/delco-ink"/i);
  assert.match(html, /href="\/realisations\/aviszen"/i);
  assert.doesNotMatch(html, /\+300 %|506 pages remontées/i);
  assert.match(html, /Recevoir mon diagnostic offert/i);
  assert.match(html, /Que se passe-t-il après/i);
  assert.match(html, /href="\/accompagnement"/i);
});

test("keeps the launch offer focused and shows the published value of its follow-up", async () => {
  const response = await render("/offre-lancement");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.doesNotMatch(html, /class="site-header"/i);
  assert.match(html, /valeur 297 € HT/i);
  assert.match(html, /Offre de lancement · 3 projets/i);
});

test("publishes complete legal notices without placeholders", async () => {
  const response = await render("/mentions-legales");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Loris Ducroux EI/i);
  assert.match(html, /21 boulevard du Musée/i);
  assert.match(html, /920 178 316/i);
  assert.match(html, /SIRET du siège : 920 178 316 00021/i);
  assert.match(html, /Vercel Inc/i);
  assert.match(html, /Infomaniak Network SA/i);
  assert.doesNotMatch(html, /À compléter|base de travail|en cours de création|en cours d’attribution/i);
});

test("publishes B2B terms with payment and tax clauses", async () => {
  const response = await render("/conditions-generales-vente");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /clients agissant à des fins professionnelles/i);
  assert.match(html, /SIRET 920 178 316 00021/i);
  assert.match(html, /TVA non applicable/i);
  assert.match(html, /indemnité forfaitaire de 40 €/i);
  assert.match(html, /droit français/i);
});

test("publishes a named privacy controller and concrete retention periods", async () => {
  const response = await render("/politique-confidentialite");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /responsable du traitement est Loris Ducroux EI/i);
  assert.match(html, /jusqu’à 3 ans/i);
  assert.match(html, /10 ans/i);
  assert.doesNotMatch(html, /À compléter|doivent être confirmées/i);
});

test("does not load Google Analytics before consent", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);

  const html = await response.text();
  const analyticsEnabled = /class="analytics-consent"/i.test(html);

  assert.doesNotMatch(html, /googletagmanager\.com\/gtag/i);
  if (analyticsEnabled) {
    assert.match(html, /Continuer sans mesure/i);
    assert.match(html, /Accepter la mesure/i);
    assert.match(html, /Gérer mes cookies/i);
  } else {
    assert.doesNotMatch(html, /Gérer mes cookies/i);
  }
});

test("rejects an invalid contact payload on the server", async () => {
  const response = await render("/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ need: "unknown" }),
  });

  assert.equal(response.status, 400);
  assert.match(await response.text(), /champs obligatoires/i);
});

test("rejects an invalid acquisition diagnostic payload on the server", async () => {
  const response = await render("/api/acquisition-diagnostic", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ need: "unknown" }),
  });

  assert.equal(response.status, 400);
  assert.match(await response.text(), /champs obligatoires/i);
});

test("accepts an acquisition diagnostic payload caught by the honeypot", async () => {
  const response = await render("/api/acquisition-diagnostic", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "Test Contact",
      activity: "Rénovation",
      area: "Chambéry",
      challenge: "Pas assez de demandes",
      website: "https://example.com",
      email: "contact@example.com",
      phone: "0600000000",
      need: "more-qualified-quotes",
      consent: true,
      contactUrl: "anti-spam",
    }),
  });

  assert.equal(response.status, 200);
});

for (const need of ["project-contact", "web-growth-tools", "photo-video", "identity-content"]) {
  test(`accepts the whitelisted contact category ${need}`, async () => {
    const response = await render("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        need,
        name: "Test Contact",
        company: "Entreprise Test",
        email: "contact@example.com",
        phone: "",
        description: "Une demande suffisamment détaillée pour le test.",
        consent: true,
        contactUrl: "anti-spam",
      }),
    });

    assert.equal(response.status, 200);
  });
}

test("rejects an unknown contact focus on the server", async () => {
  const response = await render("/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      need: "project-contact",
      focus: "unknown",
      name: "Test Contact",
      company: "Entreprise Test",
      email: "contact@example.com",
      description: "Une demande suffisamment détaillée pour le test.",
      consent: true,
    }),
  });

  assert.equal(response.status, 400);
});
