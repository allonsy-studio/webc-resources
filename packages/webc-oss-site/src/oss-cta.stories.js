/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

export default {
	title: "OSS site/oss-cta",
	component: "oss-cta",
	argTypes: {
		level: { description: "The heading level, to fit the page outline. Any other value gives the default." },
		accent: { description: "Swaps the panel's scheme: navy on a light page, cream on a dark one. The yellow actions stay." },
		eyebrow: { description: 'The line over the heading, signed in Yellowtail, as one element, such as `<p slot="eyebrow">Allons-y Studio</p>`. Falls back to "Allons-y Studio".' },
		heading: { description: "The heading's text, as one element, such as `<span slot=\"heading\">Work with us</span>`. The level setting picks the heading element around it. Falls back to the studio's call to action." },
		body: { description: 'The text under the heading, as one element, such as `<p slot="body">…</p>`. Falls back to the studio\'s one-line pitch.' },
		actions: { description: 'The links, as list items in one `<template slot="actions" webc:nokeep>`, usually `norn-link-button`s. Falls back to the discovery call and the studio\'s email.' },
	},
	parameters: {
		docs: {
			description: {
				component:
<<<<<<< ours
					"OSS call to action, at the foot of the page. Closes the page body, above the footer: the `cta` hook places it last with its default copy and actions. A page can also place it elsewhere and fill its slots with its own copy and links. The Allons-y Studio name is signed in the signature face, Yellowtail, which `oss-head` declares. Its actions are `norn-link-button`s, colored by setting the global accent tokens on `oss-cta`. The mark is inlined from the org's assets by `scripts/inline-svg.js`.",
=======
					"OSS call to action, at the foot of the page. Closes the page body, above the footer: the `cta` hook places it last with its default copy and actions. A page can also place it elsewhere and fill its slots with its own copy and links. The eyebrow is the Allons-y Studio wordmark in text: the name signed in the signature face, Yellowtail, which `oss-head` declares, its hyphen a slanted magenta bar, and \"Studio\" beside it on the same line, in the tracked mono face. Its actions are `norn-link-button`s, colored by setting the global accent tokens on `oss-cta`. The mark is inlined from the org's assets by `scripts/inline-svg.js`.",
>>>>>>> theirs
			},
		},
		// The OSS site group lists its components together, so the category is named here.
		webc: { category: "container" },
	},
};

export const Accent = { args: { accent: true } };

