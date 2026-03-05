# Deployment Guide (Monorepo & Supabase)
## Institute Management System (IMS) — Aviation Ground School

**Version:** 2.0  
**Date:** March 2026

---

## 1. Overview

The IMS is structured as a **Turborepo Monorepo** encompassing a Next.js Web App, a Bare React Native App, and a NestJS Backend. The infrastructure relies heavily on **Supabase** (Auth + Postgres) and **AWS** (S3 + CloudFront).

### 1.1 Deployment Targets

*   **Web App (Next.js):** Deployed to **Vercel**
*   **API (NestJS):** Deployed to **Render** or AWS ECS
*   **Mobile App:** Deployed via **Expo Application Services (EAS)** / Fastlane
*   **Database:** Hosted on **Supabase Cloud**
*   **CMS:** Hosted on **Sanity Cloud**
*   **Media Storage:** Hosted on **AWS S3**

---

## 2. Infrastructure Setup Stages

### Phase 1: Database & Auth (Supabase)

1. Create an organization and project on [Supabase Dashboard](https://database.new)
2. Obtain Project URL and anon/service role keys.
3. In `Authentication > Providers`, enable Email login.
4. Disable "Enable Signup" to strictly enforce admin-created accounts (via API).
5. Database migrations will be handled automatically via Prisma (inside the NestJS API application).

### Phase 2: AWS Video Storage (S3 & CloudFront)

1. Access AWS Console and create an S3 Bucket: `ims-dr-videos`.
2. Disable Public Access entirely to protect DRM content.
3. Configure a **CloudFront Distribution**:
   - Origin: `ims-dr-videos.s3.amazonaws.com`
   - OAC (Origin Access Control): Restrict S3 bucket to this CloudFront origin only.
   - Behavior: Enforce HTTPS.
4. Create an IAM user with programmatic access to generate CloudFront Presigned URLs and upload to S3.

### Phase 3: Headless Content (Sanity)

1. Execute `npx sanity init` to prepare CMS project locally.
2. Deploy the CMS studio to Sanity Cloud (`npx sanity deploy`).
3. Ensure CORS origin allows your production and `localhost` domains.
4. Extract `<SANITY_PROJECT_ID>` and `<SANITY_DATASET>` variables.

### Phase 4: Backend API (Render: NestJS)

1. Provide the following environment variables to Render:
    * `DATABASE_URL` (Supabase connection pooler URL)
    * `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`
    * `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY`
    * `CLOUDFRONT_KEY_PAIR_ID` / `CLOUDFRONT_PRIVATE_KEY`
    * `RAZORPAY_KEY` / `RAZORPAY_SECRET`
2. Configure the build spec on Render for the Monorepo:
    * **Root Directory:** `./`
    * **Build Command:** `pnpm install && pnpm run build --filter=api`
    * **Start Command:** `pnpm run start:prod --filter=api`

### Phase 5: Web Frontend (Vercel: Next.js)

1. Import your GitHub repository to Vercel.
2. Vercel automatically detects Next.js inside Turborepo.
3. Set **Root Directory** to `apps/web`.
4. Inject Environment Variables:
    * `NEXT_PUBLIC_API_URL` (URL of Render deployment)
    * `NEXT_PUBLIC_SANITY_PROJECT_ID`
5. Click **Deploy**.

### Phase 6: Mobile Application (EAS Build / iOS & Android)

Since you are running Bare React Native with DRM requirements, you need native compilation.

1. Ensure you have Apple Developer and Google Play Console accounts setup.
2. `pnpm install -g eas-cli`
3. Execute `eas login` then `eas build:configure` inside `apps/mobile`
4. Set credentials in `eas.json` pointing to your Next.js API instance
5. **Build Android:** `eas build --platform android --profile production`
6. **Build iOS:** `eas build --platform ios --profile production`
7. Send produced AAB and IPA binaries to app stores via `eas submit`.

---

## 3. Summary of Env Variables

Always keep `.env` configuration securely stored in a vaults service or the respective CI/CD pipeline contexts. Example required values for the monorepo root:

```env
# Shared
NODE_ENV=production

# NestJS Backend
DATABASE_URL=postgresql://postgres:...
SUPABASE_URL=https://...
SUPABASE_SERVICE_KEY=jwt...

# Integrations
RAZORPAY_KEY_ID=...
AWS_S3_BUCKET=ims-dr-videos
CLOUDFRONT_DOMAIN=https://d1x...cloudfront.net

# Next.js 
NEXT_PUBLIC_API_URL=https://ims-api.onrender.com
NEXT_PUBLIC_CMS_PROJECT_ID=xkcd123
```
