import { fileURLToPath } from 'node:url'
import { type Config } from 'prettier'

import type { MeekoPrettierOptions } from './dist/index.js'

// The built plugin of this same package: run `pnpm build` before `pnpm format:check`.
const meekoPlugin = fileURLToPath(new URL('./dist/index.js', import.meta.url))

const config: Config & MeekoPrettierOptions = {
	plugins: [meekoPlugin, 'prettier-plugin-packagejson'],
	endOfLine: 'auto',
	// 'ignore' would hand the whitespace of a template to Prettier's HTML printer, which adds or drops visible spaces.
	htmlWhitespaceSensitivity: 'css',
	meekoIndentSections: true,
	printWidth: 800,
	semi: false,
	singleAttributePerLine: true,
	singleQuote: true,
	tabWidth: 2,
	useTabs: true,
}

export default config
