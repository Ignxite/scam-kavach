# SPEC — Kavach (कवच)

> "Got a strange message? Check it before you click, call or pay."

## Who it's for
- **Sunita, 58**, retired teacher in Lucknow. Uses WhatsApp and UPI. Reads Hindi more comfortably than English. Gets "your electricity will be cut tonight" SMS and doesn't know whether to call the number.
- **Her son Arjun, 27**, in Bengaluru, who installs the app on her phone and uses it himself for job offers and "parcel held at customs" calls.

## The exact problem
Fraud messages work because they create panic and the reader has no one to ask in that moment. People need a **calm second opinion in 10 seconds**, in their language, that explains *why* something is suspicious and *what to do next*. Existing help (cybercrime.gov.in, bank warnings) is spread out and written for experts.

## Core features (5)
1. **Check a message** — paste or type an SMS / WhatsApp / email. Get a verdict (High risk / Be careful / No common red flags), the exact suspicious words highlighted, and each red flag explained in plain Hindi + English. Optional "who sent it" field catches banks texting from a normal mobile number.
2. **Try an example** — real-looking sample scams (and one genuine message) so the app is useful on first open.
3. **Learn the tricks** — 10 common Indian scam types as cards: how it works, how to spot it, what to do.
4. **Practice quiz** — "Scam or Real?" 8 rounds, instant explanation, best score saved.
5. **Got scammed? Help** — the right steps in the right order: call 1930, report on cybercrime.gov.in, block card/UPI, report the number on Sanchar Saathi (Chakshu). One-tap call button.

Plus: recent checks saved on the device (can be cleared), Hindi / English switch, light + dark mode, installable PWA, works offline.

## Out of scope
No accounts, no server, no AI API, no reading SMS automatically, no URL lookups online. Nothing leaves the phone.

## Screens
- **Check** (home): big text box → "Check message" → result card (meter, verdict, red flags, highlighted text, "what to do"). Example chips under the box. Recent checks list.
- **Learn**: grid of scam-type cards → tap to expand.
- **Quiz**: one message at a time, two big buttons (Scam / Real), feedback, progress, final score.
- **Help**: emergency steps, call 1930 button, official links, golden rules.
- Bottom tab bar on phones, top tabs on desktop.

## Visual direction
- **Mood:** calm, trustworthy, protective — like a kind bank officer, not a scary alarm. Panic is what scammers want; the app should lower the heart rate.
- **Colours:** deep ink-blue base `#14213D`-ish, warm saffron accent `#F2A541` (protection / Indian warmth), off-white paper background. Verdicts: red `#C8372D`, amber `#B7791F`, green `#2F7D55`, always with an icon + word too (never colour alone).
- **Fonts:** system fonts so it's fast and offline: `-apple-system / SF Pro` for English, `Kohinoor Devanagari / Noto Sans Devanagari` for Hindi. Large base size (17px) for older eyes.
- **Shape:** soft 14–18px rounded cards, generous spacing, one clear primary button per screen.
- **Icon:** a saffron shield with a check mark on ink-blue.

## Data (localStorage)
- `kavach.lang` — "en" | "hi"
- `kavach.theme` — "auto" | "light" | "dark"
- `kavach.history` — last 20 checks `{id, text, sender, score, level, at}`
- `kavach.quizBest` — number

## Detection approach
A list of weighted rules (regular expressions in English, Hindi and Hinglish). Each rule has a category, weight, and an explanation in both languages. Score = sum of weights (capped at 100), with bonuses when dangerous combinations appear (e.g. link + urgency). Levels: ≥ 50 High risk, 20–49 Be careful, < 20 No common red flags. The app never says "safe".
