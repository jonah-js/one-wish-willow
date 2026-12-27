import { shopConfig } from "../../public/scripts/config.js";

const siteUrl = "https://www.obsessioncandy.com";
const product = {
  id: "OWW-REPLICA-001",
  title: "One Wish Willow Replica Prop Set from Obsession (2026)",
  description: "A collectible replica of the black two-piece One Wish Willow prop and triangular presentation box shown in Curry Barker's 2026 horror film Obsession. This is a display prop, not edible chocolate.",
  brand: "One Wish Willow",
  productType: "Collectibles > Movie memorabilia > Prop replicas",
  images: [
    "/assets/one-wish-willow-box-hands.jpg",
    "/assets/product-cinematic.png",
    "/assets/product-lifestyle.png",
    "/assets/product-pack.png"
  ]
};

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function generateMerchantFeedXml(baseUrl = siteUrl) {
  const price = `${shopConfig.priceUsd.toFixed(2)} USD`;
  const additionalImages = product.images.slice(1)
    .map(image => `      <g:additional_image_link>${escapeXml(`${baseUrl}${image}`)}</g:additional_image_link>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Obsession Candy Product Feed</title>
    <link>${escapeXml(baseUrl)}/</link>
    <description>Product data for the One Wish Willow collectible replica prop.</description>
    <item>
      <g:id>${escapeXml(product.id)}</g:id>
      <g:title>${escapeXml(product.title)}</g:title>
      <g:description>${escapeXml(product.description)}</g:description>
      <g:link>${escapeXml(`${baseUrl}/product`)}</g:link>
      <g:image_link>${escapeXml(`${baseUrl}${product.images[0]}`)}</g:image_link>
${additionalImages}
      <g:availability>in_stock</g:availability>
      <g:price>${escapeXml(price)}</g:price>
      <g:condition>new</g:condition>
      <g:brand>${escapeXml(product.brand)}</g:brand>
      <g:product_type>${escapeXml(product.productType)}</g:product_type>
    </item>
  </channel>
</rss>
`;
}
