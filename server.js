import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, normalize, resolve } from "node:path";
import { renderHomePage } from "./src/views/homePage.js";
import { renderProductPage } from "./src/views/productPage.js";
import { renderArticlePage } from "./src/views/articlePage.js";
import { renderImpressumPage } from "./src/views/impressumPage.js";
import { renderSuccessPage } from "./src/views/successPage.js";
import { renderCancelPage } from "./src/views/cancelPage.js";
import { generateSitemapXml } from "./src/views/sitemap.js";
import { renderStoriesHub } from "./src/views/storiesHub.js";
import { generateMerchantFeedXml } from "./src/views/merchantFeed.js";

const publicDir = resolve(process.cwd(), "public");
const port = Number(process.env.PORT || 3000);

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json"
};

const staticRoutes = new Map([
  ["/", renderHomePage],
  ["/product", renderProductPage],
  ["/impressum", renderImpressumPage],
  ["/stories", renderStoriesHub],
  ["/success", renderSuccessPage],
  ["/cancel", renderCancelPage]
]);

createServer((req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${port}`);
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method not allowed");
    return;
  }

  const pathname = url.pathname;

  // Normalize legacy URLs internally. Keep every indexable page at 200 status
  // and rely on canonical tags instead of emitting redirect chains.
  let normalizedPathname = pathname;
  if (normalizedPathname.endsWith(".html")) {
    normalizedPathname = normalizedPathname === "/index.html"
      ? "/"
      : normalizedPathname.slice(0, -5);
  } else if (normalizedPathname.length > 1 && normalizedPathname.endsWith("/")) {
    normalizedPathname = normalizedPathname.slice(0, -1);
  }
  if (normalizedPathname === "/imprint") {
    normalizedPathname = "/impressum";
  }

  // Dynamic XML Sitemap (Automatically includes all articles from articles.js)
  if (normalizedPathname === "/sitemap.xml") {
    const xml = generateSitemapXml("https://www.obsessioncandy.com");
    const buffer = Buffer.from(xml, "utf8");
    res.writeHead(200, {
      "Content-Type": "application/xml; charset=utf-8",
      "Content-Length": buffer.length,
      "Cache-Control": "public, max-age=3600, must-revalidate"
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(buffer);
    return;
  }

  if (normalizedPathname === "/merchant-feed.xml") {
    const xml = generateMerchantFeedXml("https://www.obsessioncandy.com");
    const buffer = Buffer.from(xml, "utf8");
    res.writeHead(200, {
      "Content-Type": "application/xml; charset=utf-8",
      "Content-Length": buffer.length,
      "Cache-Control": "public, max-age=3600, must-revalidate"
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(buffer);
    return;
  }

  // Pure JavaScript Server-Rendered Views (0 .html files)
  const staticRenderer = staticRoutes.get(normalizedPathname);
  if (staticRenderer) {
    const html = staticRenderer();
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate"
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(html);
    return;
  }

  // Dynamic article routes: /stories/:slug
  if (normalizedPathname.startsWith("/stories/")) {
    const slug = normalizedPathname.slice("/stories/".length);
    const html = renderArticlePage(slug);
    if (html) {
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=0, must-revalidate"
      });
      if (req.method === "HEAD") {
        res.end();
        return;
      }
      res.end(html);
      return;
    }
  }

  // Static Assets (CSS, JS, Images, Robots, Sitemap) from public/
  const rawPath = normalize(resolve(publicDir, `.${normalizedPathname}`));
  if (rawPath.startsWith(publicDir) && existsSync(rawPath) && statSync(rawPath).isFile()) {
    const ext = extname(rawPath);
    res.writeHead(200, {
      "Content-Type": mimeTypes[ext] || "application/octet-stream",
      "Cache-Control": "public, max-age=86400"
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    createReadStream(rawPath).pipe(res);
    return;
  }

  // 404 Not Found
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
}).listen(port, () => {
  console.log(`One Wish Willow shop running at http://localhost:${port}`);
});
