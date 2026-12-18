# Contributing

Questions, bug reports and small pull requests are welcome in German or English. Use synthetic examples only. Never attach sensitive files, real passwords or personal information.

1. Open an issue with the tool name, browser version, steps, expected behaviour and actual behaviour.
2. Fork the project and make a focused change on a branch. Keep file processing local. Avoid remote dependencies or telemetry.
3. Run `node --check app.js` and `node test.cjs`. Add a regression case to `test.cjs` when changing core logic.
4. Open `index.html` locally and check the affected tool at desktop and narrow widths. Test a valid input, a bad input, reset and any export. Check that the browser makes no external requests with local files.
5. Explain the change, checks and remaining limitations in your pull request. Update both language guides if behaviour changes.

## Optional browser checks

Install Playwright Core 1.56.1 in a disposable working copy with `npm install --no-save --ignore-scripts playwright-core@1.56.1`. With Edge installed run `node browser-test.cjs`. The test uses synthetic inputs and an isolated headless browser.

## Release checklist

Run the checks, review dependency licences, update the displayed version and documentation, then tag the tested commit. Include known limitations in the release notes. Verify the published page after deployment.
