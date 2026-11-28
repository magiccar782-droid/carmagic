# CarMagic — Automotive Spare Parts Catalog & VIN Inquiry Platform

CarMagic is a trilingual (**Armenian default**, **Russian**, **English**) automotive spare parts catalog and VIN inquiry web application tailored for drivers in Armenia. Customers browse original OEM and aftermarket spare parts by vehicle make, model, year, engine, category, SKU, or OEM number, submit 17-character VIN inquiries, and contact the store directly via phone call, WhatsApp, or Instagram.

> **Core Catalog Policy:** No prices, shopping cart, or online checkout are exposed publicly. Pricing and real-time confirmation are handled directly between the customer and store staff.

---

## Architecture & Tech Stack Note

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React, Motion, SheetJS (`xlsx`)
- **Backend & Hosting:** Express (`server.ts` locally / `api/index.ts` Vercel Serverless function) + `vercel.json` SPA/API rewrites
- **Database, Auth & File Storage:** Firebase Authentication (Google Sign-In), Cloud Firestore, and Firebase Storage
- **Deployment Note:** This project uses React + TypeScript + Vite configured with `vercel.json` and `api/index.ts` for zero-config Vercel deployment rather than Next.js App Router, so all routes, SEO metadata (`SeoHead`), and Vercel serverless API routes work out of the box without changing the project runtime.

---

## 1. Prerequisites & Installing Dependencies

Ensure **Node.js 20+** and **npm** are installed, then install packages:

```bash
npm install
```

---

## 2. Configuring Firebase Project

1. Open the [Firebase Console](https://console.firebase.google.com/) and create (or select) a Firebase project.
2. Click **Add app → Web (`</>`)**, register the app, and copy the Firebase SDK configuration values (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
3. Keep credentials out of Git: put them in `.env` locally (never commit `.env`) and in Vercel Project Settings → Environment Variables for production.
   - Note: Before committing to a public repository, avoid committing `firebase-applet-config.json` with production project settings if you manage multiple environments—use `.env` / Vercel `VITE_FIREBASE_*` environment variables instead.

---

## 3. Setting Up Firebase Authentication Admin Access

1. In Firebase Console, go to **Build → Authentication → Sign-in method**.
2. Enable the **Google** provider and set a support email.
3. Under **Authentication → Settings → Authorized domains**, add:
   - `localhost`
   - Your Vercel production domain (e.g. `your-app.vercel.app` and any custom domain)
4. Only the authorized administrator account **`magiccar782@gmail.com`** (with verified Google email) is permitted by both the frontend guard (`src/auth/AdminAuthContext.tsx`) and backend security rules (`firestore.rules` and `storage.rules`) to access `/admin` and modify products, settings, or inquiries.
5. Sign in at `/admin/login` using the `magiccar782@gmail.com` Google account.

---

## 4. Configuring Cloud Firestore

1. In Firebase Console, open **Build → Firestore Database** and create a database (select a region close to Armenia, such as `europe-west3` or `europe-central2`).
2. CarMagic uses five top-level collections:
   - `products` — Spare part catalog items (`name`, `shortDescription`, `fullDescription`, `sku`, `oemNumber`, `crossNumbers`, `category`, `grade`, `manufacturer`, `originCountry`, `warranty`, `availability`, `images`, `fitment`, `specs`, `isFeatured`, `isRecent`, `popularity`, `createdAt`, `updatedAt`)
   - `categories` — Product category metadata & localized descriptions
   - `carBrands` — Supported vehicle brands & popular models
   - `vinInquiries` — Customer VIN search and spare part inquiries (`vin`, `phone`, `message`, `status`, `adminNotes`, `createdAt`, `updatedAt`)
   - `siteSettings` — Document `store` holding editable phone, WhatsApp, Instagram, Viber, Telegram, Facebook, address, working hours, and map location
3. After logging into `/admin` → **Products**, click **Seed Starter Catalog to Firestore** to populate demo starter products (covering Mercedes-Benz, BMW, Toyota, Volkswagen, Audi, Lexus, Hyundai, Kia, Nissan, Honda, Mazda, and Opel), categories, and brands. Demo items are clearly marked as **Demo** so you can edit or replace them with real inventory.

---

## 5. Configuring Firebase Storage

1. In Firebase Console, open **Build → Storage** and click **Get Started**.
2. Uploaded product gallery images from `/admin` are stored at `products/{productId}/{fileName}` in Firebase Storage (never on the local filesystem).
3. Only authenticated admin uploads (`<= 5 MB`, `jpeg`/`jpg`/`png`/`webp`) are accepted.

---

## 6. Configuring & Deploying Security Rules

Security rules live in the repository root:
- **Firestore rules:** `firestore.rules` (validated by `firestore.rules.test.ts` and `@firebase/eslint-plugin-security-rules`)
- **Storage rules:** `storage.rules`

Key protections enforced server-side:
- Public visitors can read `products`, `categories`, `carBrands`, and `siteSettings/store`, and can only **create** new `vinInquiries` with `status == 'new'`, empty `adminNotes`, validated VIN/phone fields, and server timestamps.
- Public visitors cannot read, list, update, or delete `vinInquiries` (protects customer phone numbers and VINs).
- Only verified `magiccar782@gmail.com` can create/update/delete `products`, `categories`, `carBrands`, update/delete `vinInquiries`, update `siteSettings/store`, or upload/delete images in Firebase Storage.

To deploy rules using Firebase CLI:

```bash
npm install -g firebase-tools
firebase login
firebase use <YOUR_FIREBASE_PROJECT_ID>
firebase deploy --only firestore:rules,storage
```

To lint Firestore rules locally:

```bash
npx eslint firestore.rules
```

---

## 7. Configuring Environment Variables

Copy `.env.example` to `.env` for local runs:

```bash
cp .env.example .env
```

Fill in the variables:

| Variable | Description |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Firebase Web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain (`<project>.firebaseapp.com`) |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket (`<project>.firebasestorage.app`) |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase Cloud Messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase Web App ID |
| `VITE_FIREBASE_FIRESTORE_DATABASE_ID` | Optional named Firestore database ID (leave blank for `(default)`) |
| `APP_URL` | Deployed site origin URL (e.g. `https://carmagic.vercel.app`) |

All `VITE_FIREBASE_*` keys are safe public Web SDK identifiers; private service credentials must never be added to `VITE_*` variables or committed to Git.

---

## 8. Running Locally & Production Build

Start the Express + Vite development server on port `3000`:

```bash
npm run dev
```

Type-check and build for production:

```bash
npm run lint
npm run build
```

Preview the compiled production server locally:

```bash
NODE_ENV=production npm start
```

---

## 9. Uploading the Project to GitHub

1. Verify `.env` is ignored (`git status` must **not** list `.env`).
2. Initialize Git and push to a GitHub repository:

```bash
git init
git add .
git commit -m "Initial CarMagic catalog release"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## 10. Deploying to Vercel

1. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
2. Import your GitHub repository.
3. Vercel automatically detects `vercel.json`:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Rewrites: `/api/*` → `/api/index.ts`, all frontend routes → `/index.html`
4. Add all `VITE_FIREBASE_*` environment variables (and `APP_URL`) under **Project Settings → Environment Variables**.
5. Click **Deploy**.
6. Copy the assigned `*.vercel.app` (or custom) domain and add it to **Firebase Console → Authentication → Settings → Authorized domains** so Google Admin login works in production.
