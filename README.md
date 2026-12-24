# @meekojs/prettier-plugin

Plugin de Prettier para las secciones TypeScript, plantilla y CSS de los componentes `.meeko`. Formatea con el mismo resultado en la CLI, el editor y la CI.

**Documentación: [meekojs.com/docs/editors](https://meekojs.com/docs/editors#el-paquete-meekojsprettier).**

## Instalación

Necesitas Prettier 3 y `@meekojs/meeko` `>=1.17 <3`. Este paquete reexporta el formateador de `@meekojs/meeko/prettier`.

```sh
pnpm add -D prettier @meekojs/prettier-plugin
```

## Ejemplo mínimo

`definePrettier` aplica la configuración recomendada: carga el plugin, activa `meekoIndentSections`, `meekoPreserveArrayBreaks` y `singleAttributePerLine`, y añade los `plugins` que le pases. Cualquier opción que recibe sobrescribe la recomendada.

```ts
// prettier.config.ts
import { definePrettier } from '@meekojs/prettier-plugin'

export default definePrettier({ semi: false })
```

Sin `definePrettier`, la configuración equivalente es:

```js
// prettier.config.mjs
export default {
	plugins: ['@meekojs/prettier-plugin'],
	meekoIndentSections: true,
}
```

```sh
pnpm exec prettier --check "app/**/*.meeko"
```

## Más información

El formateador deja una línea en blanco entre las secciones `script`, `template` y `style`.

Los comentarios de bloque quedan junto al elemento o sección que explican; la separación anterior se conserva y los saltos excesivos se reducen a una línea en blanco. `prettier-ignore` permanece junto al código protegido, cuyo contenido no se modifica. Las expresiones TypeScript de `bind:*`, `on:*` e interpolaciones se indentan según Prettier y el ancho configurado. El editor conserva sin cambios un documento incompleto que no puede formatearse; al completar su sintaxis vuelve a formatearlo.

`htmlWhitespaceSensitivity: 'ignore'` permite que Prettier reorganice los espacios y saltos de toda la plantilla, incluidos los bloques `snippet`, con etiquetas completas e indentación normal. Puede cambiar los espacios visibles entre elementos inline. Sin esa opción, Meeko conserva los límites de los nodos de texto y los espacios propios de `snippet`. El contenido literal de `pre` y `textarea` se conserva en ambos casos.

Con `@meekojs/meeko` 2.9 o posterior, `meekoBreakBlockChildren: true` (por defecto, `false`) pone además cada hijo en su propia línea cuando un elemento de bloque sólo contiene elementos, aunque quepan en una. Necesita `htmlWhitespaceSensitivity: 'ignore'`; sin ella no cambia nada.

## Clases de Tailwind CSS

Con Meeko 2, las clases las ordena `prettier-plugin-tailwindcss`, también en la plantilla de un `.meeko`: el `class` de elementos y componentes y `bind:class`. El orden de `plugins` no importa.

```sh
pnpm add -D prettier-plugin-tailwindcss
```

```js
// prettier.config.mjs
export default {
	plugins: ['@meekojs/prettier-plugin', 'prettier-plugin-tailwindcss'],
	tailwindStylesheet: './app/styles/main.css',
	tailwindFunctions: ['tv', 'cn'],
}
```

Con `definePrettier`: `definePrettier({ plugins: ['prettier-plugin-tailwindcss'], tailwindStylesheet: './app/styles/main.css', tailwindFunctions: ['tv', 'cn'] })`.

Las opciones `meekoSortClasses` y `meekoClassFunctions` sólo existen con Meeko 1.x. Con Meeko 2, Prettier avisa de que no las conoce y las ignora.
