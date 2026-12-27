# Newvision Display

Twelve styles built on Roboto and renamed. The letterforms, metrics, spacing
and kerning are Roboto's, so text reads exactly as Roboto reads; Newvision's
own marks and wordmark are added as outline glyphs. Latin only.

| Style | Weight | TTF | WOFF2 |
| --- | --- | --- | --- |
| Thin | 100 | `fonts/NewvisionDisplay-Thin.ttf` | `fonts/NewvisionDisplay-Thin.woff2` |
| Thin Italic | 100 | `fonts/NewvisionDisplay-ThinItalic.ttf` | `fonts/NewvisionDisplay-ThinItalic.woff2` |
| Light | 300 | `fonts/NewvisionDisplay-Light.ttf` | `fonts/NewvisionDisplay-Light.woff2` |
| Light Italic | 300 | `fonts/NewvisionDisplay-LightItalic.ttf` | `fonts/NewvisionDisplay-LightItalic.woff2` |
| Regular | 400 | `fonts/NewvisionDisplay-Regular.ttf` | `fonts/NewvisionDisplay-Regular.woff2` |
| Italic | 400 | `fonts/NewvisionDisplay-Italic.ttf` | `fonts/NewvisionDisplay-Italic.woff2` |
| Medium | 500 | `fonts/NewvisionDisplay-Medium.ttf` | `fonts/NewvisionDisplay-Medium.woff2` |
| Medium Italic | 500 | `fonts/NewvisionDisplay-MediumItalic.ttf` | `fonts/NewvisionDisplay-MediumItalic.woff2` |
| Bold | 700 | `fonts/NewvisionDisplay-Bold.ttf` | `fonts/NewvisionDisplay-Bold.woff2` |
| Bold Italic | 700 | `fonts/NewvisionDisplay-BoldItalic.ttf` | `fonts/NewvisionDisplay-BoldItalic.woff2` |
| Black | 900 | `fonts/NewvisionDisplay-Black.ttf` | `fonts/NewvisionDisplay-Black.woff2` |
| Black Italic | 900 | `fonts/NewvisionDisplay-BlackItalic.ttf` | `fonts/NewvisionDisplay-BlackItalic.woff2` |

Family naming follows the usual pattern for a family this size: Regular,
Italic, Bold and Bold Italic live under "Newvision Display", and each of the
other weights is its own RIBBI family ("Newvision Display Thin",
"Newvision Display Light", "Newvision Display Medium",
"Newvision Display Black") with Regular and Italic members. The typographic
family name (name ID 16) is "Newvision Display" for all twelve.

## Metrics (Roboto's, unchanged)

Units per em 2048, cap height 1456, x-height 1082, ascender 1900,
descender -500. Vertical metrics, kerning (GPOS) and hinting preserved.

## Coverage — Latin only

Basic Latin, Latin-1 Supplement, Latin Extended-A, Latin Extended-B, IPA
extensions, Latin Extended Additional (Vietnamese, 90 glyphs), Latin
Extended-C and Extended-D, combining diacritics, General Punctuation,
currency, letterlike symbols, number forms, math operators and the f-ligatures.
537 mapped characters per style. Greek and Cyrillic are not in these fonts.

## Newvision glyphs

| Key | Glyph |
| --- | --- |
| `U+E000` | Newvision "2 Men" mark (1995), traced from the site artwork |
| `U+E001` | STTAP seal, built from the site's own SVG |
| type `NEWVISION` or `NEW VISION` | NEWVISION wordmark lockup (rule and mark included) |
| type `STTAP` | STTAP lockup in the seal's own letterforms |

Both ligatures fire through the standard `liga` feature.

## Installing

- **Windows:** select the fonts, right-click, *Install* (or *Install for all users*).
- **macOS:** double-click a `.ttf` and choose *Install Font* in Font Book.
- **Linux:** copy the `.ttf` files into `~/.local/share/fonts/` and run `fc-cache -f`.
- **Web:** link the `.woff2` files with `@font-face` and use
  `font-family: "Newvision Display";` plus `font-weight` 100/300/400/500/700/900
  and `font-style: italic` for the italics. For the extended weights declare the
  RIBBI family name as listed above, or use `font-weight` with the typographic
  family name in an app that reads name ID 16.

Typing the marks: `U+E000` and `U+E001` are in the Private Use Area, so insert
them from a glyph panel or with the character code. `NEWVISION`, `NEW VISION`
and `STTAP` need ligatures on (the default in most apps).

## What is in this package

- `fonts/` — twelve TTF and twelve WOFF2
- `specimen/NewvisionDisplay-specimen.pdf` — A4 specimen: the twelve styles, the full character set, text at 10/12/14/16/24, the marks and ligatures, the licence line
- `specimen/twelve-styles-14px.png` — every weight with the same paragraph at 14 px
- `svg/` — one vector sheet per style with every glyph as its own path, labelled with its character, plus separate SVGs for the 2 Men mark, the STTAP seal, the NEWVISION wordmark and the STTAP lockup

## Licence

Apache License, Version 2.0 — see `LICENSE`. Attribution and the list of
changes are in `NOTICE`. Roboto is copyright 2011 The Roboto Project Authors;
Newvision Display is a modified version of that work, renamed, with
Newvision's marks added and the non-Latin scripts removed.
