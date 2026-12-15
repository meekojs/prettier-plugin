import type { MeekoPrettierOptions } from '@meekojs/meeko/prettier'
import type { Config } from 'prettier'

import meekoPlugin from '@meekojs/meeko/prettier'

/** Opciones de Prettier junto con las propias del formateador de Meeko. */
export type DefinePrettierOptions = Config & MeekoPrettierOptions

/** Nombres con los que un proyecto puede cargar este mismo plugin por cadena. */
const PLUGIN_NAMES: ReadonlySet<unknown> = new Set(['@meekojs/prettier-plugin', '@meekojs/meeko/prettier'])

/** Valores recomendados para Meeko; cualquier opción recibida los sobrescribe. */
const RECOMMENDED: DefinePrettierOptions = {
	meekoIndentSections: true,
	meekoPreserveArrayBreaks: true,
	singleAttributePerLine: true,
}

/**
 * Configuración recomendada de Prettier para un proyecto Meeko.
 *
 * Carga el plugin de Meeko, activa `meekoIndentSections`, `meekoPreserveArrayBreaks` y
 * `singleAttributePerLine`, y añade a continuación los `plugins` recibidos. Todo lo demás, incluidas
 * las tres opciones anteriores, se sobrescribe con lo que pases.
 *
 * @example
 * ```ts
 * // prettier.config.ts
 * import { definePrettier } from '@meekojs/prettier-plugin'
 *
 * export default definePrettier({ plugins: ['prettier-plugin-tailwindcss'], tailwindStylesheet: './app/styles/main.css' })
 * ```
 */
export function definePrettier(options: DefinePrettierOptions = {}): DefinePrettierOptions {
	const { plugins = [], ...rest } = options
	const extra = plugins.filter((plugin) => plugin !== meekoPlugin && !PLUGIN_NAMES.has(plugin))
	return { ...RECOMMENDED, ...rest, plugins: [meekoPlugin, ...extra] }
}
