# Ortho Spine Care – Social Media QR Website

Profile hub for **Dr. Puspak Samal** (Orthopaedic & Spine Surgeon). Patients scan one QR code, see the profile, and tap a social platform.

Stack: React + Vite + Tailwind CSS v4 + Framer Motion + Lucide + React Router + `qrcode`. No backend.

## 1. Install & run locally
```bash
npm install
npm run dev        # http://localhost:5173  (QR page: /qr)
npm run build      # production build into dist/
```
On localhost the `/qr` page shows a warning and disables Download/Print, so a development QR can never be printed.

## 2. GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```
(Create the empty repository on github.com first.)

## 3. Deploy on Vercel
1. vercel.com → **Add New → Project** → import the GitHub repo.
2. Framework preset: **Vite** (auto-detected). Build `npm run build`, output `dist`.
3. **Environment Variables**: add
   `VITE_PUBLIC_SITE_URL = https://YOUR-PRODUCTION-DOMAIN.vercel.app`
   This must be your real production domain (or custom domain). The QR is generated from it.
4. Click **Deploy**. `vercel.json` makes `/qr` and `/` work after refresh.
5. If you only learn the domain after the first deploy: add/edit the variable in
   Project → Settings → Environment Variables, then **Redeploy** (Vite reads it at build time).

## 4. Generate, download and test the QR
1. Open `https://YOUR-DOMAIN.vercel.app/qr`.
2. Confirm the URL under the QR is your production homepage (ending in `/`).
3. Click **Download QR Code as PNG** (2048 px, black on white, error correction H) or **Print QR Code**.
4. Scan the PNG with a phone camera (Android and iPhone). It must open the profile page, not `/qr`.
5. Tap every social button on the phone.

## Update guides
**Replace the photo:** save your photo as `public/images/doctor-profile.jpg` (square, ~800×800 px, under 300 KB), replacing the placeholder. Commit and push. Vercel redeploys automatically.

**Update social links / WhatsApp:** edit only `src/config/socialLinks.js`. Set `WHATSAPP_NUMBER` to digits with country code, no `+` or spaces (e.g. `919876543210`). Until then the WhatsApp button points at a placeholder number.

**Change doctor/clinic text:** edit `src/config/doctor.js`.

**Regenerate the QR:** the QR only changes if the domain changes. After changing the domain, update `VITE_PUBLIC_SITE_URL` in Vercel, redeploy, then download a fresh PNG from `/qr`. Editing links or the photo does NOT change the QR, so printed codes stay valid.

## Structure
```
src/config/      socialLinks.js, doctor.js   <- all editable content
src/components/  DoctorProfile, SocialLinks, SocialButton, BrandIcons, ClinicInfo, Footer
src/pages/       Home.jsx, QRCodePage.jsx
```
