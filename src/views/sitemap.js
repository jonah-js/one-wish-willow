import { articles } from "../data/articles.js";

function escapeXml(unsafe) {
  if (!unsafe) return "";
  return String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function generateSitemapXml(baseUrl = "https://www.obsessioncandy.com") {
  const staticPages = [
    {
      loc: `${baseUrl}/`,
      changefreq: "weekly",
      priority: "1.0",
      images: [
        {
          loc: `${baseUrl}/assets/one-wish-willow-box-hands.jpg`,
          title: "One Wish Willow Prop Replica Presentation Box Inspired by Obsession (2026)",
          caption: "Collectible replica prop set inspired by the One Wish Willow artifact in Curry Barker's horror film Obsession"
        },
        {
          loc: `${baseUrl}/assets/inde-navarrette-obsession-chocolate.jpg`,
          title: "One Wish Willow collectible prop replica inspired by Obsession",
          caption: "Movie-inspired prop replica and presentation box; not edible chocolate"
        }
      ]
    },
    {
      loc: `${baseUrl}/product`,
      changefreq: "weekly",
      priority: "0.95",
      images: [
        {
          loc: `${baseUrl}/assets/product-cinematic.png`,
          title: "One Wish Willow Collectible Replica Prop Set with Triangular Presentation Box"
        },
        {
          loc: `${baseUrl}/assets/inde-navarrette-obsession-chocolate.jpg`,
          title: "Film scene featuring the One Wish Willow prop in Obsession"
        }
      ]
    },
    {
      loc: `${baseUrl}/impressum`,
      changefreq: "yearly",
      priority: "0.3",
      images: []
    },
    {
      loc: `${baseUrl}/stories`,
      changefreq: "monthly",
      priority: "0.8",
      images: []
    }
  ];

  // Automatically include all articles defined in articles.js
  const articlePages = articles.map(article => ({
    loc: `${baseUrl}/stories/${article.slug}`,
    lastmod: article.dateModified ? article.dateModified.split("T")[0] : undefined,
    changefreq: "monthly",
    priority: "0.85",
    images: article.image ? [
      {
        loc: article.image.startsWith("http") ? article.image : `${baseUrl}${article.image}`,
        title: article.title,
        caption: article.excerpt || article.title
      }
    ] : []
  }));

  const allPages = [...staticPages, ...articlePages];

  const urlElements = allPages.map(page => {
    const lastmodXml = page.lastmod ? `\n    <lastmod>${escapeXml(page.lastmod)}</lastmod>` : "";
    let imagesXml = "";
    if (page.images && page.images.length > 0) {
      imagesXml = "\n" + page.images.map(img => {
        let captionXml = img.caption ? `\n      <image:caption>${escapeXml(img.caption)}</image:caption>` : "";
        return `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>${captionXml}
    </image:image>`;
      }).join("\n");
    }

    return `  <url>
    <loc>${escapeXml(page.loc)}</loc>${lastmodXml}
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>${imagesXml}
  </url>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlElements}
</urlset>
`;
}
