import { compile } from '@meekojs/meeko/compiler'
import assert from 'node:assert/strict'
import test from 'node:test'
import { format } from 'prettier'

import plugin from '../dist/index.js'

test('formats the event of a model, a name with two colons, as any event', async () => {
	const source = `<script lang="ts">\nimport { signal } from "@meekojs/meeko"\nimport * as AppInput from "./AppInput.meeko"\nconst name = signal("")\n</script>\n\n<template>\n<AppInput   bind:modelValue="name.value" on:update:modelValue="(next)=>{name.value=next}" />\n</template>\n`
	const options = { filepath: 'Component.meeko', plugins: [plugin] }
	const formatted = await format(source, options)
	assert.match(formatted, /bind:modelValue="name\.value"/)
	assert.match(formatted, /on:update:modelValue="\s*\(next\) => \{\s*name\.value = next;?\s*\}\s*"/)
	assert.equal(await format(formatted, options), formatted)
	assert.match(compile(formatted, 'Component.meeko').code, /"onUpdate:modelValue":/)
})

test('keeps hyphenated snippet names, as cell-<key> of a generic table', async () => {
	const source = `<script lang="ts">\nimport * as Grid from "./Grid.meeko"\nconst users = [{ id: 1, email: "ada@x.io" }]\n</script>\n\n<template>\n<Grid bind:rows="users"><snippet name="cell-email" params="row,value"><a>{value}</a></snippet><snippet name="header-created-at">On</snippet></Grid>\n</template>\n`
	const options = { filepath: 'Component.meeko', plugins: [plugin] }
	const formatted = await format(source, options)
	assert.match(formatted, /<snippet\s+name="cell-email"/)
	assert.match(formatted, /name="header-created-at"/)
	assert.equal(await format(formatted, options), formatted)
	compile(formatted, 'Component.meeko')
})

const preserveWhitespace = { filepath: 'Component.meeko', plugins: [plugin], htmlWhitespaceSensitivity: 'css', printWidth: 800, singleAttributePerLine: true }

test('the default whitespace mode adds no space where the source has none, because the compiler renders it', async () => {
	const source = `<template>\n<p>Uno <code>a</code>, dos (<code>b</code>): <strong>c</strong><em>d</em> <a href="/e" class="f">e</a>. {valor}.</p>\n</template>\n`
	const formatted = await format(source, preserveWhitespace)
	assert.match(formatted, /<code>a<\/code>, dos \(<code>b<\/code>\):/)
	assert.match(formatted, /<strong>c<\/strong><em>d<\/em>/)
	// An element with its attributes on several lines keeps its text glued too.
	assert.match(formatted, />e<\/a\s*>\. \{valor\}\./)
	assert.equal(await format(formatted, preserveWhitespace), formatted)
	compile(formatted, 'Component.meeko')
})

test('the default whitespace mode preserves spaces between inline nodes', async () => {
	const source = `<template>\n<p>Uno <code>a</code> dos</p>\n<div><span>b</span> <span>c</span></div>\n<UIButton variant="x" size="y">Texto</UIButton>\n</template>\n`
	const formatted = await format(source, preserveWhitespace)
	assert.match(formatted, /Uno <code>a<\/code> dos/)
	assert.match(formatted, /<span>b<\/span> <span>c<\/span>/)
	// Its text has no whitespace in the source, and the component would render it inside the button.
	assert.match(formatted, /size="y">Texto<\/UIButton>/)
	assert.equal(await format(formatted, preserveWhitespace), formatted)
})

test('keeps the default whitespace sensitivity untouched', async () => {
	const source = `<template>\n<p>Uno <code>a</code>, dos</p>\n</template>\n`
	const formatted = await format(source, { filepath: 'Component.meeko', plugins: [plugin] })
	assert.match(formatted, /<p>Uno <code>a<\/code>, dos<\/p>/)
})
