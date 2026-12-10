---
"@allons-y/webc-oss-site": minor
---

Add an accent setting and slots to `oss-cta`. `@accent` gives a navy panel on a light page and a cream one on a dark page. The `eyebrow`, `heading`, `body`, and `actions` slots take a page's own copy and links, with the studio's copy as the fallback, so the `cta` hook renders as before.

`oss-head` preloads Yellowtail, since the call to action now signs the studio name on every page, so the name no longer flickers from its fallback on a slow connection.
