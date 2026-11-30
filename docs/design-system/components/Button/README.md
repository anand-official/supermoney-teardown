The only five button looks in the app: `primary` (lime), `brand` (deep indigo), `outline`, `disabled`, and `glass` for a translucent button sitting on an indigo card.

- Give a screen exactly one `primary` button. If two actions are both needed, pair `primary` with `outline`, never two `primary` buttons.
- Use `brand` only for the single highest-commitment action it already has in the app ("Get superCard Pro"); don't reach for it as a second primary.
- `disabled` sets both the fill and the label from tokens — don't lower opacity on an enabled button to fake this state.
- `glass` only ever sits on an indigo gradient background (`sm-btn-on-indigo` or any surface using `indigo-hero-top`/`indigo-hero-bottom`); on a white or gray-100 canvas it has no contrast.
- Label sets from the `button` type style (16px/600, capitalised). Height is a fixed 56px with `radius-sm` corners; don't vary button height within one screen.
