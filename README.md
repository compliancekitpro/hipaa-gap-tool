# HIPAA Risk Assessment & Gap Tool

Free compliance checker included with the HIPAA Compliance Kit.

**Tool features:**
- 30 questions across 5 categories: Administrative, Physical, Technical, Patient Rights, Incident Response
- Live compliance score with OCR-aligned risk levels
- Priority Action Plan mapping each gap to the specific template (01-14) that fixes it
- Special callout for the Security Risk Assessment — the #1 OCR enforcement finding

---

## Deploy to Vercel (5 minutes, free)

### Option A: GitHub + Vercel (recommended)

1. Create a free account at **github.com**
2. Create a new repo called `hipaa-gap-tool`
3. Upload all files from this folder — including the `src` folder with all 3 files inside
4. Go to **vercel.com** → sign up free with GitHub
5. Click **Add New Project** → import `hipaa-gap-tool`
6. Click **Deploy** — Vite/React auto-detected
7. Live at: `https://hipaa-gap-tool.vercel.app`

### Option B: Vercel CLI

```bash
npm install -g vercel
vercel
```

---

## After Deploying

1. Copy your live Vercel URL
2. Open `src/App.jsx`
3. Replace `YOUR_SHOP_NAME` in both Etsy URLs with your actual shop name
4. Commit — Vercel auto-redeploys in ~30 seconds

## Update Your Etsy ZIP

Add the live URL to README.txt inside HIPAA_Compliance_Kit_2026.zip:

```
FREE RISK ASSESSMENT TOOL:
https://hipaa-gap-tool.vercel.app
```

---

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
