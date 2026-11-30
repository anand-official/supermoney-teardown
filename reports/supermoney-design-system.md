# Supermoney Design System (reverse-engineered)

Two different products carry the "Supermoney" name. Both were inspected. They do **not** share a design system.

| | A. super.money app (primary) | B. supermoney.in website |
|---|---|---|
| What | Consumer UPI + superCard + splitStore + superLoans app | B2B working-capital marketing site (GetClarity Fintech Services Pvt Ltd) |
| Package / stack | `money.super.payments` v4.1.0 (code 611), React Native, minSdk 26, targetSdk 36, Juspay SDK, YES Bank UPI | Vue 3 + Vuetify 3 on the Vuexy admin template, Vite build |
| Typeface | Anek Latin | Mulish |
| Brand colours | Indigo `#4D43FE` + lime `#B5EF85` | Violet `#5927E7` + deep violet `#4328AE` + green `#97C93E` |
| Relationship | Unverified. The website footer shows a "Supermoney App" Google Play badge, but its link target was not resolvable. The app's loan consent names Scapic Innovations Pvt Ltd; the website names GetClarity Fintech Services. Treat as separate systems. | |

## 0. Method and confidence

| Tag | Meaning |
|---|---|
| **[S]** | Sampled: exact pixel colour from a 1272x2800 device screenshot, or read directly from site CSS/JS |
| **[E]** | Estimated from screenshots (device density 560 = 3.5 px/dp, screen 363 dp wide). Treat as plus or minus 2 dp |
| **[I]** | Inferred, not directly observed |

Tools: REA repo read (README, CLI and supported-target docs), live DOM/CSS inspection of supermoney.in, public CSS/JS bundle analysis, APK pulled from the connected phone (`adb pull` of the installed splits), and manual walk of the logged-in app on the phone.

REA (rea-agents, installed locally, no agent config changed) was run on the APK: `inspect-apk-signature` returned a v2-only signature by the Google Play re-signing certificate (valid 2024-02-02 to 2054-02-02), confirming a Play-delivered build. `inspect-android-package` was then run with the JADX helper (v0.7.1, checksum verified): 27,262 classes, 2,826 resources, 31 activities, 45 declared permissions, minSdk 26, targetSdk 36. Only the manifest and inventory were read; individual classes were not.

Not obtainable:
- The app's JS bundle (`assets/index.android.bundle`, 9.7 MB) is not readable Hermes or plain JS (non-standard header, high-entropy). It was not decoded, so there is no source-level token file. All app tokens below come from rendered pixels.
- Resource files in the APK are shrunk/obfuscated, so `colors.xml` and `dimens.xml` were not recoverable.
- Motion/animation timing: only static screenshots were captured. Unknown.
- Dark mode: none seen in the app. Unknown whether it exists.

---

# PART A: super.money app

## A1. Brand principles (observed)

1. Fintech that behaves like a consumer-shopping app: bright, playful, reward-driven. Cashback and "free cash" are the primary visual hook.
2. One saturated action colour (indigo) for brand surfaces and links, plus one acid-lime for every primary CTA.
3. Very light cool-grey canvas, white cards, generous radius, soft shadows.
4. Heavy 3D illustration (megaphone, cash gun, money folder, shopping basket) for promos and benefit lists.
5. Heavy extra-bold display lettering only in baked-in banner art (for example "BUY NOW, PAY LATER", "FREE GIFT TO FRIENDS"). It is not an app font [I].

## A2. Colour tokens

### Brand

| Token | Hex | Used for | Src |
|---|---|---|---|
| `brand.indigo` | `#4D43FE` | Active tab icon, links ("Show more", "Refer now"), bank tile, brand accents | S |
| `brand.indigo-hero` | `#4036E4` to `#6048E9` (top to bottom gradient) | superLoans hero card | S |
| `brand.indigo-scan` | `#514BFC`, lighter `#6F68FD` | Home UPI scan card and its inner buttons | S |
| `brand.indigo-deep` | `#1C06AB` to `#6551F5` (top to bottom gradient) | superCard tab full-bleed header | S |
| `brand.indigo-cta-deep` | `#2F07A3` with `#4C36E4` 1px border | "Get superCard Pro" button | S |
| `brand.violet-gradient` | `#7C40F1` to lilac/pink | Store tab "Earn" chip (gradient) | S |
| `brand.lime` | `#B5EF85` (also seen `#B6EF7F`, `#B4EC84`) | All primary CTAs (Pay Now, Join waitlist, Proceed to Pay, Invite via WhatsApp, Refer now, "No"), home Earn chip, icon tiles in settings lists | S |
| `brand.lime-icon-tile` | `#9BD869` / `#BAE498` | Profile list icon tiles | S |
| `brand.pink-accent` | `#FF2DDC` range (Live now pill, "Myntra" text) | Promo pills | I |

### Semantic

| Token | Hex | Used for | Src |
|---|---|---|---|
| `success` | `#039855` | Credited amounts (+ ₹25.75, Cashback Redemption) | S |
| `success.cashback-chip` | `#6CBD20` | Cashback chip on payment rows | S |
| `danger` | `#DC1001` | "Failed" payment status | S |
| `danger.badge` | `#FA2617` | Notification count badge, profile-incomplete dot | S |

### Neutrals (match the Untitled UI / Tailwind-style cool grey scale)

| Token | Hex | Used for | Src |
|---|---|---|---|
| `gray.50` | `#F9FAFB` | Input fill, card interior | S |
| `gray.100` | `#F2F4F7` | App canvas / page background | S |
| `gray.200` | `#EAECF0` | Disabled button fill | S |
| `gray.300` | `#D0D5DD` | Input border | S |
| `gray.400` | `#98A2B3` | Inactive tab label and icon, disabled text, placeholder | S |
| `gray.600` | `#475467` | Body and secondary text | S |
| `gray.800` | `#1D2939` | Titles, active tab label, primary text | S |
| `surface` | `#FFFFFF` | Cards, bottom sheets, tab bar | S |
| `ink.card-dark` | `#12131C` | Dark cards (UPI card idle state) | S |

### Backgrounds and gradients

| Token | Value | Where | Src |
|---|---|---|---|
| `bg.home-sky` | vertical `#86ADFC` (top) to `#FEEDE3` (peach) with lavender haze | UPI home header | S |
| `bg.bnpl-lavender` | `#DBDAFF` to `#E4E0FC` | "Buy now, pay later" section | S |
| `bg.canvas` | `#F2F4F7` | History, Profile, Rewards, Pay anyone, Bills | S |
| `bg.card-header` | `#1C06AB` to `#6551F5` | superCard tab | S |
| `scrim` | black about 55 percent | Behind modals and sheets | E |

### Pastel avatar pairs (initial-letter tiles in lists)

| Fill | Letter | Src |
|---|---|---|
| `#D1E9FF` | `#194185` | S (blue) |
| `#FFE5FC` | `#730076` | S (pink) |
| peach, yellow, mint variants | darker same-hue letter | I (seen, not sampled) |

Rule: the tile colour is picked per merchant or contact. Letter is a dark shade of the same hue.

## A3. Typography

Fonts bundled in `assets/fonts` [S]: Anek Latin Regular, Medium, SemiBold, Bold (also shipped under the alias name `ALFont-Regular/SemiBold/Bold`), and Roboto Regular (system fallback).

Font is a wide geometric sans with open apertures. Fallback: Roboto.

Scale (sizes are [E], weights are [E] from stroke thickness):

| Role | Size | Weight | Example |
|---|---|---|---|
| Hero numeral | 44-52 sp | Bold | "₹15 lakh", "₹ 36.75" |
| Screen title | 26-30 sp | SemiBold | "Payment history", "superLoans", "Profile" |
| Section title | 20-22 sp | SemiBold / Bold | "Recent", "Quick links", "Credit centre" |
| List title | 16-18 sp | SemiBold | Merchant names, row labels |
| Body | 14-16 sp | Regular | Descriptions, helper text |
| Caption | 12-13 sp | Regular / Medium | Date lines, "T&C Apply*" |
| Eyebrow | 12 sp, letter-spaced 1.5-2 sp, uppercase | SemiBold | "SUGGESTED FOR YOU", "NEEDS ATTENTION" |
| Button | 16-18 sp | SemiBold | "Proceed to Pay" |
| Tab label | 13-14 sp | SemiBold, active in `gray.800` | "UPI", "Store" |
| Tag / pill | 11-12 sp | SemiBold | "Cashback", "No cost" |

Emphasis pattern: a title is split into two colours, for example "**superCard** benefits" with the product name in `brand.indigo` bold and the rest in `gray.800`. Used on card benefits and "Filter by".

## A4. Spacing, shape, elevation

Spacing scale [E]: 4, 8, 12, 16, 20, 24, 32, 40 dp.

| Item | Value | Src |
|---|---|---|
| Screen gutter | 20 dp on home modules, 24 dp on forms/lists | E |
| Card inner padding | 16-20 dp | E |
| Row height (list rows) | 64-72 dp; payment rows 88-104 dp | E |
| Primary button | height about 52-56 dp, radius about 10-12 dp, full width | E |
| Input | height about 48-52 dp, radius about 8-10 dp, 1 px `#D0D5DD`, fill `#F9FAFB` | E (colours S) |
| Cards / tiles | radius 16-20 dp; hero cards 24 dp | E |
| Bottom sheet | top radius about 24 dp, 40 x 4 dp grabber | E |
| Chips and pills | radius 6-8 dp (tags), fully round for status | E |
| Icon tile | 40-44 dp rounded square, radius 10-12 dp | E |
| Avatar tile | 48 dp rounded square (not circular), radius 10 dp | E |
| Bottom tab bar | about 70 dp plus gesture inset, white, 5 items | E |

Elevation: almost flat. White cards on `#F2F4F7` with a very soft low-alpha drop shadow; borders at 1 px `#EAECF0`/`#D0D5DD` do most of the separation [E].

Gradient border: search fields on home and Store use a 2 dp gradient stroke (green-to-lilac-to-pink) around a white field [S visual].

## A5. Iconography and imagery

- UI icons: 24 dp, 1.5-2 px stroke, rounded caps, outline style (home, bell, search, chevron, filter, download, chat bubble, settings).
- Tab bar icons: filled and `brand.indigo` when active, filled `#98A2B3` when inactive. The Store tab uses a "split" wordmark in place of an icon; it turns indigo when active.
- List-row leading icons sit inside a lime rounded-square tile with a dark line icon.
- 3D promo illustrations: megaphone, cash bundle, folder with coin, basket, envelope with cash, super.money cash gun. Soft gradients, lime/pink/indigo.
- Brand marks: super.money rounded-square mark (white diamond-in-square on indigo), UPI and YES Bank footer lockup, RuPay on the card.

## A6. Navigation and information architecture

Bottom tab bar (5): **UPI | Store (splitStore) | Card (superCard) | Loans (superLoans) | History**.

Screens visited, with what they contain:

1. **UPI home**: avatar chip with red dot, lime "Earn ₹700" chip, Rewards gift button, notification bell with count; "Free gift to friends" promo banner; scan card ("Tap to scan", "Get up to 5% cashback", Pay anyone and Check balance buttons); quick tiles (Pay to Mobile Number, Recharges & Bills, Rent/Tuition via Credit Card) with corner tags; BNPL section with Splitstore search and category tiles; "Hottest deals for you" product grid.
2. **Store (splitStore)**: avatar, gradient Earn chip, Orders; hero banner; search; Pay in three / Pay in six / EMI options cards; category grid; Black Friday banner; section bands ("Split in 3 | No Fee", "Pay in 6 | No interest", "EMI: 3,6,9 & 12 months"); Trending Brands cards in pastel fills; Top brands logo grid. Product detail: image carousel, rating pill, badges (No Cost EMI, Flipkart Assured), monthly price, disabled "Out of stock" CTA.
3. **Card (superCard)**: full-bleed indigo header with two card renders, "Get superCard Pro" CTA; white sheet with promo banner, Pro benefits list and standard benefits list; "Lifetime FREE" banner.
4. **Loans (superLoans)**: indigo hero card ("₹15 lakh is reserved for you", three feature chips, social proof); name field; consent checkbox; disabled "Unlock offer now" button. Not filled in.
5. **History**: title, download, search with filter button, "Rewards history" row, month headers with "You have spent..." summary, payment rows (avatar, title, date and time, category chip, amount, "From" bank, cashback chip, "Failed" state). Filter sheet: left nav (Method, Status, Type, Date Range), SBI account checkbox, Clear All / Apply.
6. **Profile**: back and overflow, name, UPI ID with copy and add, "Complete your profile" carousel, bank account tiles with "Check balance" and "Primary" pill plus dashed "Add payment..." tile, Credit centre (My credit score), Settings and help list (UPI options, superBeats, Help and feedback, superAgents, About, App settings, MyUPI).
7. **UPI options**: Manage UPI ID, UPI number, Autopay, Pending collect requests, My UPI queries, Blocked VPAs, De-register UPI ID.
8. **superBeats**: choose payment tone; radio list with gradient play tiles and durations.
9. **Help and feedback**: chat-style category menu (Transactions, UPI Features, superCard, Recharges and Bills, Tuition Fee, Rewards, Digital Gold, Personal Loans, splitStore, Privacy and Data Deletion, Others), "View Tickets".
10. **superAgents**: "Meet your superAgents" cards with waitlist CTA (superGold agent, splitStore agent).
11. **About super.money**: Terms, Privacy policy (and regional language), Grievance Policy. **App settings**: Change app PIN, Logout.
12. **Invite & earn**: "Refer & Earn ₹700" hero, how-it-works table, contact search and list with Invite buttons, sticky "Invite via WhatsApp" plus share button.
13. **Rewards**: Lifetime cashback hero with redeemed and redeemable split, disabled redeem button, "Get extra cashback of ₹6000" strip, More rewards carousel, Cashback history list; plus a "Refer & Earn" promo modal.
14. **Pending Requests (notifications)**: cards with 3-dot menu and lime or text-link actions.
15. **Pay anyone**: gradient headline, "Newly launched" sticker banner, UPI-ID search, Quick links (Self pay, Mobile, UPI ID/no., Bank A/c), Recent and All contacts.
16. **Recharges & Bills**: headline, promo strip, Suggested / Recharges / Education tile grids with "NEW" labels.
17. **Rent/Tuition via credit card**: promo illustration, trust row (RuPay, Mastercard, Visa), benefit list, lime "Proceed to Pay".
18. **Exit sheet**: bottom sheet "Exit? Confirm to Exit App" with outline "Yes" and lime "No".

Deliberately not opened (financial or personal-data actions): Check balance, My credit score, Tap to scan, Proceed to Pay, Unlock offer now, Get superCard Pro, Logout, Change app PIN, Invite buttons.

## A7. Component specifications

**Top bar (home)**: left avatar chip 44 dp square with 12 dp radius, translucent white over the sky gradient, with a 10 dp `danger.badge` dot. Next to it the Earn chip: lime `#B5EF85`, height about 48 dp, radius 14 dp, sparkle icon plus bold dark label. Right side: Rewards (gift icon with pink label) and bell chips, bell carries a 22 dp `danger.badge` circle with white count.

**Primary button**: fill `#B5EF85`, label `#1D2939` SemiBold 16-18 sp, radius about 10-12 dp, no border, full width. Pressed and disabled states: disabled is `#EAECF0` fill with `#98A2B3` label (seen on "Unlock offer now", "Min ₹10.0 to redeem", "Out of stock").

**Brand button (card tab)**: fill `#2F07A3`, 1 px `#4C36E4` border, white label, radius about 10 dp.

**Outline button**: white fill, 1 px `#D0D5DD`, `#1D2939` label (Yes, Invite, Clear All).

**Secondary button on indigo card**: translucent white 12-16 percent fill, 1 px lighter stroke, white label (Pay anyone, Check balance).

**Text link**: `#4D43FE`, SemiBold, often followed by a north-east arrow icon.

**Input**: label above in `#1D2939` 14 sp; field `#F9FAFB`, 1 px `#D0D5DD`, radius about 8-10 dp, placeholder `#98A2B3`, trailing edit icon. Search fields on shopping screens use white fill with a gradient stroke.

**Checkbox**: 22 dp, 1 px `#D0D5DD`, radius 4 dp; consent copy in `#475467` with "Show more" link in indigo.

**Quick-action tile**: white, radius 16 dp, icon top-left, corner tag top-right (pink `Cashback`, lavender `#EBEFFF` "Zero fee" and "Fee 0.99%"), 2-line bold label.

**Product card**: white, radius 16 dp; image; rating row with lime star and review count; price "₹300/m" bold; lime "60% OFF" pill (`#B5EF85` at about 40 percent over white); brand in uppercase gray; title in 2 lines; strike-through MRP in gray. "BUY AT ₹99" badge in lime on the image corner.

**Category tile**: 72 dp rounded square in pale indigo (`#E4E8FF` area) with product cut-out, caption under in 13 sp.

**Section band**: full-width 48 dp pill with gradient tint (lavender, cyan, or lilac) and a 20 sp medium title ("Split in 3 | No Fee").

**Payment row**: 48 dp avatar tile, title 17 sp SemiBold, date line gray, category chip (white, 1 px border, 14 dp icon plus 14 sp text), amount right aligned bold, second right line "From [bank glyph]", cashback chip (note icon plus amount in `#6CBD20`). Status: credited uses `success`, failed uses `danger` text.

**Month header**: white band, 22 sp SemiBold month, summary line with spent amount in indigo bold, 36 dp black rounded button with arrow at right.

**List row (settings)**: 56-64 dp, 44 dp lime icon tile left, 17 sp label, chevron right in `#475467`.

**Bank tile**: 160 x 120 dp card, `#4D43FE` fill, white 40 dp rounded square with bank glyph, label "Check balance" white bold, mint "Primary" pill (`#D1FADF`-like fill, `#039855` text). Adjacent dashed-border add tile.

**Bottom sheet**: white, 24 dp top radius, grabber, title in `brand.indigo` bold 24 sp, body gray, two equal buttons (outline left, lime right).

**Promo modal**: centered 3D hero illustration overflowing the card top, pink "Live now" pill, 2-line headline with second line in indigo, step chips (₹10 / ₹20 / ₹30 / ₹40), lime CTA, small T&C, circular close button at top-right above the card.

**Benefit list row**: 40 dp pale tile with 3D icon, bold 18 sp title, gray 15 sp subtitle; card has header row ("superCard benefits / Flat 1% on all spends") separated by a 1 px divider.

**Hero stat card (Loans / Rewards)**: indigo gradient, 28 dp radius, subtle noise texture, centered illustration, 18 sp light caption, 48 sp bold numeral, glass strip with 3 feature columns.

**Tab bar**: white, 5 equal items, icon 28 dp above 14 sp label.

**Notification card**: white, radius 16 dp, 44 dp icon tile, 17 sp title, gray body, 3-dot overflow at top-right, action either lime button or indigo text link with arrow.

## A8. Copy and tone

Short, benefit-first, rupee amounts and percentages everywhere ("Get up to 5% cashback!", "Fee 0.99%", "Zero fee"). Title case for tabs, sentence case for body. Product names are camel-cased brand tokens: superCard, superLoans, superBeats, superAgents, splitStore (lowercase first letter, capital second word). Legal footers show "UPI | YES BANK".

## A9. Design tokens (copy-paste)

```json
{
  "color": {
    "brand": {
      "indigo": "#4D43FE",
      "indigoHeroTop": "#4036E4",
      "indigoHeroBottom": "#6048E9",
      "indigoScan": "#514BFC",
      "indigoScanLight": "#6F68FD",
      "indigoDeep": "#1C06AB",
      "indigoDeepBottom": "#6551F5",
      "indigoCta": "#2F07A3",
      "indigoCtaBorder": "#4C36E4",
      "violetChip": "#7C40F1",
      "lime": "#B5EF85",
      "limeTile": "#9BD869"
    },
    "semantic": {
      "success": "#039855",
      "cashbackChip": "#6CBD20",
      "danger": "#DC1001",
      "badge": "#FA2617"
    },
    "gray": {
      "50": "#F9FAFB", "100": "#F2F4F7", "200": "#EAECF0", "300": "#D0D5DD",
      "400": "#98A2B3", "600": "#475467", "800": "#1D2939"
    },
    "surface": "#FFFFFF",
    "inkDark": "#12131C",
    "homeSkyTop": "#86ADFC",
    "homeSkyBottom": "#FEEDE3",
    "bnplLavender": "#DBDAFF",
    "avatar": { "blue": ["#D1E9FF", "#194185"], "pink": ["#FFE5FC", "#730076"] }
  },
  "font": { "family": "Anek Latin", "fallback": "Roboto", "weights": [400, 500, 600, 700] },
  "radius_dp": { "tag": 6, "input": 10, "button": 12, "card": 16, "hero": 24, "sheet": 24 },
  "space_dp": [4, 8, 12, 16, 20, 24, 32, 40],
  "tabBar": { "items": ["UPI", "Store", "Card", "Loans", "History"], "activeColor": "#4D43FE", "inactiveColor": "#98A2B3" }
}
```

---

# PART B: supermoney.in website

Source: live computed styles, the public CSS bundle (`assets/index.adea043a.css`) and the JS theme object. All values [S] unless marked.

## B1. Stack

Vue 3 + Vuetify 3 on the Vuexy admin template, Vite. The page loads a runtime theme with Vuexy defaults, then overrides in brand CSS. Routes in the bundle: `/`, `/login`, `/media`, `/mediam`, `/mobile`, `/regulatory`, `/regulatorym`, `/second-page`. Main nav: Home, About Us, Products, Contact Us, Career, Regulatory, Media, Supermoney App, "Become a Partner" CTA.

## B2. Colour

| Token | Hex | Used for |
|---|---|---|
| `primary.cta` | `#5927E7` | Hero and section buttons, section headings ("We will handle finances", "FAQs"), footer fill |
| `primary.deep` | `#4328AE` | Active nav, "Become a Partner" button, `.text-primary` |
| `text.navy` | `#423F6F` | Body and heading text, nav, dark panels |
| `text.body-muted` | `rgba(51,48,60,0.68)` | Paragraph text |
| `text.ink` | `#4B465C` | Form labels |
| `accent.green` | `#97C93E` | Highlight text |
| `accent.link` | `#7367F0` | Vuexy theme primary (LinkedIn links, Swiper theme) |
| `tint.1` | `#F3EFFF` | Light violet panels |
| `tint.2` | `#EBE5FD` | Light violet panels |
| `tint.3` | `#DFDAF3` | Borders and chips |
| `page.bg` | `#F8F7FA` | Page canvas |
| `white` | `#FFFFFF` | Cards, text on violet |
| Theme: success / info / warning / error | `#28C76F` / `#00CFE8` / `#FF9F43` / `#EA5455` | Vuexy defaults (present, not seen on the page) |
| Secondary | `#A8AAAE` | Vuexy default |

Dark theme (Vuexy, defined but not used on the public page): background `#25293C`, surface `#2F3349`, on-surface `#E4E6F4`.

Grey ramp (light): `#FAFAFA #F5F5F5 #EEEEEE #E0E0E0 #BDBDBD #9E9E9E #757575`.

## B3. Typography

Family: **Mulish** (variable, 200-1000) from Google Fonts; "Public Sans" is also loaded as a Vuexy default but was not applied to rendered text.

| Role | Size / weight / line height | Colour |
|---|---|---|
| Stat numeral ("500+") | 119.6 px / 900 / 179 px | `#423F6F` |
| Display ("FAQs") | 56 px / 900 / 56 px | `#5927E7` |
| Section heading ("Merchant Loan", "We will handle finances") | 37.2 px / 900 / 40.9 px | `#423F6F` / `#5927E7` |
| Heading on dark ("Our Founding Team") | 37.2 px / 700 | white |
| Sub-heading ("Benefits of ...") | 26.6 px / 900 / 29.2 px | `#423F6F` |
| Stat label ("Partners") | 26.6 px / 700 / 39.9 px | `#5927E7` |
| Name | 21.3 px / 600 | white |
| Body strong | 15.9 px / 600 / 20.7 px | `#423F6F` |
| Body | 16 px / 400 / 24 px | `rgba(51,48,60,0.68)` |
| Nav item | 16 px / 600, capitalised | `#423F6F`, active `#4328AE` |
| Button | 14 px / 600, capitalised | white or `#5927E7` |
| Small / caption | 11.96 px / 400-600 / 17.9 px | `#423F6F` |
| Form label | 13 px / 400 / 19.5 px | `#4B465C` |

Scale ratio is about 1.33 (fluid, rem-scaled): 12, 16, 21, 26.6, 37, 56, 120.

## B4. Shape, spacing, elevation

- Radius: 6 px on buttons, inputs, cards; 50% on avatar circles.
- Shadow (single token): `rgba(51,48,60,.03) 0 3px 5px 2px, rgba(51,48,60,.02) 0 5px 3px 0, rgba(51,48,60,.01) 0 1px 4px 2px`.
- Layout: Vuetify 12-column grid. Container rows use `px-12 py-6` (48 px x 24 px), section gaps `my-20`.
- Button: height 38 px, horizontal padding 20 px, elevated with the shadow token above.
- Vuetify density tokens: field border 2 px, chip height 44 px, selection control 28 px, tabs height 42 px.
- State overlays (Vuetify): hover 0.04, focus 0.12, selected 0.08, pressed 0.16, disabled 0.38, border 0.12.

## B5. Components

| Component | Spec |
|---|---|
| Nav | Horizontal slide-group of text buttons, 38 px high, 0 radius, active item `#4328AE` with 2 px underline slider; logo left (violet diamond mark and "SUPERMONEY" wordmark); "Become a Partner" filled `#4328AE` right |
| Primary button | `#5927E7` fill, white 14 px/600 label, 6 px radius, 38 px high, elevated |
| Ghost button | Transparent, `#5927E7` label ("Learn More") |
| Hero | Full-bleed photo with violet overlay, left-aligned white headline "Boost Profits, Grow Business", sub-copy, "Get Started" button |
| Stat block | Huge 900-weight numeral (500+ Partners, 50+ Anchors, 30K+ Customers) with violet label and one-line descriptor |
| Product cards | Violet or white panels with right-aligned product illustrations (Supply Chain Finance, Working Capital Term Loan, Working Capital Demand Loan, Merchant Loan), "Learn More" and "Apply Now" |
| Testimonial | White text on violet band, name 12 px/600, role 12 px/200 |
| Team | White text on violet, 21 px name, 13 px role |
| Contact form | Outlined Vuetify fields (2 px border), 13 px label, violet "Send" button |
| Footer | `#5927E7` fill; columns Business Address, Nodal Officer, Company, Support, Supermoney App (Google Play badge); copyright "GetClarity Fintech Services Pvt. Ltd." |
| Loader | White screen, centred logo, 3-ring spinner |

## B6. Tokens (copy-paste)

```css
:root {
  --sm-primary: #5927E7;
  --sm-primary-deep: #4328AE;
  --sm-ink: #423F6F;
  --sm-text: rgba(51, 48, 60, 0.68);
  --sm-label: #4B465C;
  --sm-green: #97C93E;
  --sm-link: #7367F0;
  --sm-tint-1: #F3EFFF;
  --sm-tint-2: #EBE5FD;
  --sm-tint-3: #DFDAF3;
  --sm-bg: #F8F7FA;
  --sm-radius: 6px;
  --sm-shadow: 0 3px 5px 2px rgba(51,48,60,.03), 0 5px 3px 0 rgba(51,48,60,.02), 0 1px 4px 2px rgba(51,48,60,.01);
  --sm-font: "Mulish", sans-serif;
}
```

---

# Known gaps

1. App sizes and radii (A4 and A7) are estimates from screenshots. Exact `dp` values need the Figma file or the app's decoded bundle.
2. App JS bundle not decoded; no source-level token file recovered.
3. Money-moving, identity, and consent screens were not entered (listed in A6).
4. Dark mode, animation timing, haptics, and the splash/onboarding/login screens were not captured: the phone was already logged in.
5. Relationship between supermoney.in and the super.money app is unverified.
