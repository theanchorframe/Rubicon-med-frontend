import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import { SITE_URL, routeMeta, injectSeo, escapeHtml, pageUrl } from "./site-seo.mjs";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const toAbsolute = (p) => path.resolve(__dirname, p);

const template = fs.readFileSync(toAbsolute("dist/index.html"), "utf-8");
const { render } = await import("./dist/server/entry-server.js");

// 1. Drop your GHL RSS URL right here:
const GHL_RSS_URL =
  "https://rss-link.com/feed/0SrLbfkrz5jjCYFZSekh?blogId=xGZaTlixtX1nL58fVk37&limit=25&loadContent=true";

const staticRoutes = ["/", "/blog", "/about", "/services", "/privacy-policy", "/terms-of-service"];

function stripHtml(html = "") {
  return html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
}

function readTag(item, tag) {
  const match = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match?.[1]?.replace(/^<!\[CDATA\[|\]\]>$/g, "").trim() || "";
}

function extractSlugFromLink(link) {
  try {
    const urlObj = new URL(link);
    const parts = urlObj.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] || "";
  } catch {
    return link.split("/").filter(Boolean).pop() || "";
  }
}

function parseRssXml(xml) {
  return [...xml.matchAll(/<item[\s\S]*?<\/item>/gi)].map(([item]) => {
    const title = stripHtml(readTag(item, "title"));
    const link = readTag(item, "link");
    const contentEncoded = readTag(item, "content:encoded");
    const description = readTag(item, "description");
    const content = (contentEncoded || description).replace(/<img\b(?![^>]*\bloading=)([^>]*)>/gi, '<img loading="lazy" decoding="async"$1>');
    const plainExcerpt = stripHtml(description || content).slice(0, 200);
    return {
      title,
      slug: extractSlugFromLink(link),
      excerpt: plainExcerpt + (plainExcerpt.length >= 200 ? "…" : ""),
      content,
      pubDate: readTag(item, "pubDate"),
      author: "Rob Miraglia",
      link,
      image: item.match(/<enclosure[^>]+type=["']image[^"']*["'][^>]+url=["']([^"']+)["']/i)?.[1] || item.match(/<media:content[^>]+url=["']([^"']+)["']/i)?.[1] || content.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] || "",
      category: stripHtml(readTag(item, "category")),
    };
  });
}

function getMeta(route, posts) {
  const post = posts.find((entry) => route === `/blog/${entry.slug}`);
  if (post) {
    const postDescription = post.excerpt || stripHtml(post.content).slice(0, 155);
    return {
      title: `${post.title} | Rubicon Medical`,
      description: postDescription.length >= 50 ? postDescription : `Read ${post.title} from Rubicon Medical for MedTech strategy, market validation, and commercial growth insights.`,
      type: "article",
      image: post.image,
      publishedTime: post.pubDate,
    };
  }
  return routeMeta[route] || routeMeta["/"];
}

(async () => {
  let dynamicRoutes = [];
  let posts = [];

  try {
    const response = await fetch(GHL_RSS_URL, { signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw new Error(`RSS request failed: ${response.status}`);
    const xmlText = await response.text();
    posts = parseRssXml(xmlText).filter((post) => post.slug && !/[\/\\?#]/.test(post.slug) && post.slug !== "." && post.slug !== "..");
    dynamicRoutes = posts.filter((post) => post.slug).map((post) => `/blog/${post.slug}`);

    console.log("Dynamic routes found:", dynamicRoutes);
  } catch (error) {
    console.error("Failed to fetch GHL RSS feed:", error);
  }

  const allRoutes = [...new Set([...staticRoutes, ...dynamicRoutes])];
  const renderRoutes = [...allRoutes, "/thank-you-consultation"];

  for (const url of renderRoutes) {
    try {
      const appHtml = render(url, posts);
      const serializedPosts = JSON.stringify(posts).replace(/</g, "\\u003c");
      const html = injectSeo(
        template
          .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
          .replace("</body>", `<script>window.__BLOG_POSTS__=${serializedPosts}</script>\n  </body>`),
        url,
        getMeta(url, posts)
      );

      const filePath = url === "/" ? "dist/index.html" : `dist${url}/index.html`;
      const dir = path.dirname(toAbsolute(filePath));

      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      fs.writeFileSync(toAbsolute(filePath), html);
      console.log("pre-rendered:", filePath);
    } catch (e) {
      console.error(`Failed to prerender ${url}:`, e);
    }
  }

  const sitemapRoutes = allRoutes.map(pageUrl);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes
    .map((loc) => `  <url><loc>${escapeHtml(loc)}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
  fs.writeFileSync(toAbsolute("dist/sitemap.xml"), sitemap);
  fs.copyFileSync(toAbsolute("public/robots.txt"), toAbsolute("dist/robots.txt"));
})();
