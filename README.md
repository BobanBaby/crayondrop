# CrayonDrop — A4 Printable Coloring & Activity Storefront

A zero-dependency static HTML, CSS, and JavaScript storefront and lead-magnet funnel for selling **A4 digital printable coloring books, worksheets, and activity packs** for kids (ages 3–6) and adults.

---

## Features

- **Lead-Magnet Opt-In Funnel (`index.html`)**: 2-column editorial hero offering 10 free A4 printable coloring pages in exchange for name & email, with a 3-step *"Print & Play"* overview.
- **1-Hour One-Time Offer Upsell (`offer.html`)**: Personalized greeting via `?email=` / `?name=` URL parameters, live 60-minute countdown timer, category breakdown, and a 30% welcome discount (`₹99.00` → `₹69.00`).
- **Multi-Column Catalog (`products.html`)**: 13 curated A4 printable packs (`₹99.00` each with strikethrough original prices), category filter pills (`All`, `Coloring`, `Phonics & ABC`, `Tracing & Math`, `Mega Bundles`, `Science & Brain Gym`), and a **Complete 13-Pack Printable Library** bundle card.
- **Dynamic Product Detail Page (`product.html`)**: Renders any pack via `?id=<slug>` with price pill, checklists, pastel tag cloud, interactive **"Look Inside" zoom lightbox**, parent reviews, bonus callout, 3-question FAQ accordion, and checkout form.
- **Instant Delivery Confirmation (`success.html`)**: Order confirmation with recipient email and instant download trigger.
- **Built-in Localization**:
  - **Currency Switcher**: Indian Rupee (`₹ INR`, default) and US Dollar (`$ USD`).
  - **Language Toggle**: Full English (`EN`) and Spanish (`ES`) translation support.

---

## Project Structure

```text
printables-store/
├── index.html            # Lead-magnet opt-in landing page
├── offer.html            # 1-hour OTO upsell page (?email=...)
├── products.html         # Filterable catalog & 13-pack library bundle
├── product.html          # Dynamic single-product sales page (?id=...)
├── success.html          # Instant download & confirmation page
├── privacy-policy.html   # Privacy & data processing policy
├── css/
│   └── styles.css        # Playful Sky & Sunshine design system
├── js/
│   ├── catalog.js        # Brand config, 13 products, & bundle data
│   └── app.js            # Sticky navbar, EN/ES i18n, ₹/$ formatting, validation
├── assets/
│   ├── crayondrop-logo.svg
│   ├── hero-worksheets.svg
│   └── cover-*.svg       # Clean unbranded vector pack covers
├── CHANGELOG.md
└── README.md
```

---

## Customization

1. **Products, Prices & Brand Config**: Edit `js/catalog.js` to update `STORE_CONFIG`, product titles, descriptions, `INR` / `USD` prices, tags, reviews, and PDF filenames.
2. **Checkout & Email Delivery**: Connect the forms in `index.html`, `offer.html`, and `product.html` to your payment provider (e.g., Razorpay Payment Pages, Lemon Squeezy, or Gumroad) and email automation tool (e.g., MailerLite or Brevo).

---

## Local Preview

Because the site uses pure HTML, CSS, and JS, you can serve it with any static HTTP server:

```powershell
npx serve .
```

## Deployment (Cloudflare Workers / Pages)

1. Push this repository to GitHub.
2. In **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Import a repository**.
3. Leave **Build command** blank and set the **Assets / Output directory** to `.` (or `/`).
4. Click **Save and Deploy**.

---

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for the full version history.
