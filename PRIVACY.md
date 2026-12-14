# Privacy policy

Page Timestamp Finder finds the published and last-modified dates of the page you are viewing. It has no backend, no accounts, no analytics and no third-party services.

## What it reads

Only when you click the extension icon, on the current tab only:

- Page meta tags, JSON-LD and microdata, visible dates (`<time>` elements and date text), the page URL, and Unix timestamps in the page.
- The page's `Last-Modified` HTTP header. The extension requests the current page's own URL with a `HEAD` request, the same request your browser makes to that site. Nothing is sent anywhere else.

All of this is processed locally in your browser, shown to you in an overlay, and discarded. It is not stored or transmitted.

## What it stores

Your date and time format choice (from the options page), in Chrome extension storage (`chrome.storage.sync`). Chrome may sync this setting across your signed-in browsers through your Google account. The extension itself sends it nowhere.

## What it does not do

No tracking, no analytics, no ads, no sale or sharing of data, no remote code, no network calls to the developer or any third party.

## Permissions

See the Permissions section in the [README](README.md#permissions).

## Contact

Questions: open an issue at https://github.com/BrandonML/page-timestamp-finder-chrome-extension/issues. Security reports: see [SECURITY.md](SECURITY.md).
