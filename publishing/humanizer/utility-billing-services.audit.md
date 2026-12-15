# Humanizer audit: utility-billing-services

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Before file: `publishing/humanizer/utility-billing-services.before.md` (sha256 6cf28bb0f494bfec6d8d6a29ac2a700e2f6862ec9e2a41256f68d601e7f42fdf)
Final file: `publishing/utility-billing-services.md`

## Humanize pass

Read the complete pre-edit article from commit 9ad3d941d1740b9aab3aac35479f36ff87cf4e08 section by section. The revision keeps the six sheet H2s in order, the required H3 asset heading, all three first-party References, the billing-reconciliation handoff link, the illustrative label on the portal example, and every factual statement about meter reads, rate rules, payment posting, portals, security, and billing checks. Replaced clipped or awkward shorthand with plain words: "Pay work records" became "Payment processing records"; "through a web portal" became "through customer portals"; "Reporting and checks close the loop" became "Reporting and checks come last"; "Bill making" became "Billing"; clipped "pay" forms such as "sends the pay", "Each pay", "Split pays", "Late pays", "Make pay", "Send a pay note", "failed pays", "match pays", and "safe pays" became "payment", "payments", "payment reminder", and "safe payments"; "shared pass" became "shared password", "service asks" became "service requests", and "sync ... at once" became "update ... right away". Added the exact secondary phrases "payment processing" and "customer portals" naturally without stuffing.

## Audit pass

Marked remaining AI-style tells and repeated wording against the Humanizer list. Removed contrast framing in "Billing work covers more than mailing a bill" and rewrote it directly as work that covers rate rules, payment posting, late notices, and account changes too. Replaced the closing triad "right bills, clear words, and safe pays" with the direct pair "correct bills and safe payments". Replaced "key services", "key counts", and "top need" with simpler wording, and trimmed repeated "snag", "slip", and "pay" forms across sections. Reworded "To find and fix that slip takes time and a clear set of steps" to "It takes time and clear steps to find and fix that error", and "If the team holds steps in its head" to "If staff keep the steps in their heads". The final prose measures 1463 words, 141 sentences, average sentence length 10.38 words, estimated Flesch-Kincaid grade 3.86, and 0 sentences over 25 words. Every body paragraph stays at 2-3 sentences, all links remain inline colored text, and no em dashes, curly quotes, stock AI words, or invented statistics remain.

## Final fix pass

Applied the wording fixes to `publishing/utility-billing-services.md` and mirrored the identical body into the structured article record in `app/dec15-blog.ts`. Kept the rendered page's article container on its existing `.dec15-body` styling and added the `data-article-body` marker so rendered checks can find the article body without changing layout. Re-read all headings in order and confirmed the final text preserves every prior fact, source URL, internal link target, and the illustrative portal example. Ran the humanizer gate against the final Markdown file and refreshed the before/final hashes in `publishing/humanizer/utility-billing-services.json`.
