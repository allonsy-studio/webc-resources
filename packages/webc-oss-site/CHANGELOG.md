# @allons-y/webc-oss-site

## 0.1.0-beta.9

### Patch Changes

-   Drop the short colored bar over each home page section heading. (📝 [#49](https://github.com/allonsy-studio/webc-resources/pull/49)) — thanks [@castastrophe](https://github.com/castastrophe)!

## 0.1.0-beta.8

### Minor Changes

-   `norn-hero` takes an optional `image` slot, such as a project's mascot, laid out by a container query on the hero's own width: above the headline at up to 10rem while the hero is narrower than 52rem, & from there in a second column beside the headline, lede, actions, & facts, with a code block across both. It's left out of print. The three home layouts, `norn-landing`, `norn-docs-home`, & `norn-workspaces-home`, fill the slot from a new `image` prop. Set `heroImage` in `project.json` (`src`, plus `alt` only when the image carries meaning, & `width` & `height`), & `ossProps` passes it on as `image`. (📝 [#41](https://github.com/allonsy-studio/webc-resources/pull/41)) — thanks [@castastrophe](https://github.com/castastrophe)!
-   Add an accent setting and slots to `oss-cta`. `@accent` gives a navy panel on a light page and a cream one on a dark page. The `eyebrow`, `heading`, `body`, and `actions` slots take a page's own copy and links, with the studio's copy as the fallback, so the `cta` hook renders as before. (📝 [#42](https://github.com/allonsy-studio/webc-resources/pull/42)) — thanks [@castastrophe](https://github.com/castastrophe)!

    `oss-head` preloads Yellowtail, since the call to action now signs the studio name on every page, so the name no longer flickers from its fallback on a slow connection.

## 0.1.0-beta.7

### Minor Changes

-   Show an icon beside each footer link. `norn-base` renders a footer link's `icon` as a `norn-icon`, `norn-icon` adds `github`, `npm`, `history`, `bug`, `pull-request`, `heart`, & `shield`, & `ossProps` sets one on every Project & Help link. (📝 [#45](https://github.com/allonsy-studio/webc-resources/pull/45)) — thanks [@castastrophe](https://github.com/castastrophe)!

## 0.1.0-beta.6

### Patch Changes

-   `oss-bar` and `oss-credit` show the studio's own artwork again, in place of live text: the banner's "Brought to you by" lockup, and the footer lockup with the mark, which follows the page's color scheme. (📝 [#38](https://github.com/allonsy-studio/webc-resources/pull/38)) — thanks [@castastrophe](https://github.com/castastrophe)!

## 0.1.0-beta.5

### Minor Changes

-   Match the OSS package templates in the Allons-y Studio design system. (📝 [#27](https://github.com/allonsy-studio/webc-resources/pull/27)) — thanks [@castastrophe](https://github.com/castastrophe)!

    -   Brand tokens: ink, slate, latte, cream, and paper surfaces and text in light and dark (the dark raised and code surfaces lifted to 1.25:1 and 1.3:1 on the page, so filled cards stay visible), magenta as the default accent, latte borders, the studio easing and shadow, and Instrument Sans as the body face. A project's own `--norn-ui-accent` and fonts still win.
    -   Brand rules: a paper header on a latte hairline, the hero's uppercase eyebrow and accent underline over the tagline, the mark's four arcs under the hero, one bright per home page section, a mono docs title under an accent bar, and a raised footer. The four-color strip under the header is gone.
    -   `oss-bar` is live text on ink: "Brought to you by" and the Yellowtail wordmark, in a named `aside`. `oss-credit` is "Built & maintained by Allons-y Studio" over the "Allons-y!" sign-off. Neither inlines an SVG now.
    -   `oss-cta` is a raised panel with yellow as its one accent, in place of the navy panel.
    -   `oss-head` preloads Instrument Sans as well as PT Mono.

## 0.1.0-beta.4

### Minor Changes

-   2b6f0fe: Require Node 24 or later. Node 22 is no longer supported: it entered maintenance on 2025-10-21 & reaches end of life on 2027-04-30. Support follows the Node.js maintenance schedule: Node 24 (in maintenance since 2026-10-20) is supported until its end of life on 2028-04-30, & Node 26 (LTS since 2026-10-28) until 2029-04-30. CI runs on Node 26 & 24.

## 0.1.0-beta.3

### Patch Changes

-   b9bbb60: Minor dependency updates

## 0.1.0-beta.2

### Patch Changes

-   651b259: Ships `llms.txt` with each package: the rules for calling and styling the components, the data shapes, and a reference of every component's props, slots, and tokens, generated from the sources.

## 0.1.0-beta.1

### Minor Changes

-   43eb7d5: First beta: the OSS site theme for Norn sites, with the Allons-y Studio brand, built on `@allons-y/webc-patterns`.

    -   The OSS site plugin: add it in place of the Norn plugin, with the same options. It adds the Norn plugin with the OSS components, fills the page frame's hooks with `oss-head`, `oss-bar`, `oss-cta`, and `oss-credit`, embeds the brand tokens, sets the theme color and locale, and copies the fonts to `assets/fonts`.
    -   The brand in the `norn.oss` layer: `css/tokens.css` sets the mono face token, and `css/brand.css` draws the header strip and styles the footer name with CSS against the component tags.
    -   Components: `oss-head` (the font preload and the self-hosted `@font-face` rules), and the locked `oss-bar`, `oss-cta` (a yellow primary action and a 1px secondary one, with the link button's hover and press layers), and `oss-credit` (one lockup, in about half the markup, whose paint follows the page's color scheme).
    -   Helpers: `ossProps`, the OSS site theme's link set as layout props from the site facts and `project.json`; `ossEnabled`, which reads the `oss-docs` opt-out; `host`, `policies`, `components`, `tokens`, and `fonts`. The data builders and the page layouts are the patterns package's.
