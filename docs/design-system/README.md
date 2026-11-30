This system covers the **super.money** consumer app (`money.super.payments`, Android build 4.1.0) only. The marketing website at supermoney.in is a separate brand (Mulish type, a violet palette built on the Vuexy admin template) run by a different operating entity; it is documented separately and is not part of this system.

Reverse-engineered from the installed Android build: pixel-sampled colours, the app's own Anek Latin and Roboto font files (copied byte-for-byte from the APK, under `fonts/`), and its real launcher mark (under Logos). Sizes, radii and spacing are measured from screenshots at the device's 3.5px-per-dp ratio and are estimated to about ±2dp unless a token's usage note says otherwise. No source code or design file was available, so every component preview here recreates the real screens rather than reinventing them.

## Content fundamentals

- **Amount-first.** Every promotional surface leads with a rupee figure or a percentage before any other copy: "Get up to 5% cashback!", "Fee 0.99%", "Flat 1% on all spends", "₹15 lakh is reserved for you". Lead new screens the same way.
- **Sentence case for body copy, title case for navigation.** Tab labels and screen titles are short noun phrases ("UPI", "Payment history"); descriptions read as plain sentences, not fragments.
- **Product names are camel-cased brand tokens, not plain words**: superCard, superLoans, superBeats, superAgents, splitStore — lowercase first syllable, capital second word, no space. Use this exact casing in UI copy and in code identifiers for these products; do not invent a new one for a feature that isn't one of these five.
- **One voice, not a jingle.** Promotional banner lettering ("BUY NOW, PAY LATER", "FREE GIFT TO FRIENDS") is large and playful but still sentence-structured; it is not a separate wordmark style, just `display` set bigger.

## Visual foundations

- **Canvas vs. hero split.** Acquisition screens (UPI home, Store, Card, Loans) sit on a gradient or illustrated ground; utility screens (History, Profile, Settings, every settings sub-page) sit on flat `gray-100` with white cards. Keep this split: a settings-style screen never gets a gradient hero, and a promo screen never goes flat white.
- **One action colour, two meanings.** `lime` is the only fill used for a primary call to action anywhere in the app — Pay Now, Proceed to Pay, Join waitlist, Invite via WhatsApp, and the safe choice in a confirm sheet. `indigo` is reserved for brand surfaces, active-tab state and text links. Never swap them: a lime link or an indigo primary button breaks the one pattern a user has to learn.
- **Round, never sharp.** Every surface in this system has a radius token; nothing in the real app has a square corner. Use `radius-xs` for small tags, `radius-sm` for inputs and buttons, `radius-md` for cards and tiles, `radius-lg` for sheets, `radius-xl` for hero cards.
- **Near-flat elevation.** White cards separate from the `gray-100` canvas with a 1px `gray-200` border and the soft `elevation-card` shadow (estimated, see its note), not with heavy drop shadows. Reserve stronger elevation for a bottom sheet only.
- **States:** a disabled button is `gray-200` fill with `gray-400` label (this pair does not need to meet the text-contrast floor; disabled controls are exempt). A credited amount is `success`; a failed one is `danger`. Do not introduce a third status colour without adding its token here first.
- **Known contrast gaps, kept exact.** `gray-400` on white (2.58:1) and `cashback` on white (2.35:1) are both below the 4.5:1 floor for normal text, and `cashback` also misses the 3:1 floor for large text. These are the app's real shipped values, not re-tinted for this system — see each token's `usage` note in `tokens.json`. If you need a passing inactive-tab or placeholder colour, darken `gray-400` to at least `#667085` for new work rather than reusing it where legibility matters; if you need a passing cashback-note colour, use `#027A48` instead of `cashback`.

## Iconography

Not extracted in this pass. The app's icons are 24dp, roughly 2px-stroke outline glyphs (home, bell, search, chevron, filter, download, chat, settings) with rounded line caps, consistent with a standard Material-style icon set, but the real SVG or vector-drawable source files were not recovered from the build. Component previews below stand in with plain geometric placeholders; do not treat those shapes as the brand's real iconography. Before shipping new UI from this system, source the project's actual icon files rather than approximating further.

## Components

Three tiers, smallest to largest:

- **Atoms** — Button, Chip, Avatar, Input: the single-purpose pieces nothing else is built from.
- **Molecules** — List Row, Quick Action Tile, Payment Row: an atom or two combined into one reusable unit.
- **Organisms** — Bank Tile, Hero Stat Card, Bottom Sheet, Tab Bar: complete, independently meaningful regions of a screen, several seen directly on the real app's screens.

The app itself is React Native, not a web stack; these previews are an HTML/CSS translation of the same visual spec (colours, type, spacing, radius all drawn from the tokens above) so the system is usable from any stack, not a claim that the app ships this exact markup.
