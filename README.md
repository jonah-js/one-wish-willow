# One Wish Willow Shop

Single-product shop for a cinematic replica prop: a black wish stick that separates, reconnects, and ships in a vintage-style display box.

Orders are handled entirely through a [Stripe Payment Link](https://buy.stripe.com/dRmbJ0aea2bYbXleyz9IQ05). Stripe collects customer details, processes payment, and stores orders in your Stripe dashboard.

## Start

```powershell
node server.js
```

If port 3000 is already in use:

```powershell
$env:PORT="3001"; node server.js
```

## Pages

- Landing page: `http://localhost:3000/`
- Product page: `http://localhost:3000/product.html`
- Success page: `http://localhost:3000/success.html`
- Cancel page: `http://localhost:3000/cancel.html`

## Stripe Setup

1. Use your existing payment link in `public/scripts/config.js` (`stripePaymentUrl`).
2. In the Stripe dashboard, set the payment link success URL to `https://your-domain.com/success.html`.
3. Set the cancel URL to `https://your-domain.com/cancel.html`.
4. View orders, customer details, and shipping addresses in the Stripe dashboard.

No server-side API, Supabase, webhooks, or admin panel are required for this setup.

## Deploy

The site uses a Node.js server for rendered pages, articles, the dynamic sitemap, and the Merchant Center feed. Deploy the full project and run `node server.js`; deploying only `public/` will omit those routes.

If you change the Stripe payment link later, update `public/scripts/config.js`.

## Google Merchant Center

The server exposes a Google Merchant Center RSS product feed at `https://www.obsessioncandy.com/merchant-feed.xml`. Add this URL as a scheduled-fetch product data source in Merchant Center. The feed provides the product ID, title, description, landing page, images, availability, USD price, condition, brand, and product type.

Before enabling free listings, configure the real target countries, shipping services and prices, taxes, and return policy in Merchant Center. The feed intentionally does not invent GTIN or manufacturer part numbers; provide those only if assigned to the physical product. `OWW-REPLICA-001` is the merchant's internal product ID, not a GTIN. Google may require identifier details based on the product category and target country.

The product page includes `Product` and `Offer` structured data for Google's merchant listings. Validate the live product URL with Google's Rich Results Test after each deployment. Eligibility does not guarantee display, and Merchant Center account verification and policy review are separate from the website feed.
