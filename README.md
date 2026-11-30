# Supermoney teardown (private)

Independent, external reverse-engineering notes on the **super.money** Android app (`money.super.payments`, v4.1.0) and the **supermoney.in** marketing site, prepared for internal review. Not an official Supermoney resource; not affiliated with or endorsed by GetClarity Fintech Services Pvt Ltd or Scapic Innovations Pvt Ltd.

**This repository is private and should stay that way.** It includes a security and privacy audit of a live third-party financial product (manifest and decompiled-class review — no live traffic capture or exploitation was performed). Treat every finding as something to route to the owning team (Supermoney's own security team, or the relevant SDK vendor) through their normal disclosure channel, not as something to publish or share further. See `docs/design-teardown.html`'s "Security and privacy audit" section for the full write-up and its stated scope and limits.

## What's here

- **`docs/`** — the GitHub Pages site (see below).
  - `index.html` — landing page.
  - `design-teardown.html` — the full report: brand analysis, product notes, Android stack, the security/privacy audit, and a prioritised roadmap.
  - `design-system/` — a code-level, atomic design system for the app: `tokens.json` (+ generated `tokens.css`), 11 component previews (atoms → molecules → organisms), the app's own extracted Anek Latin/Roboto font files, and its real launcher mark.
  - `design-system-source.html` — the earlier markdown write-up (app + website side by side) this was built from.
- **`reports/`** — the source markdown for the above, kept alongside the generated HTML.

## Hosting

GitHub Pages is configured to serve from `docs/` on the default branch. Whether the published Pages URL is actually private (viewable only by people with access to this repo) or public-by-link depends on this repository's and account's GitHub plan — **verify that in the repo's Settings → Pages before sharing the link**, since a Pages site built from a private repo is not guaranteed to be private on every plan.

## Method and limits

Built with the [REA](https://github.com/morluto/rea) reverse-engineering toolkit (APK signature check, manifest decode, class/method inspection via its JADX provider), a manual walk of 18 screens on a physical device, live inspection of the public website, and a hand-written Android Binary XML parser (to read the network security config, since apktool wasn't available). Full methodology, what wasn't attempted (live traffic capture, exploit development, string de-obfuscation), and every confidence tag are in the report itself.
