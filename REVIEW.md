# REVIEW.md — harsh reviewer notes

Each round: test as a stranger on phone (375px) and desktop (1280px), light and dark, English and Hindi. Then fix everything and test again.

## Round 1 — Does everything actually work?

Tested: all 6 examples, all 12 quiz messages, the detector on 6 extra everyday messages, every tab, the language switch, history, and the Learn cards.

| # | Finding | Severity | Fix |
|---|---|---|---|
| 1 | "Hi Mummy, new number" scam and the FedEx "drugs in parcel" scam scored only *Be careful* | High (a scam looked milder than it is) | Added a "pay this UPI ID" rule and a "drugs/passports seized" rule, and widened the parcel pattern. Both now *High risk* |
| 2 | "Tell me the OTP" and "install AnyDesk" alone scored only 35 (*Be careful*) | High | Some signs are dangerous on their own. OTP requests, "PIN to receive", screen-sharing apps, .apk links and card/CVV requests now always count as *High risk* |
| 3 | Genuine bank OTP SMS ("Do not share this OTP") could have been flagged for mentioning OTP | High | Warning phrases are blanked out before checking. The real OTP SMS, debit alert, bill and Amazon messages all score 0 |
| 4 | Saved language/theme were read wrongly before the page loaded (stored as JSON, read as plain text), so Hindi users saw an English flash | Medium | The early script now parses JSON |
| 5 | Default language logic had a precedence bug (`a \|\| b ? c : d`) | Medium | Rewrote it as one clear line |
| 6 | Meter labels ("Careful") sat at 50% but the Careful band is 20–50% | Low | Labels are now placed under the middle of their band |
| 7 | The sender box stayed open and empty after you picked an example that has no sender | Low | It opens only when there is a sender |
| 8 | After a reload the browser put old text back in the box with no result, which was confusing | Low | `autocomplete="off"` on the form |

## Round 2 — Is it obvious what to do in 5 seconds?

| # | Finding | Fix |
|---|---|---|
| 1 | The KYC example showed **8** red flags, a wall of text that would scare a parent | Show the 3 most serious reasons, then "Show N more reasons" |
| 2 | "Contains a link" repeated what a more specific link warning (fake brand, short link…) already said | The generic link flag is hidden when a specific one exists (it still counts in the score) |
| 3 | "Add who sent it (optional, improves the check)" wrapped onto 2 lines on phones | Shortened to "Add who sent it (optional)" |
| 4 | "Got scammed?" tab wrapped onto 2 lines in the phone tab bar | Phones show "Help / मदद"; desktop keeps the full label |
| 5 | Quiz picked 8 random messages, so sometimes every message was a scam, which teaches nothing about real ones | Always 3 real + 5 scams, shuffled |
| 6 | After a check the page always jumped down, even on desktop where the result was already visible | Scroll only when the result is out of view |
| 7 | No way to know the app can be installed | Small install tip in the footer: Share → Add to Home Screen (iPhone), File → Add to Dock (Mac Safari), or an Install button (Chrome) |

## Round 3 — UI polish, Safari, and accessibility

| # | Finding | Fix |
|---|---|---|
| 1 | Phone tab bar background used `color-mix()`, which older iPhones (iOS < 16.2) don't support, so the bar would be see-through | A solid background first, then `color-mix()` as an upgrade. Same for button shadows and focus glow |
| 2 | `-apple-system-headline` in the heading font can change weight/size unexpectedly in Safari | Removed; `-apple-system` is enough |
| 3 | No message when JavaScript is off | Added a bilingual `<noscript>` note |
| 4 | Results animated into view mid-scroll and looked faded in screenshots | All motion respects "Reduce motion"; screenshots taken with it on |
| 5 | Checked: text is 17px (no iPhone zoom-on-focus), touch targets ≥ 44px, visible focus rings, labelled inputs, `aria-live` result, `aria-expanded` on cards, closed cards are `inert` (keyboard skips them), verdicts use icon + words + colour, never colour alone | — |
| 6 | Measured contrast: grey helper text was 4.1–4.4:1 and green "Low" text 4.47:1, just under the 4.5:1 WCAG AA minimum | Darkened grey to `#5C6377` and green to `#276A46`. Every text colour now passes AA in light and dark |
| 7 | Service worker version bumped so returning visitors get the new files | `kavach-v3` |

## Known limits (honest)
- Rule-based: a brand-new scam with none of the known patterns will show "No common red flags". The app says plainly that this is **not** a guarantee.
- Push notifications and reading SMS automatically aren't possible for a web app on iPhone, and we chose not to try.
