import { defineConfig } from 'tsdown'

// One ESM module per source module, with its declarations. The dependencies stay external.
export default defineConfig({
	cwd: process.cwd(),
	entry: ['src/**/*.ts'],
	unbundle: true,
	format: 'esm',
	target: 'es2022',
	fixedExtension: false,
	dts: true,
	sourcemap: true,
	deps: { neverBundle: true },
})
