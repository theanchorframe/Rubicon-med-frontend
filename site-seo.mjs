export const SITE_URL = "https://rubiconmed.us";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/about#rob-miraglia`;
export const SITE_NAME = "Rubicon Medical Marketing & Strategy Consultants";

export const routeMeta = {
  "/": {
    title: "Rubicon Medical | MedTech Marketing & Strategy Consulting",
    description: "Evidence-led MedTech consulting: clinical and market research, KOL and VoC programs, due diligence, launch strategy, and product Roadmapping.",
  },
  "/about": {
    title: "Rob Miraglia | MedTech Strategy Consultant | Rubicon Medical",
    description: "Meet Rob Miraglia: 25+ years in MedTech, pharma, and diagnostics, including leadership and management at Abbott, Medtronic, 3M, and Integer.",
  },
  "/services": {
    title: "MedTech Consulting Services | Rubicon Medical",
    description: "Explore MedTech due diligence, clinical and market research, KOL and VoC programs, launch strategy, portfolio Roadmapping, pricing, and forecasting.",
  },
  "/blog": {
    title: "MedTech Strategy Blog | Rubicon Medical",
    description: "Perspectives on MedTech market validation, KOL and VoC research, product Roadmapping, launch strategy, and commercial growth from Rob Miraglia.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Rubicon Medical",
    description: "Read how Rubicon Medical collects, uses, and protects visitor information, including consultation requests and case study submissions.",
  },
  "/terms-of-service": {
    title: "Terms of Service | Rubicon Medical",
    description: "Read the terms governing use of the Rubicon Medical website and information about its MedTech consulting services.",
  },
  "/thank-you-consultation": {
    title: "Consultation Request Received | Rubicon Medical",
    description: "Your consultation request has been received. Rubicon Medical will contact you within two business days to discuss your project.",
    noindex: true,
  },
};

const services = [
  "Product Evaluation & Concept Vetting",
  "Clinical & Market Research",
  "KOL & other VoC Programs",
  "Commercial Strategy & Launch",
  "Upstream Portfolio Strategy & Roadmapping",
  "Pricing, Forecasting & Financial Modeling",
];

export function pageUrl(route) {
  return `${SITE_URL}${route === "/" ? "/" : route}`;
}

export function siteGraph() {
  return [
    {
      "@type": "ProfessionalService",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      alternateName: "Rubicon Medical",
      url: `${SITE_URL}/`,
      description: routeMeta["/"].description,
      founder: { "@id": PERSON_ID },
      knowsAbout: ["Medical device commercialization", "MedTech market research", "Technical, clinical, and R&D due diligence", "Key opinion leader (KOL) engagement", "Voice of Customer (VoC) research", "Product Roadmapping", "Go-to-market strategy", "Pricing and financial modeling"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "MedTech consulting services",
        itemListElement: services.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name, url: `${SITE_URL}/services`, provider: { "@id": ORGANIZATION_ID } },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Rob Miraglia",
      url: `${SITE_URL}/about`,
      jobTitle: "MedTech Marketing and Strategy Consultant",
      description: "More than 25 years in MedTech, pharma, and diagnostics, including leadership and management roles at Abbott, Medtronic, 3M, and Integer.",
      worksFor: { "@id": ORGANIZATION_ID },
      sameAs: ["https://www.linkedin.com/in/robmiraglia/"],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Carlson School of Management, University of Minnesota" },
        { "@type": "CollegeOrUniversity", name: "Brooklyn College, City University of New York" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Rubicon Medical",
      url: `${SITE_URL}/`,
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en-US",
    },
  ];
}

export function schemaFor(route, meta) {
  const canonical = pageUrl(route);
  const page = {
    "@type": route === "/about" ? "AboutPage" : route === "/blog" ? "CollectionPage" : "WebPage",
    "@id": `${canonical}#webpage`,
    name: meta.title,
    description: meta.description,
    url: canonical,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": route === "/about" ? PERSON_ID : ORGANIZATION_ID },
    inLanguage: "en-US",
  };
  const graph = [...siteGraph(), page];
  if (route !== "/") {
    const label = route.startsWith("/blog/") ? meta.title.replace(/ \| Rubicon Medical$/, "") : ({ "/about": "About", "/services": "Services", "/blog": "Blog", "/privacy-policy": "Privacy Policy", "/terms-of-service": "Terms of Service" }[route] || meta.title);
    const crumbs = [{ name: "Home", item: `${SITE_URL}/` }];
    if (route.startsWith("/blog/")) crumbs.push({ name: "Blog", item: `${SITE_URL}/blog` });
    crumbs.push({ name: label, item: canonical });
    const breadcrumbId = `${canonical}#breadcrumbs`;
    page.breadcrumb = { "@id": breadcrumbId };
    graph.push({ "@type": "BreadcrumbList", "@id": breadcrumbId, itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })) });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function escapeHtml(value = "") {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function injectSeo(html, route, meta) {
  const canonical = pageUrl(route);
  // Retain the user-provided share image, but never invent a missing asset.
  const image = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i)?.[1];
  const imageTags = image ? `\n    <meta property="og:image" content="${image}" />\n    <meta name="twitter:image" content="${image}" />` : "";
  const seo = `
    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.description)}" />
    ${meta.noindex ? '<meta name="robots" content="noindex, follow" />' : ""}
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <meta property="og:site_name" content="Rubicon Medical" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:type" content="${meta.type === "article" ? "article" : "website"}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />${imageTags}
    <script id="site-schema" type="application/ld+json">${JSON.stringify(schemaFor(route, meta)).replace(/</g, "\\u003c")}</script>`;
  const headEnd = html.indexOf("</head>");
  const head = html.slice(0, headEnd)
    .replace(/\s*<title>[\s\S]*?<\/title>/gi, "")
    .replace(/\s*<meta\s+name="description"[^>]*>/gi, "")
    .replace(/\s*<meta\s+name="robots"[^>]*>/gi, "")
    .replace(/\s*<link\s+rel="canonical"[^>]*>/gi, "")
    .replace(/\s*<meta\s+property="og:[^>]*>/gi, "")
    .replace(/\s*<meta\s+name="twitter:[^>]*>/gi, "")
    .replace(/\s*<script\s+id="site-schema"[^>]*>[\s\S]*?<\/script>/gi, "");
  return `${head}${seo}\n  ${html.slice(headEnd)}`;
}