# Kavach (कवच) — check scam messages before you click

**▶ Live app: https://ignxite.github.io/scam-kavach/**
Try it instantly: [electricity scam](https://ignxite.github.io/scam-kavach/?example=electricity) · [bank KYC scam](https://ignxite.github.io/scam-kavach/?example=kyc) · [a real OTP SMS](https://ignxite.github.io/scam-kavach/?example=real)

Kavach is a free, private, bilingual (English + हिंदी) app that tells you whether an SMS, WhatsApp or email looks like a scam, explains **why** in plain words, and tells you **what to do next**.

## The problem
Every family in India gets messages like *"Your electricity will be cut tonight, call our officer"*, *"Your KYC has expired, update now"* or *"You are under digital arrest"*. They work because they cause panic, and in that moment there is nobody to ask. Older parents and first-time smartphone users are hit hardest.

Kavach gives you a calm second opinion in a few seconds. It runs entirely on your phone, so you can safely paste messages that mention your bank.

## Screenshots

| Check a message | Learn the tricks | Help (dark mode) |
|---|---|---|
| ![Result for an electricity-cut scam: High risk, reasons, highlighted words, what to do](screenshots/check-result.png) | ![10 common Indian scam types as cards](screenshots/learn.png) | ![Help page with 1930 helpline and steps](screenshots/help-dark.png) |

![Desktop view](screenshots/desktop.png)

## What it does
1. **Check a message.** Paste it and get *High risk / Be careful / No common red flags*, a risk meter, each warning sign explained, the suspicious words highlighted, and clear next steps. You can add the sender's number to catch "bank" messages sent from personal mobiles.
2. **Try an example.** Six real-looking samples (and one genuine OTP SMS) so you can see how it works.
3. **Learn.** 10 common Indian scams (KYC, electricity, UPI "receive money", digital arrest, parcel, task jobs, stock tips, lottery, "Hi Mummy new number", screen-sharing apps): how each works, how to spot it, what to do.
4. **Practice.** A "Scam or Real?" quiz with 8 messages and instant explanations. Your best score is saved.
5. **Got scammed?** The 1930 helpline (one tap to call), cybercrime.gov.in, blocking your bank cards and UPI, and reporting the number on Sanchar Saathi (Chakshu).

Also: Hindi/English switch, light/dark/auto theme, recent checks saved on your device (clearable), works offline, and installable on iPhone, Android and Mac.

## How to use it
- **Phone:** open the live link → paste a message → **Check message**.
- **Install on iPhone:** Safari → Share → *Add to Home Screen*.
- **Install on Mac:** Safari → File → *Add to Dock*.
- **Android / Chrome:** tap *Install app* in the footer, or use the browser menu.

## How it works (for the curious)
- Plain HTML, CSS and JavaScript. No framework, no server, no API keys, no tracking.
- `rules.js` holds about 20 weighted patterns in English, Hindi and Hinglish (OTP requests, "PIN to receive", fake KYC, threats, look-alike links such as `sbi-kyc-update.xyz`, short links, `.apk` files and more). Each match adds points. Some signs (asking for an OTP, a PIN to receive money, a screen-sharing app) count as high risk on their own.
- Bank warnings like *"Do not share this OTP"* are blanked out first, so real messages don't trigger false alarms.
- `localStorage` keeps your language, theme, quiz score and last 20 checks, on your device only.
- `sw.js` (a service worker) saves the app so it opens offline.

Run locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Important
Kavach looks for **common** warning signs. A new trick can slip through, so "No common red flags" never means "safe". If a message asks for money, an OTP or a click, verify through the official app or number. **Lost money? Call 1930 immediately.**

## Project docs
[IDEAS.md](IDEAS.md) (why this idea) · [SPEC.md](SPEC.md) (plan) · [REVIEW.md](REVIEW.md) (3 review rounds) · [LEARNING.md](LEARNING.md) (what to learn from this build)
