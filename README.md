<p align="center">
  <img src="assets/banner.svg" alt="Anas Shahzad — MERN Stack Developer" width="100%"/>
</p>

<p align="center">
  <a href="https://m-anasshahzad.github.io/Portfolio/" target="_blank">
    <img src="assets/preview-button.svg" alt="Live Preview" width="240"/>
  </a>
</p>

<p align="center"><sub>Tip: Ctrl + Click (Mac: Cmd + Click) the button to open it in a new tab</sub></p>

<p align="center"><img src="assets/divider.svg" width="100%" alt=""/></p>

## ✨ About
Personal portfolio built with the **MERN stack**: a cinematic dark UI with an animated portrait hero, custom cursor, particle monogram, timeline and a working contact form.

## 🧰 Tech stack
<p align="center"><img src="assets/stack.svg" alt="Tech stack" width="100%"/></p>

## 🏗️ Architecture
<p align="center"><img src="assets/architecture.svg" alt="React → Express → MongoDB" width="100%"/></p>

## 🚀 Run locally
```bash
npm run install:all
cp server/.env.example server/.env   # add MongoDB URI + SMTP
npm run dev                          # client :5173, API :5000
```
Production: `npm run build && npm start`.

## ✏️ Edit content
`client/src/data.js` — bio, skills, projects, timeline, services, social URLs.

## 🌐 Live preview
Pushing to `main` deploys the client to GitHub Pages automatically (Settings → Pages → Source: **GitHub Actions**).
The preview is front-end only. To enable the contact form, deploy `server/` and set the repo variable `VITE_API_URL` to its URL.

## 🎬 Hero video
`client/public/media/hero.webm` — replace with a longer clip for a more natural loop.

<p align="center"><img src="assets/divider.svg" width="100%" alt=""/></p>
<p align="center">Made by <b>Anas Shahzad</b> · Sahiwal, Pakistan</p>
