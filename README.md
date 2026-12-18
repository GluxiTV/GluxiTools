<img src="logo.svg" width="48" alt="">

# GluxiTools

Eight browser tools for everyday file and text tasks. The interface is in German. Files stay in your browser. No sign-in, build step, external CDN or analytics.

[Deutsch](README.de.md) · [Mobile preview](mobile.png) · [Contributing](CONTRIBUTING.md) · [Report a bug](https://github.com/GluxiTV/GluxiTools/issues/new)

![List cleanup in GluxiTools with six example lines and three results](preview.png)

## Try it offline

1. Download the [source ZIP](https://github.com/GluxiTV/GluxiTools/archive/refs/heads/main.zip) and extract the entire folder.
2. Open `index.html` in a modern browser. Keep the JavaScript and CSS files beside it.
3. Choose **Listen → Beispiel laden**, enable **Gross-/Kleinschreibung ignorieren** and **A–Z sortieren**. You should see Basel, Bern and Zürich.

Switching tools clears your current work. Save your results first. For sensitive data, use your own trusted copy offline. The hosted page loads static assets from GitHub.

## Tools and limits

| Tab | What you can do |
| --- | --- |
| Listen | Trim, deduplicate and sort lines. Keep the first spelling. |
| PDF | Combine files or extract pages like `1,3-5` from each input. Up to 50 MB and 2,000 output pages. Use ordinary, unencrypted PDFs. Forms, signatures and bookmarks are not preserved. |
| Bilder | Resize PNG, WebP or JPEG. JPEG uses a white background. Still images only, up to 25 MB. |
| Tabellen | Edit a small UTF-8 CSV or the first sheet of an XLSX file. Export text values. Formulas, formatting and extra sheets are discarded. CSV export prefixes formula-like values with an apostrophe. |
| QR-Code | Encode up to 1,500 UTF-8 bytes and save a PNG. |
| JSON | Validate, indent or compact JSON while retaining number literals. |
| Passwort | Generate 16–128 characters with Web Crypto. The result is visible on screen. |
| Vergleich | Compare two texts line by line, up to 1,500 lines each. |

Tables support up to 2 MB, 500 rows, 50 columns and 5,000 cells. Multiline cells are unsupported. Keep the originals and check exports before use.

## Development

Run `node test.cjs` with Node.js 22 or newer. See [CONTRIBUTING.md](CONTRIBUTING.md) for browser checks. The project is in early development. Feedback with small, invented examples is welcome.

[MIT](LICENSE) · [Third-party libraries and licences](THIRD_PARTY.txt)
