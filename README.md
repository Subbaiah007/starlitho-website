# Star Litho Digital Printing — Website & Deployment Guide

Production-ready static Next.js website for **Star Litho Digital Printing** (Chennai & Sivakasi).  
Enquiries from `/quote/`, `/bulk-orders/`, and `/contact/` automatically capture UTM/referrer attribution and append straight into **Google Sheets** via Google Apps Script.

---

## 1. Local Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server -> http://localhost:3000
npm run build    # Build static export into ./out
npm run preview  # Preview the static ./out site -> http://localhost:3000
npm run lint     # Run ESLint check
```

---

## 2. Where to Change Website Data

| What you want to change | File to edit | Notes |
|---|---|---|
| **Phone, WhatsApp, Email, Plants, Hours, Google Sheet URL** | `src/config/business.js` | Single source of truth used across header, footer, contact page, about page, and forms. |
| **Navigation & SEO Defaults** | `src/config/site.js` | Top menu links, footer links, default page title/description. |
| **Products, Prices, MOQs & Specs** | `src/data/products.js` | All 34 products & services. `/products/[slug]/` pages auto-generate on `npm run build`. |
| **Categories & Requirement Cards** | `src/data/categories.js` | Product category filters and "Browse by Business Requirement" cards. |
| **Our Works Gallery & Client Logos** | `src/data/projects.js`, `src/data/clients.js` | Showcase works and client logos displayed on homepage, `/our-works/`, and `/about/`. |
| **Industries & FAQs** | `src/data/industries.js`, `src/data/faqs.js` | Industry cards and homepage FAQ accordion (also outputs `FAQPage` Google JSON-LD). |
| **Brand Logo, QR & Images** | `public/images/brand/`, `public/images/brochure/`, `public/images/products/` | Official Star Litho crest/lockup (`starlitho-crest.png`, `starlitho-lockup.png`) & Google QR (`google-business-qr.png`). |

---

## 3. Free Hosting & Domain Setup (Cloudflare Pages + Hostinger / GoDaddy)

Because this site builds to pure static HTML/CSS/JS (`out/`), you can host it **100% free** on **Cloudflare Pages** (commercial use allowed, unlimited bandwidth, automatic free SSL):

### Step 1 — Deploy for Free on a Basic Subdomain (`*.pages.dev`)
1. Push this repository to a **private GitHub repository** (`starlitho-website`).
2. Log in to **Cloudflare** (free account) → **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the `starlitho-website` repository and enter:
   - **Framework preset:** `Next.js (Static HTML Export)`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Under **Settings → Environment variables**, set:
   - `NEXT_PUBLIC_PRODUCTION_DOMAIN` = `https://<your-project>.pages.dev` (update later when you attach your custom domain)
   - `NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL` = your Google Apps Script `/exec` URL (see Section 4)
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` = optional free Google Analytics 4 ID (`G-...`)
   - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` = optional Google Search Console meta tag token
5. Click **Save and Deploy**. Your site goes live immediately on a free `https://<project>.pages.dev` URL.

*(Free alternatives if you prefer: **Vercel** Hobby or **Netlify** Starter also deploy `out/` for free, though Cloudflare Pages offers unlimited static bandwidth and free commercial usage.)*

### Step 2 — Connect Your Custom Domain from Hostinger or GoDaddy (Later)
When you purchase a domain (e.g., `starlitho.in` or `starlithoprinting.com`) on **Hostinger** or **GoDaddy**:
1. In Cloudflare Pages → your project → **Custom domains → Set up a custom domain**, enter `www.starlitho.in` (and `starlitho.in`).
2. **Option A (Recommended — Full Cloudflare DNS & SSL):**
   - Add your domain to Cloudflare DNS (Free plan). Cloudflare gives you 2 nameservers (e.g., `xxx.ns.cloudflare.com`).
   - In **Hostinger** (hPanel → Domains → DNS / Nameservers) or **GoDaddy** (My Products → Domain → DNS → Nameservers), replace the default nameservers with Cloudflare's 2 nameservers.
   - Cloudflare automatically issues free SSL and points both apex (`starlitho.in`) and `www` to your Pages site.
3. **Option B (Keep DNS in Hostinger / GoDaddy):**
   - In Hostinger/GoDaddy DNS Zone Editor, add a `CNAME` record for `www` pointing to `<your-project>.pages.dev`, and set a domain forward/redirect from root `@` to `https://www.starlitho.in`.
4. Update `NEXT_PUBLIC_PRODUCTION_DOMAIN=https://www.starlitho.in` in Cloudflare Pages environment variables and trigger one redeploy so `sitemap.xml`, `robots.txt`, and canonical tags use your live domain.

---

## 4. Connect Google Sheets + UTM Lead Tracking (Free)

Every form submission automatically includes `attributionSummary` (`utm_source`, `utm_medium`, `utm_campaign`, landing page, and referrer) so you can measure which ads or searches bring leads.

1. Sign in to Google Sheets with `starlithochennai@gmail.com` and create **Star Litho Enquiries**.
2. In **Row 1**, add headers (`A1` to `O1`):
   `Reference ID` | `Date` | `Customer Name` | `Company` | `Mobile` | `Email` | `City` | `Preferred Contact` | `Enquiry Type` | `Source` | `Attribution` | `Products Summary` | `Artwork / Target Date` | `Notes` | `Status`
3. Open **Extensions → Apps Script** (use an Incognito window signed into **only** `starlithochennai@gmail.com` if you have multiple Google accounts in Chrome) and paste:

```javascript
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: "Star Litho Enquiry Webhook Active" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.referenceId || "",
    data.createdAt || new Date().toISOString(),
    data.customerName || "",
    data.companyName || "",
    data.mobile || "",
    data.email || "",
    data.city || "",
    data.preferredContact || "",
    data.enquiryType || "",
    data.source || "",
    data.attributionSummary || "Direct",
    data.productsSummary || "",
    (data.artworkStatus || "") + (data.targetDate ? " | Target: " + data.targetDate : ""),
    data.additionalNotes || "",
    "New"
  ]);

  MailApp.sendEmail({
    to: "starlithochennai@gmail.com",
    subject: "New Website Enquiry: " + (data.referenceId || "") + " - " + (data.customerName || ""),
    body:
      "Reference: " + (data.referenceId || "") + "\n" +
      "Customer: " + (data.customerName || "") + " (" + (data.companyName || "Individual") + ")\n" +
      "Mobile: " + (data.mobile || "") + "\n" +
      "City: " + (data.city || "") + "\n" +
      "Type: " + (data.enquiryType || "") + "\n" +
      "Attribution: " + (data.attributionSummary || "Direct") + "\n\n" +
      "Items:\n" + (data.productsSummary || "") + "\n\n" +
      "Notes:\n" + (data.additionalNotes || "")
  });

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) and paste the `/exec` URL into `NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL` (or `src/config/business.js`).

---

## 5. Measuring SEO & Lead Growth (Free)

- **Google Search Console:** Verify your live domain via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and submit `sitemap.xml` (48 indexed pages including all 34 product URLs).
- **Google Analytics 4:** Add your free `G-XXXXXXXXXX` ID to `NEXT_PUBLIC_GA_MEASUREMENT_ID` to automatically track `generate_lead` (form submissions), `add_to_quote_list`, and `whatsapp_click` conversions.
- **Google Business Profile:** Link your live URL on your Google Business Profile (`3538+X9 Chennai, Tamil Nadu`) so local `"LED sign board Chennai"` searches convert directly into quote enquiries.
