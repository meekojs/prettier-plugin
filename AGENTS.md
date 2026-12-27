# Repository Guidelines

## Estructura

Repositorio de un solo paquete, `@meekojs/prettier-plugin` (plugin de Prettier para `.meeko`), publicado desde `meekojs/prettier-plugin`. No hay workspace. Es un envoltorio fino: `src/index.ts` reexporta `@meekojs/meeko/prettier`, donde vive el formateador. Los cambios de formato se hacen en el núcleo (repo `meekojs/meeko`), no aquí.

- `src/`: el punto de entrada. `dist/` lo genera tsdown y no se edita.
- `tests/`: pruebas `node:test` sobre `dist/`. `entry-points` comprueba que el paquete reexporta el núcleo; el resto son pruebas de formato que el núcleo aún no tiene. Las pruebas de formato nuevas van en el núcleo.
- `eslint.config.ts`, `prettier.config.ts`, `tsdown.config.ts`: configuración propia.

## Comandos

Requiere Bun 1.5.0 y Node.js 24+: Bun instala, construye, comprueba los tipos y ejecuta las pruebas unitarias; ESLint y Prettier usan Node.js.

- `bun install`: instala dependencias. En los demás, con `run`: `bun build` y `bun test` son órdenes propias de Bun, no los scripts.
- `bun run build`: compila `src/` a `dist/`. Las pruebas y `format:check` lo necesitan.
- `bun run check`: comprobación de tipos.
- `bun run lint` y `bun run format:check`: lint y formato (Prettier usa el `dist/` de este paquete).
- `bun run test`: pruebas (`tests/*.test.mjs`); ejecuta antes `bun run build`.

## Estilo

TypeScript estricto, identificadores en inglés y JSDoc público en español. Tabuladores, comillas simples, sin punto y coma, un atributo por línea. Imports relativos sin `.js` en `src/`. No añadas dependencias sin necesidad; las versiones se fijan en `package.json`. Los avisos de Dependabot no leen `bun.lock`: `audit.yml` ejecuta cada día `bun audit` y falla con una vulnerabilidad alta o crítica.

## Pruebas

Una prueba por comportamiento, por la API pública (`dist/index.js`). Añade una regresión con cada arreglo. Ejecuta sólo las pruebas afectadas: `bun test tests/<archivo>.test.mjs`. Se escriben con `node:test` y también pasan con `node --test`, que es como las ejecuta el job `core-main`.

## Commits y publicación

Conventional Commits en español e imperativo (`fix(prettier): corrige el orden de clases`). Un commit por tarea. Cada tarea termina con su PR fusionada en `main`: sube la rama, abre la PR sin pedir permiso y fusiónala tú con un merge cuando no tenga conflictos y todos los checks estén en verde sobre su último commit. Deja abierta la que sea de otra persona o Diego haya pedido revisar. No crees etiquetas de publicación sin autorización de Diego. Se publica con una etiqueta `v*` que coincide con la versión de `package.json` (`publish.yml`, con provenance).
