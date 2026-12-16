# IDEAS.md — idea log

Every session picks ONE new idea. Never repeat an idea listed under "Built".

## Built

| Date | App | Problem |
|---|---|---|
| 2026-12-16 | **Kavach** (scam-kavach) | Spot fraud SMS / WhatsApp messages before you click or pay |

## Session 1 — 2026-12-16

Scoring: each 1–5. **Reach** = how many people it helps. **No backend** = works with no server, no API keys. **One session** = can be finished and polished today.

| # | Problem | Area | Reach | No backend | One session | Total |
|---|---|---|---|---|---|---|
| 1 | **Scam messages** ("KYC expired", "electricity cut tonight", "digital arrest", fake jobs) trick crores of people, especially parents | Scams & fraud | 5 | 5 | 5 | **15** |
| 2 | Monthly **milk / maid / newspaper hisaab**: tracking absent days and what you owe | Households | 4 | 5 | 5 | 14 |
| 3 | **Which documents do I need?** for passport, Aadhaar update, PAN, ration card, income certificate | Govt paperwork | 5 | 4 (rules change, needs upkeep) | 3 | 12 |
| 4 | **Medicine reminders** for elderly parents, big text, Hindi | Elderly / health | 4 | 4 (notifications are weak in Safari) | 4 | 12 |
| 5 | **Electricity bill check**: is my slab bill correct? | Bills | 4 | 2 (every state has different tariffs) | 3 | 9 |
| 6 | **Udhaar khata** for kirana shops | Small shops | 4 | 5 | 4 | 13 (many apps already exist) |
| 7 | **Gig worker earnings** after fuel & commission, per hour | Gig workers | 3 | 5 | 4 | 12 |
| 8 | **Rent receipt + deposit tracker** for tenants (HRA proof) | Rent | 3 | 5 | 4 | 12 |
| 9 | **Exam countdown planner** for board / JEE / NEET students | Students | 4 | 5 | 4 | 13 |
| 10 | **Live bus / train info** in local language | Transport | 5 | 1 (needs live APIs) | 2 | 8 |

## Winner: #1 — Kavach, a scam message checker

**Why:**
- **Reach:** India's cyber-fraud helpline 1930 gets lakhs of complaints; almost every family has a phone that gets these messages. The people most at risk (parents, first-time smartphone users) are exactly the ones who need a simple, bilingual helper.
- **No backend:** scam messages follow a small number of very recognisable patterns (urgency, threats, "share OTP", "enter PIN to receive money", look-alike links). A carefully written rule list in the browser catches most of them, with no API and no data leaving the phone. That privacy is itself a feature: you can paste a message with your bank name in it safely.
- **One session:** the core is one screen (paste → result). Learning cards, a practice quiz and a "what to do if you got scammed" page are small and finishable.
- **Honest limit:** rules can miss new tricks, so the app never says "safe". The best it says is "no common red flags found — still verify".

Runner-up to consider next time: #2 (milk / maid hisaab).
