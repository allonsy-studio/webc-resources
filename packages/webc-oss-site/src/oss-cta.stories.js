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
		variant: { description: "`flipped` sets the panel in the opposite scheme's colors: ink on a light page, cream on a dark one. Any other value gives the default raised panel." },
		eyebrow: { description: 'The signed line over the heading, as one element, such as `<p slot="eyebrow">Allons-y Studio</p>`. Falls back to "Allons-y Studio".' },
		heading: { description: 'The heading text, inside the heading `level` picks, such as `<span slot="heading">Need a design system?</span>`. Falls back to "Let\'s build something great together".' },
		description: { description: 'The line under the heading, as one element, such as `<p slot="description">…</p>`. Falls back to the studio\'s one-line pitch.' },
		actions: { description: 'The links, as `<li>` items, each holding a `norn-link-button`. Pass several in `<template slot="actions" webc:nokeep>`. Falls back to booking a discovery call and emailing the studio.' },
	},
	parameters: {
		docs: {
			description: {
				component:
					"OSS call to action, at the foot of the page. Locked as a file name: a project component named `oss-cta` fails the build. Its copy and actions default to the studio's pitch and contact links, and each part can be replaced through a slot for a call to action placed by hand. The `cta` hook places the default last in the page body, above the footer. The Allons-y Studio name is signed in the signature face, Yellowtail, which `oss-head` declares. Its actions are `norn-link-button`s, colored by setting the global accent tokens on `oss-cta`. The one place Allons-y Studio's contact address appears. The mark is inlined from the org's assets by `scripts/inline-svg.js`.",
			},
		},
		// The OSS site group lists its components together, so the category is named here.
		webc: { category: "container" },
	},
};

