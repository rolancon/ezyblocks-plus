# EzyBlocks Plus

**EzyBlocks Plus** is [EzyCode](https://ezycode.tech)'s Snap!-based blocks editor for kids aged 12–16, bridging from Scratch-style blocks to first-class functions, expressions, data types, and lists in the EzyCode Snap! workbooks.

- Live editor: <https://ezycode.tech/blocks/plus/>
- Languages included in EzyBlocks Plus: **English (`en`)** and **Español (Latinoamérica) (`es-latam`)** (100% translated, 1,461 / 1,461 strings).
  *(For other languages, EzyCode workbooks link directly to upstream [Snap!](https://snap.berkeley.edu/).)*

## License & Upstream Attribution

EzyBlocks Plus is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)** — see [`LICENSE`](LICENSE). All upstream copyright and license notices are preserved intact.

EzyBlocks Plus is a derivative work of **Snap! Build Your Own Blocks** (<https://snap.berkeley.edu>, upstream commit `fd850d3`), Copyright © 2008–2026 Jens Mönig and Brian Harvey, developed by the University of California, Berkeley and SAP.

**Non-affiliation notice:** EzyBlocks Plus and EzyCode are independent projects by EzyCode (<https://ezycode.tech>). They are **not affiliated with, endorsed by, or sponsored by the University of California, Berkeley, SAP, or the Snap! team**.

See also [`EZYBLOCKS-PLUS-NOTICE.md`](EZYBLOCKS-PLUS-NOTICE.md).

## Modifications from Upstream Snap!

- **Latin American Spanish (`es-latam`):** Added complete 100% Latin American Spanish translation (`locale/lang-es-latam.js`, 1,461/1,461 strings), generated reproducibly by `scripts/build-es-latam.js` and verified by `scripts/verify-es-latam.js`.
- **Focused language set:** Restricted the Language menu, `src/locale.js`, `locale/`, and `sw.js` to **English** and **Español (Latinoamérica)** (`es-latam`).
- **URL language selection:** Added `?lang=` query parameter support (including `es-latam` / `es_latam` / `es-419` / `es_419` normalization) in `src/gui.js` directly on `index.html` (serving the app at `/` with no `snap.html`).
- **EzyBlocks Plus branding:** Added EzyCode favicon (`img/ezycode-favicon.svg`), canvas-drawn EzyBlocks Plus wordmark, and About dialog with AGPL-3.0 attribution and non-affiliation notice.
- **Privacy:** Removed the third-party Matomo analytics snippet from `index.html`.

## Local Development & Verification

```bash
# Verify JS syntax and es-latam translation completeness (1,461/1,461)
node scripts/verify-es-latam.js

# Serve locally
python3 -m http.server 8080
# Open http://localhost:8080/ or http://localhost:8080/?lang=es-latam
```

To regenerate `locale/lang-es-latam.js` from an upstream Snap! `locale/lang-es.js`:

```bash
node scripts/build-es-latam.js /path/to/upstream-snap/locale/lang-es.js
```

## Contributors

- [rolancon](https://github.com/rolancon)
- Grok Bot
