# Tabsolutely Not

A small Firefox extension that removes `target="blank"` and `target="_blank"` from links on sites you enable.

## Use

1. Open the site you want to configure and click the extension button.
3. Turn **Remove blank targets on this site** on or off.

The extension stores enabled hostnames in `browser.storage.local` under the `enabledHosts` key. Each hostname is an exact host entry, so enabling `shop.example.com` does not enable `example.com` or `other.example.com`. When enabled, it removes only `target` attributes whose value (ignoring whitespace and letter case) is `blank` or `_blank`. It also watches for matching links added or changed after the page loads.

The extension requires Firefox 109 or newer and uses Manifest V2 for Firefox compatibility.
