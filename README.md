# CampusAssist v2 Pro — SAU Peer Help & Gig Platform

Ultra-light, zero-dependency, offline-first PWA for Sher-e-Bangla Agricultural University (SAU) students, teachers, and staff.

## Major Upgrades in v2 Pro
- **~96% Smaller & Instant Startup:** Replaced ~1.5 MB runtime React + Babel CDN transpilation with clean, modular Vanilla JS (`js/app.js`) + CSS (`css/styles.css`) — boots in milliseconds and works **100% offline**.
- **True Multi-Device Responsive Layout:** Adaptive sidebar + 2–3 column Discover grid + split-screen Messages on laptops/desktops/4K; native bottom tab bar with safe-area insets on phones (320px+).
- **Full Persistence + JSON Backup:** Profile, posts, applications (with *Pending / In Progress / Completed* status), messages, reviews, bookmarks, availability slots, editable skills, and payment accounts auto-save locally with `.json` backup/restore.
- **Truly Connected Workflows:** Expressing interest automatically opens/creates a real message thread; every post includes 1-tap **WhatsApp**, **Call**, **Email**, **In-App Chat**, **Bookmark**, and **Share Link (`#post=<id>`)** buttons; Create Post includes 1-tap academic presets.
- **Native-Grade PWA & Security:** Rich install sheet (`manifest.webmanifest` + desktop/mobile screenshots + 4 shortcuts + file handler), universal install confirmation (`js/pwa-native.js` for Firefox, Chrome, Edge, Android, iOS), Light/Dark theme, Cloudflare `_headers` + `functions/_middleware.js` + `js/shield.js`.

## Deploy
Push to a **Private** GitHub repo and connect to Cloudflare Pages (Build command: empty, Output directory: `/`).
