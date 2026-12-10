import { defineEslint } from '@meekojs/eslint-plugin'
import globals from 'globals'

export default defineEslint(
	{
		unusedImports: true,
		rules: {
			'perfectionist/sort-imports': 'error',
			'perfectionist/sort-named-imports': 'error',
			'@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports', fixStyle: 'separate-type-imports' }],
			'no-control-regex': 'off',
			'prefer-const': ['error', { ignoreReadBeforeAssign: true }],
		},
		ignores: ['dist/**', 'node_modules/**', '.claude/**', 'tests/fixtures/**'],
	},
	{
		name: 'meeko-prettier-plugin/node',
		files: ['**/*.{js,mjs,ts}'],
		languageOptions: { globals: globals.node },
	},
)
