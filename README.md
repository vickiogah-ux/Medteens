# Medteens — DermaCare Antimicrobial Cocoa-Shea Balm Storefront

> **DermaCare – Nature-inspired care, researched with purpose, created for everyone.**

A subtle, editorial e-commerce storefront for **Medteens**, featuring its flagship student-initiated skincare product: **DermaCare Antimicrobial Cocoa-Shea Balm** — crafted from locally sourced cocoa butter, shea butter, coconut oil, and honey extract.

## Features

- **E-Commerce Storefront**: Filterable product catalog (100g Signature Jar, 50g Pocket Tin, 250g Family Tub, Harmattan Care Duo, and 15g Starter Discovery Mini) with product quick-view modals.
- **Shopping Bag & Checkout**: Persistent cart drawer, live free-delivery progress bar, referral & student discount codes (`DERMA15`, `STUDENT10`, `HARMATTAN`), NGN (`₦`) / USD (`$`) currency toggle, campus pickup & doorstep delivery checkout, and shareable order receipts.
- **Brand Story & Science**: Dedicated sections covering the four locally sourced ingredients, Harmattan & everyday skin concerns, and the transparent student-led scientific evaluation journey.
- **Community Hub**: Interactive tabs for Free Sample requests, Student Ambassador applications, and Customer Enquiries, plus one-click referral code copy & apply.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel or Render

This repository includes ready-to-use deployment configurations:

- **Vercel** (`vercel.json`): Import the GitHub repository in Vercel — framework (`Vite`), build command (`npm run build`), and output directory (`dist`) are configured automatically.
- **Render** (`render.yaml`): Create a new **Static Site** (or Blueprint) in Render pointing to this GitHub repository, with build command `npm install && npm run build` and publish directory `dist`.
