#!/usr/bin/env python3
"""
Reproducible EzyBlocks Plus patch script for upstream Snap! (AGPLv3).
Applies:
  1. EzyCode favicon & EzyBlocks Plus branding (snap.html, index.html, manifest.json)
  2. Removal of third-party Matomo analytics from snap.html
  3. Registration of Latin American Spanish (es-latam) in src/locale.js
  4. ?lang= URL query parameter support + es-latam/es-419 normalization in src/gui.js
  5. Crisp canvas-drawn EzyBlocks Plus logo and AGPLv3 + non-affiliation About dialog in src/gui.js
  6. EZYBLOCKS-PLUS-NOTICE.md
"""
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FAVICON_SRC = Path("/workspace/ezyblocks/repo-ezyblocks/ezyblocks/assets/fav-h.svg")

# 1. Favicon
if FAVICON_SRC.exists():
    shutil.copy2(FAVICON_SRC, ROOT / "img" / "ezycode-favicon.svg")
    print("[1/6] Copied EzyCode favicon to img/ezycode-favicon.svg")

# 2. index.html (preserve ?lang=... query string + hash)
index_html = """<!DOCTYPE html>
<html>
  <head>
    <script>
    if (window.location) {
      window.location = 'snap.html' + window.location.search + window.location.hash;
    }
    </script>
    <meta HTTP-EQUIV="REFRESH" content="0.2; url=snap.html">
    <title>Redirecting to EzyBlocks Plus</title>
  </head>
  <body>
    <p>If you are not automatically redirected to EzyBlocks Plus,
      <a href="snap.html">please click here.</a></p>
  </body>
</html>
"""
(ROOT / "index.html").write_text(index_html, encoding="utf-8")
print("[2/6] Updated index.html (preserves ?lang= query string)")

# 3. snap.html (title, favicon, strip Matomo tracker)
snap_path = ROOT / "snap.html"
snap_html = snap_path.read_text(encoding="utf-8")
snap_html = snap_html.replace(
    "<title>Snap! Build Your Own Blocks</title>",
    "<title>EzyBlocks Plus — Build Your Own Blocks</title>",
)
snap_html = snap_html.replace(
    '<link rel="icon" href="src/favicon.ico" type="image/x-icon">',
    '<link rel="icon" href="img/ezycode-favicon.svg" type="image/svg+xml">',
)
snap_html = snap_html.replace(
    '<meta name="mobile-web-app-title" content="Snap!">',
    '<meta name="mobile-web-app-title" content="EzyBlocks Plus">',
)
snap_html = re.sub(
    r"\n\s*// This is a locally managed Matomo instance\.[\s\S]*?\}\)\(\);\s*\n",
    "\n",
    snap_html,
)
snap_path.write_text(snap_html, encoding="utf-8")
print("[3/6] Updated snap.html (title, favicon, stripped third-party Matomo)")

# 4. manifest.json
manifest_path = ROOT / "manifest.json"
manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
manifest["name"] = "EzyBlocks Plus"
manifest["short_name"] = "EzyBlocks Plus"
manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
print("[4/6] Updated manifest.json")

# 5. src/locale.js — register es-latam
locale_path = ROOT / "src" / "locale.js"
locale_js = locale_path.read_text(encoding="utf-8")
es_latam_block = """SnapTranslator.dict['es-latam'] = {
    'language_name':
        'Espa\\u00F1ol (Latinoam\\u00E9rica)',
    'language_translator':
        'EzyCode (derived from Snap! Espa\\u00F1ol)',
    'translator_e-mail':
        'contact@ezycode.tech',
    'last_changed':
        '2026-12-22'
};

"""
if "SnapTranslator.dict['es-latam']" not in locale_js:
    marker = "SnapTranslator.dict.es = {"
    assert marker in locale_js, "Could not find SnapTranslator.dict.es in src/locale.js"
    locale_js = locale_js.replace(marker, es_latam_block + marker, 1)
    locale_path.write_text(locale_js, encoding="utf-8")
print("[5/6] Registered es-latam in src/locale.js")

# 6. src/gui.js — ?lang= support, es-latam normalization, EzyBlocks Plus logo & About dialog
gui_path = ROOT / "src" / "gui.js"
gui_js = gui_path.read_text(encoding="utf-8")

old_launcher = """    function launcherLangSetting() {
        var langSetting = null;
        if (location.hash.substr(0, 6) === '#lang:') {
            if (location.hash.charAt(8) === '_') {
                langSetting = location.hash.slice(6,11);
            } else {
                langSetting = location.hash.slice(6,8);
            }
        }
        // lang-flag wins lang-anchor setting
        langSetting = myself.cloud.parseDict(location.hash).lang || langSetting;
        return langSetting;
    }"""

new_launcher = """    function normalizeLangCode(code) {
        if (!code || typeof code !== 'string') { return null; }
        var cleaned = code.trim();
        var lower = cleaned.toLowerCase();
        if (lower === 'es-latam' || lower === 'es_latam' || lower === 'es-419' || lower === 'es_419') {
            return 'es-latam';
        }
        return cleaned;
    }

    function launcherLangSetting() {
        var langSetting = null,
            searchParams,
            hashMatch;
        if (typeof URLSearchParams !== 'undefined' && location.search) {
            searchParams = new URLSearchParams(location.search);
            if (searchParams.get('lang')) {
                langSetting = normalizeLangCode(searchParams.get('lang'));
            }
        }
        if (!langSetting && location.hash.substr(0, 6) === '#lang:') {
            hashMatch = location.hash.substr(6).match(/^[A-Za-z0-9_-]+/);
            if (hashMatch) {
                langSetting = normalizeLangCode(hashMatch[0]);
            }
        }
        // lang-flag in hash wins over anchor if explicitly provided
        langSetting = normalizeLangCode(myself.cloud.parseDict(location.hash).lang) || langSetting;
        return langSetting;
    }"""

assert old_launcher in gui_js, "Could not find launcherLangSetting() in src/gui.js"
gui_js = gui_js.replace(old_launcher, new_launcher, 1)

old_setlang = """    if (!(lang in SnapTranslator.dict)) {
        if (lang.includes('_') && lang.split('_')[0] in SnapTranslator.dict) {
            lang = lang.split('_')[0];
        } else {
            lang = 'en';
        }
    }"""

new_setlang = """    if (typeof lang === 'string') {
        var lowerLang = lang.toLowerCase();
        if (lowerLang === 'es-latam' || lowerLang === 'es_latam' || lowerLang === 'es-419' || lowerLang === 'es_419') {
            lang = 'es-latam';
        }
    }
    if (!(lang in SnapTranslator.dict)) {
        if (lang.includes('_') && lang.split('_')[0] in SnapTranslator.dict) {
            lang = lang.split('_')[0];
        } else if (lang.includes('-') && lang.split('-')[0] in SnapTranslator.dict) {
            lang = lang.split('-')[0];
        } else {
            lang = 'en';
        }
    }"""

assert old_setlang in gui_js, "Could not find setLanguage fallback in src/gui.js"
gui_js = gui_js.replace(old_setlang, new_setlang, 1)

old_logo_render = """    this.logo.render = function (ctx) {
        var gradient = ctx.createLinearGradient(
                0,
                0,
                this.width(),
                0
            );
        gradient.addColorStop(0, 'black');
        gradient.addColorStop(0.5, myself.frameColor.toString());
        ctx.fillStyle = MorphicPreferences.isFlat ||
                IDE_Morph.prototype.isBright ?
            myself.frameColor.toString() : gradient;
        ctx.fillRect(0, 0, this.width(), this.height());
        if (this.cachedTexture) {
            this.renderCachedTexture(ctx);
        } else if (this.texture) {
            this.renderTexture(this.texture, ctx);
        }
    };"""

new_logo_render = """    this.logo.render = function (ctx) {
        var isLight = IDE_Morph.prototype.isBright,
            bg = myself.frameColor.toString();
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, this.width(), this.height());
        // Crisp canvas-drawn EzyBlocks Plus wordmark (never taints world canvas)
        ctx.save();
        ctx.textBaseline = 'middle';
        var cy = Math.round(this.height() / 2) + 0.5;
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(6, 4, 38, 20, 4);
        } else {
            ctx.rect(6, 4, 38, 20);
        }
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('Ezy', 12, cy);
        ctx.fillStyle = isLight ? '#0f172a' : '#f8fafc';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('Blocks', 49, cy);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('Plus', 96, cy);
        ctx.restore();
    };"""

assert old_logo_render in gui_js, "Could not find this.logo.render in src/gui.js"
gui_js = gui_js.replace(old_logo_render, new_logo_render, 1)

old_about = """    aboutTxt = 'Snap! ' + SnapVersion + '\\nBuild Your Own Blocks\\n\\n'
        + 'Copyright \\u24B8 2008-2026 Jens M\\u00F6nig and '
        + 'Brian Harvey\\n'
        + 'jens@moenig.org, bh@cs.berkeley.edu\\n\\n'
        + '        Snap! is developed by the University of California, '
        + 'Berkeley and SAP        \\n'
        + 'with support from the National Science Foundation (NSF),\\n'
        + 'MIOsoft and YC Research.\\n'
        + 'The design of Snap! is influenced and inspired by Scratch,\\n'
        + 'from the Lifelong Kindergarten group at the MIT Media Lab\\n\\n'

        + 'for more information see https://snap.berkeley.edu';"""

new_about = """    aboutTxt = 'EzyBlocks Plus (based on Snap! ' + SnapVersion + ')\\n'
        + 'by EzyCode — https://ezycode.tech\\n\\n'
        + 'Non-affiliation: EzyBlocks Plus and EzyCode are independent projects\\n'
        + 'and are NOT affiliated with, endorsed by, or sponsored by\\n'
        + 'UC Berkeley, SAP, or the Snap! team.\\n\\n'
        + 'Upstream Snap! Build Your Own Blocks:\\n'
        + 'Copyright \\u24B8 2008-2026 Jens M\\u00F6nig and Brian Harvey\\n'
        + 'jens@moenig.org, bh@cs.berkeley.edu\\n'
        + 'Developed by the University of California, Berkeley and SAP.\\n'
        + 'Licensed under GNU Affero General Public License v3.0 (AGPLv3).\\n'
        + 'Upstream project: https://snap.berkeley.edu';"""

assert old_about in gui_js, "Could not find aboutTxt in src/gui.js"
gui_js = gui_js.replace(old_about, new_about, 1)

gui_path.write_text(gui_js, encoding="utf-8")
print("[6/6] Patched src/gui.js (?lang= support, es-latam normalization, EzyBlocks Plus logo & About)")

notice = """# EzyBlocks Plus — License & Attribution Notice

**EzyBlocks Plus** is EzyCode's Snap!-based blocks editor (<https://ezycode.tech>), bridging from EzyBlocks Beginner (Scratch-based) to first-class functions and lists.

## License

EzyBlocks Plus is licensed under the **GNU Affero General Public License v3.0** (AGPL-3.0), the same license as upstream Snap! (LICENSE). All upstream copyright and license notices are preserved intact.

## Upstream Attribution & Non-affiliation

EzyBlocks Plus is a modified version of **Snap! Build Your Own Blocks** (<https://snap.berkeley.edu>), Copyright © 2008–2026 Jens Mönig and Brian Harvey, developed by the University of California, Berkeley and SAP.

EzyBlocks Plus and EzyCode are independent projects by EzyCode (<https://ezycode.tech>). They are **not affiliated with, endorsed by, or sponsored by the University of California, Berkeley, SAP, or the Snap! team**.

## Modifications

- Added complete Latin American Spanish (es-latam) translation (locale/lang-es-latam.js, generated by ezyblocks/build-es-latam.js) and registered it in src/locale.js.
- Added ?lang= URL query parameter support (including es-latam / es-419 normalization) and preserved query strings on redirect in index.html.
- Added EzyBlocks Plus branding (favicon, canvas-drawn wordmark, and About dialog with AGPLv3 attribution and non-affiliation notice).
- Removed third-party Matomo analytics script from snap.html.
"""
(ROOT / "EZYBLOCKS-PLUS-NOTICE.md").write_text(notice, encoding="utf-8")
print("[done] Wrote EZYBLOCKS-PLUS-NOTICE.md")
