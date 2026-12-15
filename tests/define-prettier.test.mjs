import corePlugin from '@meekojs/meeko/prettier'
import assert from 'node:assert/strict'
import test from 'node:test'
import { format } from 'prettier'

import { definePrettier } from '../dist/index.js'

test('definePrettier applies the recommended options and loads the Meeko plugin', () => {
	assert.deepEqual(definePrettier(), { meekoIndentSections: true, meekoPreserveArrayBreaks: true, singleAttributePerLine: true, plugins: [corePlugin] })
})

test('definePrettier lets the caller override every option', () => {
	const config = definePrettier({ meekoIndentSections: false, singleAttributePerLine: false, semi: false })
	assert.equal(config.meekoIndentSections, false)
	assert.equal(config.singleAttributePerLine, false)
	assert.equal(config.semi, false)
	assert.equal(config.meekoPreserveArrayBreaks, true)
})

test('definePrettier appends the given plugins after Meeko, once', () => {
	const config = definePrettier({ plugins: ['prettier-plugin-tailwindcss', '@meekojs/prettier-plugin', corePlugin] })
	assert.deepEqual(config.plugins, [corePlugin, 'prettier-plugin-tailwindcss'])
})

test('definePrettier output puts each attribute on its own line', async () => {
	const out = await format('<template><p class="a" id="b">x</p></template>\n', { ...definePrettier(), filepath: 'Component.meeko' })
	assert.match(out, /class="a"\n\s+id="b"/)
})
