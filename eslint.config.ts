import { defineEslint } from '@meekojs/eslint-plugin'
import globals from 'globals'

export default defineEslint(
	{
		rules: {
			'no-control-regex': 'off',
		},
		ignores: ['dist/**', 'node_modules/**', '.claude/**'],
	},
	{
		name: 'meeko-prettier-plugin/node',
		files: ['**/*.{js,mjs,ts}'],
		languageOptions: { globals: globals.node },
	},
)
