# Pelangi Orchid website (English + Indonesian shop)

Static site: HTML, CSS, JS. No build step, no server, no dependencies.
All files live in the repo root (no folders needed).

## Deploy on GitHub Pages
1. Upload every file in this list to a repo root.
2. Settings, Pages, Source: "Deploy from a branch", `main`, `/ (root)`.
3. Replace `YOUR-DOMAIN` (see "Before going live") and you are done.

## Files
```
.nojekyll          serve files as-is on GitHub Pages
index.html         home, English (default for international visitors)
shop.html          shop, English
checkout.html      checkout + invoice, English (noindex)
id.html            home, Indonesian
id-shop.html       shop, Indonesian
id-checkout.html   checkout + invoice, Indonesian (noindex)
404.html           not found page
styles.css         all styles (tokens at top)
app.js             cart, shop, checkout, invoice, WhatsApp messages
config.js          WhatsApp number, bank/e-wallet details, payment link
products.js        product list (empty now)
logo.svg  favicon.svg  orchid.svg  og-image.svg
robots.txt  sitemap.xml
DESIGN.md  README.md
```

## Before going live
1. **Domain.** Replace `https://reni-permata-pelangi-orchid.vercel.app/` with your real URL in `index.html`, `shop.html`, `checkout.html`, `id.html`, `id-shop.html`, `id-checkout.html`, `robots.txt`, `sitemap.xml`. (Search-and-replace in any editor.) GitHub Pages URL looks like `https://username.github.io/repo/`.
2. **Payment details.** Open `config.js` and fill `payments` (bank, e-wallet). Until then the invoice tells customers payment details come on WhatsApp.
3. **Products.** Open `products.js`, copy the template, add products. Put product photos in the repo root and set `image: 'file.jpg'`.
4. Optional: put a Stripe/PayPal/Xendit link in `paymentLink` so international customers can pay by card.

## How checkout works
Cart is saved in the customer's browser. At checkout they enter details and get an invoice (number, items, total, how to pay). Then:
1. "Send invoice to WhatsApp" opens WhatsApp with the invoice text ready.
2. Customer pays using the details on the invoice.
3. "Send payment receipt" opens WhatsApp with a message ready. **The customer must attach the receipt photo themselves.** WhatsApp links cannot attach files automatically.

Limits of a static site (no server):
- Orders are only known to you when the customer sends the WhatsApp message.
- Payments are not verified automatically. You check the receipt yourself.
- Shipping cost is not calculated. It is confirmed on WhatsApp.
- Prices are in IDR. For card payments in other currencies, use a payment link.
To get automatic order records and payment confirmation later, you need a backend or a hosted shop (Shopify, WooCommerce) or a payment gateway.

## International notes
- Orchids are protected under CITES. Exporting living orchids usually needs permits and a phytosanitary certificate. The site says shipping and permits are confirmed on WhatsApp first. Check the rules for your products and destinations.
- Languages: English default, Indonesian alternate, linked with hreflang. The switcher in the top bar changes language.
- Add another language by copying a page pair and adding strings in `app.js`.

## SEO included
Unique titles and descriptions, canonical URLs, hreflang (en, id, x-default), Open Graph and Twitter tags, JSON-LD (Store, WebSite, Product on the shop page), robots.txt, sitemap.xml, checkout pages set to noindex.
After launch: submit `sitemap.xml` in Google Search Console, claim your Google Business Profile, and replace `og-image.svg` with a PNG/JPG (social sites prefer 1200x630 PNG/JPG).
