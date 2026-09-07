# Greenfield Sourcing: Truehost Domain & Deployment Guide

This guide walks you through connecting your domain **`greenfieldsourcing.co.ke`** (registered on Truehost) and hosting the website for maximum performance and #1 SEO ranking in Kenya.

---

## Architecture Overview

- **Source Code Repository:** `https://github.com/ryanboss903/greenfield-sourcing`
- **Application Directory:** `artifacts/greenfield-sourcing`
- **Build Output Directory:** `artifacts/greenfield-sourcing/dist`
- **Canonical Domain:** `https://greenfieldsourcing.co.ke/`
- **Automated SEO & Sitemap Engine:** `scripts/seo-engine.mjs`
- **Primary Business Contact:** `+254 724 724781` (Phone & WhatsApp)
- **Base Office:** Sabaki, Kenya (Athi River / Nairobi Metropolitan)

---

## Option 1: Cloudflare Pages or Vercel (Recommended — Free & Fastest in Kenya)

Both Cloudflare Pages and Vercel have edge servers in Nairobi (reducing latency to under 15ms for Safaricom and Airtel users in Kenya) and provide free automated SSL certificates and continuous deployment from GitHub.

### Step 1: Connect your GitHub Repository
1. Log into [Vercel.com](https://vercel.com) or [Cloudflare Pages](https://pages.cloudflare.com) using your GitHub account (`ryanboss903`).
2. Click **Add New Project** and select **`ryanboss903/greenfield-sourcing`**.
3. Configure the project settings:
   - **Root Directory:** Click "Edit" and choose `artifacts/greenfield-sourcing`.
   - **Framework Preset:** Vite
   - **Build Command:** `pnpm run build` (or `npm run build`)
   - **Output Directory:** `dist`
4. Click **Deploy**. In under 60 seconds, your site will be live on a staging URL.

### Step 2: Add your Truehost Domain
1. In your project settings on Vercel/Cloudflare, go to **Domains**.
2. Add:
   - `greenfieldsourcing.co.ke`
   - `www.greenfieldsourcing.co.ke`
3. The platform will give you the exact DNS records to add at Truehost.

### Step 3: Configure DNS in Truehost
1. Log in to your **Truehost Client Area** ([truehost.co.ke](https://truehost.co.ke)) or your **Truehost cPanel**.
2. Navigate to **Domain Management** -> **DNS Management** (or in cPanel: **Zone Editor**).
3. Select your domain `greenfieldsourcing.co.ke`.
4. Add the following records:

| Record Type | Name / Host | Target / Destination | TTL |
| :--- | :--- | :--- | :--- |
| **A** | `@` (or `greenfieldsourcing.co.ke.`) | `76.76.21.21` *(if using Vercel)* | 14400 (or Default) |
| **CNAME** | `www` | `cname.vercel-dns.com.` *(or your Pages subdomain)* | 14400 (or Default) |

> [!IMPORTANT]
> **Keep your email records:** Do NOT delete or modify MX, SPF, DKIM, or DMARC records if you have business email hosting with Truehost. Only update the `A` and `www` CNAME records for the web traffic.

---

## Option 2: Direct Truehost cPanel Hosting

If you already have an active Linux Shared Hosting plan on Truehost with cPanel:

1. Run the production build locally:
   ```bash
   pnpm --filter @workspace/greenfield-sourcing run build
   ```
2. Open the `artifacts/greenfield-sourcing/dist` folder.
3. Compress all files and folders inside `dist/` into a single `dist.zip` file (make sure `index.html`, `.htaccess`, `sitemap.xml`, and the `assets/` and `images/` folders are at the root of the zip).
4. Log into your **Truehost cPanel**.
5. Open **File Manager** and enter the **`public_html`** directory.
6. Delete any placeholder `index.html` or default Truehost parking page.
7. Click **Upload** and upload your `dist.zip`.
8. Right-click `dist.zip` in File Manager and select **Extract**.
9. The included `.htaccess` file will automatically:
   - Force all visitors to HTTPS (`https://greenfieldsourcing.co.ke`).
   - Route all clean URLs (`/interior-design`, `/interior-cleaning`, etc.).
   - Enable gzip compression and browser caching for images and styles.

---

## 3. Submitting to Google Search Console (Mandatory for Kenya #1 Ranking)

To ensure Google indexes your site rapidly and gives you ranking priority:

1. Visit [Google Search Console](https://search.google.com/search-console).
2. Choose **Domain Property** and enter `greenfieldsourcing.co.ke`.
3. Google will provide a **TXT record** (e.g. `google-site-verification=...`).
4. In your Truehost **Zone Editor / DNS Management**:
   - Add a new record: Type `TXT`, Host `@`, Value: `[your Google verification string]`.
5. Return to Google Search Console and click **Verify**.
6. Once verified, go to **Sitemaps** in the left menu.
7. Enter `sitemap.xml` and click **Submit** (`https://greenfieldsourcing.co.ke/sitemap.xml`).
8. Under **URL Inspection**, enter `https://greenfieldsourcing.co.ke/interior-design` and click **Request Indexing**.

---

## 4. Google Business Profile (GBP) Kenya Optimization

Google Local Search heavily uses Google Business Profiles to show the "Map Pack" for local interior design searches.

1. Go to [google.com/business](https://google.com/business) and sign in.
2. Business Name: **Greenfield Interior And Cleaning Services**
3. Primary Category: **Interior Designer**
4. Secondary Categories: **Interior Decorator**, **Carpet Cleaning Service**, **Upholstery Cleaning Service**, **Cleaning Service**
5. Location / Service Area: Sabaki, Machakos County, Kenya (Add coverage for Nairobi, Athi River, Syokimau, Kitengela, Kiambu, and Nationwide Kenya).
6. Phone: `+254 724 724781`
7. Website: `https://greenfieldsourcing.co.ke/`
8. Upload all 10 real project photos from `artifacts/greenfield-sourcing/public/images/real/` (TV feature walls, upholstery shampooing, finished installations).
9. Add the direct WhatsApp link for booking consultations.
