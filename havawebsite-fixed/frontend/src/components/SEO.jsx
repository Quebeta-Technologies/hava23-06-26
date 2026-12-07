import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.havarock.in";
const SITE_NAME = "HAVA by Haryrock Engineering";

// Per-page <title> and meta description. Keep descriptions ~140–160 characters.
const PAGE_META = {
  "/": {
    title: "HAVA — Pneumatic Rock Drilling Equipment Manufacturer | Haryrock Engineering",
    description:
      "HAVA by Haryrock Engineering, Pune: ISO 9001:2015 manufacturer of pneumatic rock drills, drifters, breakers, accessories & spare parts. Exporting to 20+ countries.",
  },
  "/products": {
    title: "Products — Rock Drills, Drifters, Breakers & Accessories | HAVA",
    description:
      "Explore HAVA pneumatic rock drills, drifters, pusher legs, pavement breakers, button bits, drill rods, airline accessories, lubrication oil and genuine spare parts.",
  },
  "/about": {
    title: "About Us — Rock Drilling Equipment Manufacturer Since 1970 | HAVA",
    description:
      "Learn about Haryrock Engineering Pvt. Ltd., the Pune-based maker of HAVA rock drilling equipment, with over 50 years of engineering expertise since 1970.",
  },
  "/why-hava": {
    title: "Why HAVA — Reliable Rock Drilling Equipment, Direct From the Manufacturer",
    description:
      "Why mining, quarrying and tunnelling teams choose HAVA: ISO-certified quality, manufacturer-direct pricing, long-term spare parts support and export experience.",
  },
  "/infra-quality": {
    title: "Infrastructure & Quality — ISO 9001:2015 Manufacturing | HAVA",
    description:
      "See HAVA's manufacturing infrastructure and ISO 9001:2015 quality processes that ensure dependable pneumatic rock drilling equipment for demanding site conditions.",
  },
  "/services": {
    title: "Services — Technical Support, Spare Parts & Export Assistance | HAVA",
    description:
      "HAVA services: product selection guidance, technical support, genuine spare parts, maintenance guidance, customization and export assistance for rock drilling equipment.",
  },
  "/dealers": {
    title: "Distributors & Dealers — Partner With HAVA",
    description:
      "Become a HAVA dealer or distributor. Partner with a manufacturer of pneumatic rock drilling equipment serving India and 20+ international markets.",
  },
  "/gallery": {
    title: "Gallery — HAVA Rock Drilling Equipment in Action",
    description:
      "Photos and videos of HAVA rock drills, drifters, breakers and our Pune manufacturing facility, plus equipment at work in mining, quarrying and tunnelling sites.",
  },
  "/contact": {
    title: "Contact HAVA — Enquiries, Quotes & Export Orders | Pune, India",
    description:
      "Contact Haryrock Engineering, Pune for HAVA rock drilling equipment quotes, spare parts, dealership and export enquiries. Call, email or WhatsApp our sales team.",
  },
};

// Breadcrumb labels for each page
const PAGE_NAMES = {
  "/products": "Products",
  "/about": "About Us",
  "/why-hava": "Why HAVA",
  "/infra-quality": "Infrastructure & Quality",
  "/services": "Services",
  "/dealers": "Distributors & Dealers",
  "/gallery": "Gallery",
  "/contact": "Contact",
};

// Product categories shown on /products (matches productsPageData.categories)
const PRODUCT_CATEGORIES = [
  { code: "A", name: "Rock Drills" },
  { code: "B", name: "Drifters" },
  { code: "C", name: "Pavement Breakers" },
  { code: "D", name: "Pusher Leg" },
  { code: "E", name: "Airline Accessories" },
  { code: "F", name: "Extension Equipment" },
  { code: "G", name: "Button Bits" },
  { code: "H", name: "Spare Parts" },
  { code: "I", name: "Lubrication Oil" },
];

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const PAGE_TYPES = {
  "/about": "AboutPage",
  "/contact": "ContactPage",
  "/products": "CollectionPage",
  "/gallery": "CollectionPage",
};

const buildPageSchema = (path, url, meta) => {
  const graph = [
    {
      "@type": PAGE_TYPES[path] || "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      inLanguage: "en",
    },
  ];

  if (path !== "/" && PAGE_NAMES[path]) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: PAGE_NAMES[path], item: url },
      ],
    });
    graph[0].breadcrumb = { "@id": `${url}#breadcrumb` };
  }

  if (path === "/products") {
    graph.push({
      "@type": "OfferCatalog",
      "@id": `${url}#catalog`,
      name: "HAVA Rock Drilling Equipment",
      itemListElement: PRODUCT_CATEGORIES.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "ProductGroup",
          name: `HAVA ${c.name}`,
          url: `${SITE_URL}/products?category=${c.code}`,
          brand: { "@type": "Brand", name: "HAVA" },
          manufacturer: { "@id": ORG_ID },
        },
      })),
    });
    graph[0].mainEntity = { "@id": `${url}#catalog` };
  }

  return { "@context": "https://schema.org", "@graph": graph };
};

const setJsonLd = (id, data) => {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
};

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setCanonical = (href) => {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

export const SEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const isKnownPage = Boolean(PAGE_META[path]);

    // Unknown URL → 404 page: tell search engines not to index it
    setMeta("name", "robots", isKnownPage
      ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      : "noindex, follow");
    if (!isKnownPage) {
      document.title = "Page Not Found | HAVA";
      document.getElementById("page-jsonld")?.remove();
      return;
    }

    const meta = PAGE_META[path];
    const url = `${SITE_URL}${path === "/" ? "/" : path}`;

    document.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    setCanonical(url);
    setJsonLd("page-jsonld", buildPageSchema(path, url, meta));
  }, [pathname]);

  return null;
};
