import { renderLayout } from "./layout.js";
import { shopConfig } from "../../public/scripts/config.js";

export function renderProductPage() {
  const priceText = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(shopConfig.priceUsd);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "One Wish Willow Replica Prop Set from Obsession (2026)",
    "alternateName": [
      "One Wish Willow prop replica",
      "Obsession movie prop replica"
    ],
    "image": [
      "https://www.obsessioncandy.com/assets/one-wish-willow-box-hands.jpg",
      "https://www.obsessioncandy.com/assets/product-cinematic.png",
      "https://www.obsessioncandy.com/assets/product-lifestyle.png",
      "https://www.obsessioncandy.com/assets/product-pack.png"
    ],
    "description": "A collectible replica of the black two-piece One Wish Willow prop and triangular presentation box shown in Curry Barker's 2026 horror film Obsession. This is a display prop, not edible chocolate.",
    "category": "Collectible movie prop replica",
    "sku": "OWW-REPLICA-001",
    "brand": {
      "@type": "Brand",
      "name": "One Wish Willow"
    },
    "isRelatedTo": {
      "@type": "Movie",
      "name": "Obsession",
      "director": {
        "@type": "Person",
        "name": "Curry Barker"
      }
    },
    "offers": {
      "@type": "Offer",
      "url": "https://www.obsessioncandy.com/product",
      "priceCurrency": "USD",
      "price": shopConfig.priceUsd.toFixed(2),
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "seller": {
        "@type": "Organization",
        "name": "Cograd Colorgrading LLC"
      }
    }
  };

  const body = `
    <main>
      <section class="section product-page">
        <div class="gallery reveal" aria-label="Product gallery">
          <button class="gallery-main" type="button" aria-label="Change product view">
            <img id="galleryImage" src="/assets/one-wish-willow-box-hands.jpg" alt="One Wish Willow replica prop and triangular presentation box inspired by Obsession (2026)" fetchpriority="high">
          </button>
          <div class="thumbs">
            <button class="thumb is-active" type="button" data-image="/assets/one-wish-willow-box-hands.jpg" aria-label="Replica prop and presentation box"><img src="/assets/one-wish-willow-box-hands.jpg" alt=""></button>
            <button class="thumb" type="button" data-image="/assets/product-cinematic.png" aria-label="Cinematic view of replica"><img src="/assets/product-cinematic.png" alt=""></button>
            <button class="thumb" type="button" data-image="/assets/product-lifestyle.png" aria-label="Replica in a display setting"><img src="/assets/product-lifestyle.png" alt=""></button>
            <button class="thumb" type="button" data-image="/assets/product-pack.png" aria-label="Two-piece replica prop"><img src="/assets/product-pack.png" alt=""></button>
          </div>
        </div>

        <div class="product-buy reveal">
          <p class="eyebrow">Movie-inspired collectible · Curry Barker's <em>Obsession</em> (2026)</p>
          <h1>One Wish <em>Willow</em> Replica Prop Set</h1>
          <p class="lead">A collectible replica of the black two-piece willow prop and triangular presentation box shown in Curry Barker's horror film <strong>Obsession</strong>. This is a display item, not edible chocolate, and is not represented as an officially licensed film product.</p>
          <p class="price-block">
            <span class="price-main" id="unitPrice">${priceText}</span>
            <small>USD item price · final currency and checkout total shown by Stripe</small>
          </p>
          <ul class="trust-badges" aria-label="Checkout details">
            <li>Shipping options shown at checkout</li>
            <li>Stripe secure checkout</li>
            <li>Available currencies shown by Stripe</li>
          </ul>
          <div class="hero-actions">
            <a class="button primary" data-buy-link href="#">Continue to Checkout</a>
            <a class="button secondary" href="#details">View Details</a>
          </div>
          <div class="mini-specs">
            <span>Two-piece replica prop</span>
            <span>Separates and reconnects</span>
            <span>Triangular presentation box</span>
          </div>
        </div>
      </section>

      <section class="section ritual-section" id="details">
        <div class="section-copy reveal">
          <p class="eyebrow">Product Details</p>
          <h2>A collectible inspired by the One Wish Willow in <em>Obsession</em>.</h2>
          <p>The One Wish Willow is the fictional wish-granting artifact in Curry Barker's 2026 horror film <em>Obsession</em>. This boxed replica is made for horror-film collections, shelf display, and movie-night conversation.</p>
          <ul class="feature-list">
            <li><span></span>One black two-piece One Wish Willow replica prop stick</li>
            <li><span></span>One triangular presentation box with film-inspired graphics</li>
            <li><span></span>Separates and reconnects for display</li>
            <li><span></span>Collectible display item; not edible chocolate</li>
          </ul>
        </div>
        <div class="wish-stage reveal" aria-label="Two-piece replica prop demonstration">
          <div class="wish-glow" aria-hidden="true"></div>
          <div class="wish-stick">
            <span class="stick-half left"></span>
            <span class="spark one"></span>
            <span class="spark two"></span>
            <span class="spark three"></span>
            <span class="stick-half right"></span>
          </div>
          <p>Separate, display, reconnect</p>
        </div>
      </section>

      <section class="section band" id="security">
        <div class="band-head reveal">
          <p class="eyebrow">Ordering Details</p>
          <h2>Review the full total before payment.</h2>
        </div>
        <div class="value-grid">
          <article class="value-card reveal">
            <span class="icon">01</span>
            <h3>Destination options</h3>
            <p>Enter your destination at Stripe checkout to see available shipping options and charges.</p>
          </article>
          <article class="value-card reveal">
            <span class="icon">02</span>
            <h3>Secure checkout</h3>
            <p>Payment is processed through Stripe. Available payment methods depend on your location.</p>
          </article>
          <article class="value-card reveal">
            <span class="icon">03</span>
            <h3>Clear item price</h3>
            <p>The listed item price is ${priceText}. Currency conversion, shipping, and applicable taxes are shown in checkout before payment.</p>
          </article>
        </div>
      </section>
    </main>
  `;

  return renderLayout({
    title: `One Wish Willow Replica Prop from Obsession (2026) | ${priceText}`,
    description: "Collectible One Wish Willow prop replica inspired by Curry Barker's 2026 horror film Obsession. Boxed set with a two-piece display stick and triangular presentation box; not edible chocolate.",
    keywords: "One Wish Willow replica, Obsession 2026 movie prop, Curry Barker Obsession collectible, horror film prop replica, TABI Cat Curiosities prop",
    canonical: "https://www.obsessioncandy.com/product",
    image: "https://www.obsessioncandy.com/assets/one-wish-willow-box-hands.jpg",
    imageAlt: "One Wish Willow two-piece prop replica and triangular presentation box inspired by Obsession (2026)",
    openGraphType: "product",
    structuredData,
    body
  });
}
