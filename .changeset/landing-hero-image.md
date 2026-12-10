---
"@allons-y/webc-patterns": minor
"@allons-y/webc-oss-site": minor
---

`norn-hero` takes an optional `image` slot, such as a project's mascot, laid out by a container query on the hero's own width: above the headline at up to 10rem while the hero is narrower than 52rem, & from there in a second column beside the headline, lede, actions, & facts, with a code block across both. It's left out of print. The three home layouts, `norn-landing`, `norn-docs-home`, & `norn-workspaces-home`, fill the slot from a new `image` prop. Set `heroImage` in `project.json` (`src`, plus `alt` only when the image carries meaning, & `width` & `height`), & `ossProps` passes it on as `image`.
