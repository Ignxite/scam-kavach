# LEARNING.md — what we built and what you can learn from it

## What we built, and why
**Kavach** checks a pasted message for scam tricks and explains the result in Hindi or English.

Key design decisions:

| Decision | Why |
|---|---|
| **One job on the first screen**: a big text box and one big button | A worried parent should know what to do within 5 seconds. Everything else (Learn, Practice, Help) sits in tabs. |
| **Calm colours** (ink blue and saffron) instead of alarm red everywhere | Scammers want you to panic. The app should slow your heart rate. Red appears only when something is truly risky. |
| **Never says "safe"** | Rules can miss new tricks. Saying "No common red flags found, still verify" is honest and protects people better. |
| **Explains every warning** in one plain sentence | People learn the pattern, so next time they won't need the app. |
| **Hindi + English, 17px text, big buttons** | Made for older parents' eyes and fingers, and for people more at home in Hindi. |
| **Shows 3 reasons, then "Show more"** | 8 warnings at once felt like a wall of text. The most serious ones come first. |
| **Everything runs on the phone** | Nobody should paste their bank messages into a stranger's server. It also means no running costs, ever. |
| **Example buttons** on the first screen | An empty app looks dead. Examples show what it does in one tap. |

## 3 concepts to understand

### 1. localStorage: the app's small notebook inside your browser
Every website gets a tiny private notebook in your browser. Kavach writes your language, theme, quiz score and recent checks there:
```js
localStorage.setItem('kavach.lang', '"hi"');   // write
localStorage.getItem('kavach.lang');            // read → "hi"
```
It stays on *that* device and browser only: no account, no server. If you clear Safari's website data, it's gone. It only stores text, which is why we convert lists to text with `JSON.stringify` and back with `JSON.parse`.

### 2. PWA (Progressive Web App): a website that behaves like an app
Three small pieces turn a normal web page into something you can put on your Home Screen or Dock:
- **`manifest.webmanifest`**: the app's ID card (name, icon, colours, open full-screen).
- **Icons**: PNG pictures in the sizes phones expect (180, 192 and 512 pixels).
- **`sw.js`, the service worker**: a little helper that runs in the background and saves copies of the app's files. When you're offline, it hands over the saved copy, so Kavach still opens on a train with no signal.

### 3. Regular expressions (regex): pattern-matching for text
The detector is a list of *patterns*, not exact sentences. For example:
```js
/\b(kyc)\b[^.\n]{0,30}\b(expired|pending|update)\b/i
```
In plain words: find the word "KYC", then up to 30 characters (staying in the same sentence), then "expired", "pending" or "update", ignoring capital letters. One pattern catches hundreds of message variations. Each pattern has a **weight** (how serious it is), and the weights add up to the risk score.

## A prompt that would have got an even better result
> "Build a bilingual (Hindi + English) scam-message checker PWA for Indian parents aged 55+. Before coding, collect 30 real scam messages and 15 genuine bank/delivery messages from public sources (news reports, bank warnings, RBI's 'BE(A)WARE' booklet). Use them as a **test set**: the detector must flag every scam as High risk and every genuine one as low risk, and show me the results table. Also test with my mother: give me 3 questions to ask her after she uses it for 2 minutes."

Why it's better: it gives the builder a **measurable** goal (a test set with a pass/fail table) and **real users** to check against. Both are what professional teams rely on most.

## One thing to try yourself
**Add your own scam rule.** Open `rules.js` and find the rule with `id: 'parcel'`. Copy the whole `{ ... },` block and paste it just below. Then:
1. Change `id` to `'loan'`.
2. Change the pattern to: `/\b(instant|pre-?approved)\s+loan\b/gi`
3. Write your own `en` and `hi` title and explanation.
4. Save, refresh the app, and paste: *"Congratulations! Your pre-approved loan of ₹2,00,000 is ready. Pay processing fee ₹999 to get it today."*

Before your change, Kavach says **Be careful** (it only spots the "processing fee"). After it, your new warning appears too. Now change `w` to `30`: the two weights add up to 50, and the verdict turns to **High risk**. You just taught the app a new trick and saw how the scoring works.
