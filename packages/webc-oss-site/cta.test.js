/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { WebC } from "@11ty/webc";

const components = path.join(import.meta.dirname, "components");
const patterns = path.join(import.meta.dirname, "..", "webc-patterns", "components");

/** Render `oss-cta` with the given attributes, and return the markup. */
async function render(attributes = "", children = "") {
	const page = new WebC();
	page.setBundlerMode(true);
	page.defineComponents({ "oss-cta": path.join(components, "oss-cta.webc"), "norn-link-button": path.join(patterns, "norn-link-button.webc") });
	page.setContent(`<oss-cta ${attributes}>${children}</oss-cta>`);
	const { html } = await page.compile({ data: {} });
	return html;
}

test("oss-cta: the heading is an h2 by default", async () => {
	const html = await render();
	assert.match(html, /<h2>Let's build something great together<\/h2>/);
});

test("oss-cta: @level picks h3 or h4", async () => {
	assert.match(await render(':@level="3"'), /<h3>Let's build something great together<\/h3>/);
	assert.match(await render('@level="4"'), /<h4>Let's build something great together<\/h4>/);
});

test("oss-cta: a level outside 2 to 4 falls back to h2", async () => {
	for (const level of ["1", "5", "6", "x"]) assert.match(await render(`@level="${level}"`), /<h2>Let's build/, level);
});

test("oss-cta: @accent turns the accent panel on, and false or no value leaves it off", async () => {
	for (const attributes of ["@accent", '@accent="true"', ':@accent="true"']) assert.match(await render(attributes), /<oss-cta style="--_accent: on">/, attributes);
	for (const attributes of ["", '@accent="false"', ':@accent="false"']) assert.match(await render(attributes), /<oss-cta><section>/, attributes);
});

test("oss-cta: the default copy and actions fill the slots when none are passed", async () => {
	const html = await render();
	assert.match(html, /<p><span>Allons<span>-<\/span>y<\/span> <span>Studio<\/span><\/p>/, "the wordmark, which reads as the name");
	assert.match(html, /A front-end &amp; design systems studio/);
	assert.match(html, /href="https:\/\/scheduler\.zoom\.us\/allonsy-studio\/discovery"/);
	assert.match(html, /href="mailto:consulting@allons-y\.studio"/);
});

test("oss-cta: the eyebrow, heading, body, and actions slots replace the default copy and links", async () => {
	const html = await render('@level="3"', [
		'<p slot="eyebrow">Open source, by the studio</p>',
		'<span slot="heading">Need a design system?</span>',
		'<p slot="body">Components, tokens, and docs your team can keep.</p>',
		'<template slot="actions" webc:nokeep><li><norn-link-button @href="https://allons-y.studio/work/">See the work</norn-link-button></li></template>',
	].join(""));
	assert.match(html, /<p>Open source, by the studio<\/p>/);
	assert.doesNotMatch(html, /<span>Studio<\/span>/);
	assert.match(html, /<h3><span>Need a design system\?<\/span><\/h3>/);
	assert.match(html, /Components, tokens, and docs your team can keep\./);
	assert.match(html, /href="https:\/\/allons-y\.studio\/work\/"/);
	assert.doesNotMatch(html, /Let's build something great together/);
	assert.doesNotMatch(html, /A front-end &amp; design systems studio/);
	assert.doesNotMatch(html, /scheduler\.zoom\.us|mailto:/);
});

test("oss-cta: colors its actions by setting the global accent tokens, not norn-link-button properties", () => {
	const source = fs.readFileSync(path.join(components, "oss-cta.webc"), "utf8");
	for (const declaration of ["--norn-ui-accent: var(--_yellow);", "--norn-text-accent: light-dark(", "--norn-text-on-accent: #33394e;"]) assert.ok(source.includes(declaration), declaration);
	assert.ok(!source.includes("--norn-link-button-"), "no norn-link-button property");
});
