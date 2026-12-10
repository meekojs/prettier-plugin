import corePlugin, * as corePluginModule from '@meekojs/meeko/prettier'
import assert from 'node:assert/strict'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { format } from 'prettier'

import plugin, * as pluginModule from '../dist/index.js'

// Smoke tests of the two ways to reach the formatter: this package and `@meekojs/meeko/prettier`, which
// it reexports. They check that both give the same text in any order of `plugins` and when loaded by path.
const pluginFile = fileURLToPath(new URL('../dist/index.js', import.meta.url))

const component = `<script lang="ts">
const a = tv({ base: "z-b a-a", variants: { "z y": { x: ["d-d c-c"] } } });
</script>

<script server lang="ts">
const b = cn("b-b a-a");
</script>

<template>
<p class="d-d  c-c d-d"></p>
<p bind:class="on ? 'b-b a-a' : cn('f-f e-e')"></p>
<p bind:class="\`b-b a-a \${size} d-d c-c\`"></p>
<p bind:title="on ? 'b a' : 'd c'"></p>
<Card class="b-b  a-a b-b" />
<Card bind:class="{ 'z y': on }" />
<component is="Card" class="b-b a-a"></component>
<x-card class="b-b a-a"></x-card>
</template>

<style>
.local-b {
  color: red;
}
.local-a {
  color: blue;
}
</style>
`

const classFunctions = ['tv', 'cn']

/** The three ways to reach the same options, and that the result is stable in each of them. */
async function assertSameEverywhere(source, options) {
	const cli = await format(source, { ...options, plugins: [plugin] })
	assert.equal(await format(source, { ...options, plugins: [corePlugin] }), cli, 'the plugin of the core alone')
	// The order of the language server: the plugins of the project, then the core.
	assert.equal(await format(source, { ...options, plugins: [plugin, corePlugin] }), cli, 'both, with the core last')
	assert.equal(await format(source, { ...options, plugins: [corePlugin, plugin] }), cli, 'both, with the core first')
	assert.equal(await format(cli, { ...options, plugins: [corePlugin] }), cli, 'stable')
	return cli
}

for (const [mode, expected] of [
	['alphabetical', /<Card class="a-a b-b" \/>/],
	['off', /<Card class="b-b {2}a-a b-b" \/>/],
]) {
	test(`the core and the plugin give the same result with meekoSortClasses "${mode}"`, async () => {
		const cli = await assertSameEverywhere(component, { filepath: 'Component.meeko', meekoClassFunctions: classFunctions, meekoSortClasses: mode })
		assert.match(cli, expected)
	})
}

test('the core and the plugin agree on a < inside an interpolation', async () => {
	for (const source of ['<template><p>{a < b}</p></template>\n', `<template><p>{'<b>'}</p></template>\n`, '<template><p>{a<b ? 1 : 2} text</p></template>\n', '<template><section><p>{list.length < 3 && "few"}</p></section></template>\n']) {
		await assertSameEverywhere(source, { filepath: 'Component.meeko' })
	}
})

test('the core and the plugin keep the same adjacent inline content with htmlWhitespaceSensitivity "ignore"', async () => {
	const source = '<template>\n<p>Usa <code>x</code>. Texto <strong>fuerte</strong><em>junto</em> y {valor}<a href="/x">enlace</a>.</p>\n</template>\n'
	const cli = await assertSameEverywhere(source, { filepath: 'Component.meeko', htmlWhitespaceSensitivity: 'ignore', printWidth: 30 })
	assert.match(cli, /<\/code>/)
	assert.doesNotMatch(cli, /<\/code\s+>/)
})

test('the core and the plugin keep the same whitespace with every htmlWhitespaceSensitivity', async () => {
	for (const htmlWhitespaceSensitivity of ['ignore', 'css', 'strict']) {
		for (const template of ['<ul><li each:of="a" each:as="b">{b}</li></ul>', '<div><button class="a" id="b">x</button><button>y</button></div>', '\n<p>\ntext\n</p>\n', ' <p>Hi<b> you</b></p>', '<span> </span>', ' ']) {
			await assertSameEverywhere(`<template>${template}</template>\n`, { filepath: 'Component.meeko', htmlWhitespaceSensitivity, singleAttributePerLine: true, meekoIndentSections: true })
		}
	}
})

test('the core and the plugin both reject the removed meekoSortClasses "tailwind", in every plugin order', async () => {
	const options = { filepath: 'Component.meeko', meekoClassFunctions: classFunctions, meekoSortClasses: 'tailwind' }
	for (const plugins of [[plugin], [corePlugin], [plugin, corePlugin], [corePlugin, plugin]]) {
		await assert.rejects(format(component, { ...options, plugins }), /Invalid \S*meekoSortClasses\S* value/)
	}
})

test('this package reexports the formatter of the core as it is', () => {
	for (const key of ['default', 'languages', 'options', 'parsers', 'printers']) {
		const own = key === 'default' ? plugin : pluginModule[key]
		const core = key === 'default' ? corePlugin : corePluginModule[key]
		assert.equal(own, core, key)
	}
})

test('loaded by its path, the plugin gives the same result as the object', async () => {
	const options = { filepath: 'Component.meeko', meekoClassFunctions: classFunctions, meekoSortClasses: 'alphabetical' }
	assert.equal(await format(component, { ...options, plugins: [pluginFile] }), await format(component, { ...options, plugins: [plugin] }))
})
