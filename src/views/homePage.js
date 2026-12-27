import { renderLayout } from "./layout.js";
import { shopConfig } from "../../public/scripts/config.js";

export function renderHomePage() {
  const priceText = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(shopConfig.priceUsd);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": "https://www.obsessioncandy.com/#product",
        "name": "One Wish Willow Replica Prop Set from Obsession (2026)",
        "alternateName": [
          "One Wish Willow prop replica",
          "Obsession movie prop replica"
        ],
        "description": "A collectible replica of the black two-piece One Wish Willow prop and triangular presentation box shown in Curry Barker's 2026 horror film Obsession. This is a display prop, not edible chocolate.",
        "category": "Collectible movie prop replica",
        "sku": "OWW-REPLICA-001",
        "image": [
          "https://www.obsessioncandy.com/assets/one-wish-willow-box-hands.jpg",
          "https://www.obsessioncandy.com/assets/product-cinematic.png",
          "https://www.obsessioncandy.com/assets/product-lifestyle.png",
          "https://www.obsessioncandy.com/assets/product-pack.png"
        ],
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
          },
          "actor": [
            {
              "@type": "Person",
              "name": "Inde Navarrette"
            },
            {
              "@type": "Person",
              "name": "Michael Johnston"
            }
          ],
          "description": "The fictional wish-granting willow prop appears in Curry Barker's 2026 horror film Obsession."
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
      },
      {
        "@type": "WebSite",
        "@id": "https://www.obsessioncandy.com/#website",
        "url": "https://www.obsessioncandy.com/",
        "name": "One Wish Willow movie-inspired replica prop shop",
        "description": "A collectible replica of the One Wish Willow prop shown in Curry Barker's 2026 horror film Obsession."
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.obsessioncandy.com/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.obsessioncandy.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "One Wish Willow Replica Prop",
            "item": "https://www.obsessioncandy.com/product"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.obsessioncandy.com/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is this edible chocolate from the film Obsession?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. This listing is for a collectible replica of the black two-piece One Wish Willow prop and presentation box shown in Curry Barker's 2026 horror film Obsession. It is a display prop, not edible chocolate."
            }
          },
          {
            "@type": "Question",
            "name": "What is TABI Cat Curiosities in the movie Obsession?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "TABI Cat Curiosities is the fictional novelty-company branding associated with the One Wish Willow prop in Curry Barker's 2026 film Obsession."
            }
          },
          {
            "@type": "Question",
            "name": "Does the wish stick really separate and reconnect?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. It is crafted as a precision two-piece replica prop that separates cleanly and presses back together snugly for repeat ritual use and shelf display."
            }
          }
        ]
      }
    ]
  };

  const body = `
    <main id="top">
      <!-- Product showcase: collectible replica prop inspired by Obsession -->
      <section class="shop-hero reveal" data-reveal="hero" aria-label="One Wish Willow Prop Shop">
        <div class="shop-hero-grid">
          <!-- Left Column: Product Showcase with user's uploaded hands-holding-box image at the very top -->
          <div class="shop-hero-media">
            <div class="shop-badge-pill">
              <span class="pulse-dot"></span>
              <span>Collectible replica prop · Inspired by <strong>Obsession</strong></span>
            </div>
            <div class="shop-main-frame">
              <img id="heroProductImage"
                   src="/assets/one-wish-willow-box-hands.jpg" 
                   alt="One Wish Willow replica prop packaging and two-piece stick inspired by Obsession"
                   fetchpriority="high"
                   loading="eager"
                   width="1280"
                   height="600">
              <span class="shop-media-tag">Collector Replica Prop</span>
            </div>
            <div class="shop-thumbs-row" aria-label="Product image previews">
              <button class="thumb is-active" type="button" data-hero-image="/assets/one-wish-willow-box-hands.jpg" aria-label="Prop packaging in hands">
                <img src="/assets/one-wish-willow-box-hands.jpg" alt="Vintage packaging in hands">
              </button>
              <button class="thumb" type="button" data-hero-image="/assets/product-cinematic.png" aria-label="Cinematic stick and box view">
                <img src="/assets/product-cinematic.png" alt="Prop stick and box">
              </button>
              <button class="thumb" type="button" data-hero-image="/assets/inde-navarrette-obsession-chocolate.jpg" aria-label="Film scene from Obsession">
                <img src="/assets/inde-navarrette-obsession-chocolate.jpg" alt="Inde Navarrette in Obsession">
              </button>
              <button class="thumb" type="button" data-hero-image="/assets/product-lifestyle.png" aria-label="Atmospheric lifestyle display">
                <img src="/assets/product-lifestyle.png" alt="Lifestyle scene">
              </button>
            </div>
          </div>

          <!-- Right Column: High-Converting E-Commerce Buy Card -->
          <div class="shop-hero-buy">
            <div class="shop-meta-strip">
              <span class="stock-indicator in-stock">
                <span class="stock-dot"></span> Available to order online
              </span>
            </div>

            <p class="shop-eyebrow">Replica prop inspired by Curry Barker's 2026 film <em>Obsession</em></p>
            <h1 class="shop-product-title">One Wish <em>Willow™</em></h1>
            <p class="shop-product-subtitle">A collectible replica of the black two-piece willow prop and triangular presentation box shown in Curry Barker's horror film <strong>Obsession</strong>. Not edible chocolate.</p>
            
            <p class="shop-prop-slogan">“A sweet treat for your wish — You only get one wish!”</p>

            <div class="shop-pricing-box">
              <div class="price-row">
                <span class="price-current" data-price-main>${priceText}</span>
              </div>
              <p class="price-caption">${priceText} · product price; final checkout total may vary by destination</p>
            </div>

            <div class="shop-inclusions">
              <span class="inclusions-heading">What's in the box:</span>
              <ul class="inclusions-list">
                <li><span class="check-icon">✓</span> Triangular presentation box with film-inspired graphics</li>
                <li><span class="check-icon">✓</span> Two-piece black replica prop stick that separates and reconnects</li>
                <li><span class="check-icon">✓</span> Collectible display set inspired by Obsession (2026)</li>
              </ul>
            </div>

            <div class="shop-actions">
              <a class="button primary shop-buy-btn" data-buy-link href="https://buy.stripe.com/dRmbJ0aea2bYbXleyz9IQ05">
                <svg class="cart-btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                <span>View Checkout Total</span>
              </a>
              <a class="button secondary" href="/product">Product Specs &amp; Details</a>
            </div>

            <div class="shop-trust-badges">
              <div class="trust-item">
                <span class="trust-icon">🔒</span>
                <span>Stripe Secure Checkout</span>
              </div>
              <div class="trust-item">
                <span class="trust-icon">✈</span>
                <span>Shipping options at checkout</span>
              </div>
              <div class="trust-item">
                <span class="trust-icon">↺</span>
                <span>Final amount before payment</span>
              </div>
            </div>

            <div class="shop-payment-icons" aria-label="Accepted payment methods">
              <span class="pay-chip">Visa</span>
              <span class="pay-chip">Mastercard</span>
              <span class="pay-chip">Amex</span>
              <span class="pay-chip">Apple Pay</span>
              <span class="pay-chip">Google Pay</span>
            </div>
          </div>
        </div>
      </section>

      <!-- FILM TIE-IN SPOTLIGHT: Inde Navarrette holding the One Wish Willow in Obsession -->
      <section class="film-spotlight reveal" aria-label="As Featured in the Film Obsession">
        <div class="spotlight-frame">
          <div class="spotlight-image-wrap">
            <img src="/assets/inde-navarrette-obsession-chocolate.jpg"
                 alt="Film still from Curry Barker's Obsession (2026) showing the fictional One Wish Willow prop"
                 loading="lazy"
                 width="1280"
                 height="720">
            <div class="spotlight-overlay" aria-hidden="true"></div>
            <div class="spotlight-badge">
              <span class="spotlight-badge-dot">✦</span>
              <span>As featured in Curry Barker's <strong>Obsession</strong> · Starring Inde Navarrette</span>
            </div>
            <div class="spotlight-caption">
              <p class="spotlight-tagline">“A sweet treat for your wish — You only get one wish!”</p>
              <a class="spotlight-link" href="/product">Explore the Prop Specs &rarr;</a>
            </div>
          </div>
        </div>
      </section>

      <div class="marquee" aria-hidden="true">
        <div class="marquee-track">
          <span>Curry Barker's Obsession</span><span class="marquee-dot">✦</span>
          <span>Starring Inde Navarrette</span><span class="marquee-dot">✦</span>
          <span>TABI Cat Curiosities</span><span class="marquee-dot">✦</span>
          <span>Make a Wish Chocolate</span><span class="marquee-dot">✦</span>
          <span>A sweet treat for your wish</span><span class="marquee-dot">✦</span>
          <span>You only get one wish</span><span class="marquee-dot">✦</span>
          <span>Curry Barker's Obsession</span><span class="marquee-dot">✦</span>
          <span>Starring Inde Navarrette</span><span class="marquee-dot">✦</span>
          <span>One Wish Willow</span><span class="marquee-dot">✦</span>
          <span>You only get one wish</span><span class="marquee-dot">✦</span>
        </div>
      </div>

      <section class="notice reveal">
        <strong>Collector &amp; Film Lore Note:</strong>
        <span>This product is a collectible prop replica inspired by the One Wish Willow artifact in Curry Barker's 2026 film <em>Obsession</em>. It is a display item, not edible chocolate, and is not represented here as an officially licensed film product.</span>
      </section>

      <section class="section steps-section" id="how-it-works">
        <div class="band-head reveal">
          <p class="eyebrow">The Wishing Ritual</p>
          <h2>Three gestures. One irrevocable wish.</h2>
          <p class="section-lead">The One Wish Willow turns a simple object into a tense, theatrical ceremony — echoing the fateful scene between Bear and Nikki in the film Obsession.</p>
        </div>
        <ol class="steps-grid">
          <li class="step-card reveal">
            <span class="step-number" aria-hidden="true">01</span>
            <div class="step-icon" aria-hidden="true">
              <span class="step-stick left"></span>
              <span class="step-stick right"></span>
            </div>
            <h3>Hold &amp; Pull</h3>
            <p>Two people grip each end of the black willow stick and gently pull it apart into two pieces.</p>
          </li>
          <li class="step-card reveal">
            <span class="step-number" aria-hidden="true">02</span>
            <div class="step-icon wish" aria-hidden="true">
              <span class="step-spark"></span>
            </div>
            <h3>Make the Wish</h3>
            <p>In that quiet pause, whisper your deepest secret desire. The silence holds the whole magic: you only get one wish!</p>
          </li>
          <li class="step-card reveal">
            <span class="step-number" aria-hidden="true">03</span>
            <div class="step-icon join" aria-hidden="true">
              <span class="step-stick whole"></span>
            </div>
            <h3>Reconnect &amp; Keep</h3>
            <p>Press the halves back together and place the stick into its vintage triangular box — a permanent reminder of what was wished.</p>
          </li>
        </ol>
      </section>

      <section class="section ritual-section" id="ritual">
        <div class="section-copy reveal">
          <p class="eyebrow">The Ceremony</p>
          <h2>Break it apart. Make the wish. Bring it back together.</h2>
          <p>The allure of the One Wish Willow from <em>Obsession</em> is the intimacy of the ceremony. Two hands, a quiet snap, a whispered heart's desire, and rejoining the pieces for display or safekeeping.</p>
          <a class="button primary" href="/product">Product Details &amp; Order</a>
        </div>
        <div class="wish-stage reveal" aria-label="Animated wish stick demonstration">
          <div class="wish-glow" aria-hidden="true"></div>
          <div class="wish-stick">
            <span class="stick-half left"></span>
            <span class="spark one"></span>
            <span class="spark two"></span>
            <span class="spark three"></span>
            <span class="stick-half right"></span>
          </div>
          <p>Make one wish</p>
        </div>
      </section>

      <section class="section showcase-section">
        <div class="showcase-grid">
          <figure class="showcase-card showcase-large reveal">
            <img src="/assets/product-lifestyle.png" alt="One Wish Willow chocolate prop beside vintage packaging with dried flowers and candlelight">
            <figcaption>Cinematic Atmosphere</figcaption>
          </figure>
          <figure class="showcase-card reveal">
            <img src="/assets/product-pack.png" alt="One Wish Willow packaging with two separated stick halves">
            <figcaption>Two-Piece Design</figcaption>
          </figure>
          <figure class="showcase-card reveal">
            <img src="/assets/product-cinematic.png" alt="One Wish Willow on a dark wooden table with crystal orb">
            <figcaption>Display-Worthy</figcaption>
          </figure>
          <blockquote class="showcase-quote reveal">
            <p>“You only get <em>one</em> wish — so make it count.”</p>
            <cite>— The fateful rule from Curry Barker's Obsession</cite>
          </blockquote>
        </div>
      </section>

      <section class="section band">
        <div class="band-head reveal">
          <p class="eyebrow">From Cult Film to Physical Prop</p>
          <h2>An iconic movie artifact delivered straight to your door.</h2>
        </div>
        <div class="value-grid">
          <article class="value-card reveal">
            <span class="icon">01</span>
            <h3>Display-Ready</h3>
            <p>The triangular vintage box turns the piece into a cinematic shelf object, not just something that arrives in a parcel.</p>
          </article>
          <article class="value-card reveal">
            <span class="icon">02</span>
            <h3>Giftable Ritual</h3>
            <p>Give the recipient an unforgettable experience: hold it, split it, make the wish, and keep the memory.</p>
          </article>
          <article class="value-card reveal">
            <span class="icon">03</span>
            <h3>Secure Checkout</h3>
            <p>Continue to Stripe to review available destination, currency, shipping options, and final total before payment.</p>
          </article>
        </div>
      </section>

      <section class="section split" id="gallery">
        <div class="gallery reveal" aria-label="Product preview">
          <a class="gallery-main gallery-link" href="/product" aria-label="View One Wish Willow product page">
            <img id="galleryImage" src="/assets/inde-navarrette-obsession-chocolate.jpg" alt="Inde Navarrette holding the One Wish Willow in Obsession">
            <span class="media-link-label">View product</span>
          </a>
          <div class="thumbs">
            <button class="thumb is-active" type="button" data-image="/assets/inde-navarrette-obsession-chocolate.jpg" aria-label="Show movie scene with Inde Navarrette"><img src="/assets/inde-navarrette-obsession-chocolate.jpg" alt=""></button>
            <button class="thumb" type="button" data-image="/assets/product-lifestyle.png" aria-label="Show lifestyle scene"><img src="/assets/product-lifestyle.png" alt=""></button>
            <button class="thumb" type="button" data-image="/assets/product-cinematic.png" aria-label="Show cinematic image"><img src="/assets/product-cinematic.png" alt=""></button>
            <button class="thumb" type="button" data-image="/assets/product-pack.png" aria-label="Show packaging image"><img src="/assets/product-pack.png" alt=""></button>
          </div>
        </div>
        <div class="section-copy reveal">
          <p class="eyebrow">Inside the Replica Set</p>
          <h2>The black willow stick and vintage triangular display box.</h2>
          <ul class="feature-list">
            <li><span></span>Inspired by the fictional willow prop in Curry Barker's <em>Obsession</em> (2026)</li>
            <li><span></span>Two-piece construction designed to separate and reconnect seamlessly</li>
            <li><span></span>Vintage-inspired triangular presentation box with fictional TABI Cat Curiosities graphics</li>
            <li><span></span>Ideal for film nights, horror collections, photo moments, and memorable gifting</li>
          </ul>
          <a class="button primary" href="/product">View Product &amp; Order</a>
        </div>
      </section>

      <section class="section cta-section">
        <div class="cta-panel reveal">
          <p class="eyebrow">Ready for Your Wish?</p>
          <h2>Give someone a wish they can hold.</h2>
          <p class="section-lead">Collectible replica prop set · Shipping options and final total shown at Stripe checkout</p>
          <div class="cta-price" data-price-main>${priceText}</div>
          <div class="hero-actions">
            <a class="button primary" href="/product">Order the Set</a>
            <a class="button secondary" href="#faq">Frequently Asked Questions</a>
          </div>
        </div>
      </section>

      <section class="section faq" id="faq">
        <div class="band-head reveal">
          <p class="eyebrow">FAQ</p>
          <h2>Questions before you wish.</h2>
        </div>
        <div class="faq-list">
          <details class="reveal" open>
            <summary>Is this edible chocolate from the film „Obsession“?</summary>
            <p>No. This listing is for a collectible replica of the black two-piece One Wish Willow prop and triangular presentation box shown in Curry Barker's 2026 horror film <em>Obsession</em>. It is a display prop, not edible chocolate.</p>
          </details>
          <details class="reveal">
            <summary>What is TABI Cat Curiosities in the movie?</summary>
            <p>TABI Cat Curiosities is the fictional novelty-company branding associated with the One Wish Willow prop in Curry Barker's 2026 film <em>Obsession</em>.</p>
          </details>
          <details class="reveal">
            <summary>What does the One Wish Willow represent in the story?</summary>
            <p>The willow explores the dark consequences of taking away someone's free will. When Bear makes his wish for Nikki to love him, the artifact grants his request with chilling, inescapable literalism.</p>
          </details>
          <details class="reveal">
            <summary>Does the prop stick really separate and reconnect?</summary>
            <p>Yes. It is crafted as a precision two-piece replica prop that separates cleanly and presses back together snugly for repeat ritual use and shelf display.</p>
          </details>
          <details class="reveal">
            <summary>How does the order process work?</summary>
            <p>Click „Order“ to continue straight to Stripe's secure checkout. You can review your items, enter your shipping destination, and pay safely using Card, Apple Pay, Google Pay, or local methods.</p>
          </details>
          <details class="reveal">
            <summary>Can I order from outside the United States or Europe?</summary>
            <p>Available destinations and shipping options are shown by Stripe after you enter your delivery details. The final total is shown before payment.</p>
          </details>
          <details class="reveal">
            <summary>What currency will I be charged in?</summary>
            <p>The listed item price is ${priceText}. Stripe may offer local currency options and shows the final total before payment; any conversion fees are shown in checkout.</p>
          </details>
        </div>
      </section>
    </main>

    <aside class="sticky-cta" id="stickyCta" aria-label="Quick product access">
      <div class="sticky-cta-copy">
        <strong>One Wish Willow</strong>
        <span id="stickyPrice" data-price-main>${priceText}</span>
      </div>
      <a class="button primary" href="/product">View Product</a>
    </aside>
  `;

  return renderLayout({
    title: `One Wish Willow Replica Prop from Obsession (2026) | ${priceText}`,
    description: "Collectible One Wish Willow prop replica inspired by Curry Barker's 2026 horror film Obsession. Boxed set with a two-piece display stick and triangular presentation box; not edible chocolate.",
    keywords: "One Wish Willow replica, Obsession 2026 movie prop, Curry Barker Obsession collectible, horror film prop replica, TABI Cat Curiosities prop",
    canonical: "https://www.obsessioncandy.com/",
    image: "https://www.obsessioncandy.com/assets/one-wish-willow-box-hands.jpg",
    imageAlt: "One Wish Willow prop replica and triangular presentation box inspired by Curry Barker's Obsession (2026)",
    structuredData,
    body
  });
}
