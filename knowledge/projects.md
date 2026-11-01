# Projects

## 1. DairyFlow

- Live URL: https://dairyflow.basnetsameer.com.np/
- GitHub: https://github.com/samir7888/DairyFlow
- Description: A production-ready web app for dairy farmers and milk sellers to record daily milk sales, track earnings in NPR and analyze milk fat quality trends. It replaces paper receipts with a green-themed dashboard featuring interactive charts, date-range filters, a searchable records ledger with CSV import/export, and deeper analytics. Every record is scoped to the signed-in user, and money is handled with Decimal types to avoid floating-point errors.
- Technologies: Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Clerk, Chart.js
- Key Features:
  - Dashboard with total volume, earnings, average price and fat content
  - Interactive Chart.js graphs with date-range presets
  - Records ledger with search, pagination, add/edit and safe delete
  - CSV import with live validation preview and CSV export
  - Analytics for highest sale, best earning day and fat-quality trend
  - Clerk authentication with strict per-user data scoping
  - Precise financial math using Decimal.js and Prisma Decimal
  - SEO and PWA ready (sitemap, manifest, JSON-LD)

## 2. BillNotify

- Live URL: https://billnotify.basnetsameer.com.np/
- GitHub: https://github.com/samir7888/BillNotify
- Description: A Nepal-focused utility bill monitoring platform. Users save their NEA consumer IDs, and BillNotify automatically checks when a bill becomes payable in eSewa or Khalti and sends an instant email alert, so bills are paid on time without checking the billing portal manually. It includes a dashboard for managing multiple consumer accounts, bill history analytics with charts, and Free and Pro plans.
- Technologies: Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Clerk, Resend, BullMQ, Redis, Recharts
- Key Features:
  - Save and manage multiple NEA consumer IDs
  - Automatic periodic bill-status checks
  - Instant email alerts via Resend when a bill becomes payable
  - Background job processing with BullMQ and Redis
  - Bill history analytics with charts and trends
  - Clerk authentication and account settings
  - Free and Pro plans
  - Privacy-first: stores only public consumer IDs

## 3. Nepali Samachar

- Live URL: https://www.nepalisamachar.xyz/
- GitHub: https://github.com/samir7888/newss
- Description: A bilingual (Nepali and English) news website covering the latest headlines from Nepal across politics, economy, sports, technology and entertainment. News is fetched automatically on a schedule, de-duplicated and sorted into categories, with Nepali/English translation, an admin panel, article likes and on-demand revalidation. Built with locale-prefixed routing and strong SEO for Nepali search.
- Technologies: Next.js, TypeScript, Tailwind CSS, Drizzle ORM, PostgreSQL, next-intl, GitHub Actions
- Key Features:
  - Bilingual Nepali and English routing with next-intl
  - Scheduled news fetching via GitHub Actions and a cron API route
  - RSS and HTML parsing with duplicate detection
  - Automatic category inference and Nepali/English translation
  - Admin panel, article likes and on-demand revalidation
  - SEO: sitemaps, news sitemap, robots and Open Graph metadata
  - Drizzle ORM on PostgreSQL

## Project Summary

The projects are production-deployed, full-stack Next.js applications built for real users in Nepal, covering dairy sales analytics, utility bill alerts and bilingual news, with authentication, databases, background jobs and SEO.
