/**
 * Plugin de Prettier para componentes `.meeko`: `plugins: ["@meekojs/prettier-plugin"]`.
 * Reexporta el formateador de `@meekojs/meeko/prettier`, su única fuente, para que la CLI, la CI y
 * el editor den siempre el mismo resultado.
 */

export { definePrettier } from './define-prettier'
export type { DefinePrettierOptions } from './define-prettier'
export { default, languages, options, parsers, printers } from '@meekojs/meeko/prettier'
export type { MeekoPrettierOptions } from '@meekojs/meeko/prettier'
