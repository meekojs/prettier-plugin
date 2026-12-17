# Repository Guidelines

## Estructura

Repositorio de un solo paquete, `@meekojs/prettier-plugin` (plugin de Prettier para `.meeko`), publicado desde `meekojs/prettier-plugin`. No hay workspace de pnpm. Es un envoltorio fino: `src/index.ts` reexporta `@meekojs/meeko/prettier`, donde vive el formateador. Los cambios de formato se hacen en el núcleo (repo `meekojs/meeko`), no aquí.

- `src/`: el punto de entrada. `dist/` lo genera tsdown y no se edita.
- `tests/`: pruebas `node:test` sobre `dist/`. `entry-points` comprueba que el paquete reexporta el núcleo; el resto son pruebas de formato que el núcleo aún no tiene. Las pruebas de formato nuevas van en el núcleo.
- `eslint.config.ts`, `prettier.config.ts`, `tsdown.config.ts`: configuración propia.

## Comandos

Requiere Node.js 24+ y pnpm 12.14.0.

- `pnpm install`: instala dependencias.
- `pnpm build`: compila `src/` a `dist/`. Las pruebas y `format:check` lo necesitan.
- `pnpm check`: comprobación de tipos.
- `pnpm lint` y `pnpm format:check`: lint y formato (Prettier usa el `dist/` de este paquete).
- `pnpm test`: pruebas (`node --test tests/*.test.mjs`); ejecuta antes `pnpm build`.

## Estilo

TypeScript estricto, identificadores en inglés y JSDoc público en español. Tabuladores, comillas simples, sin punto y coma, un atributo por línea. Imports relativos sin `.js` en `src/`. No añadas dependencias sin necesidad; las versiones se fijan en `package.json`.

## Pruebas

Una prueba por comportamiento, por la API pública (`dist/index.js`). Añade una regresión con cada arreglo. Ejecuta sólo las pruebas afectadas: `node --test tests/<archivo>.test.mjs`.

## Commits y publicación

Conventional Commits en español e imperativo (`fix(prettier): corrige el orden de clases`). Un commit por tarea. Cada tarea termina con su PR fusionada en `main`: sube la rama, abre la PR sin pedir permiso y fusiónala tú con un merge cuando no tenga conflictos y todos los checks estén en verde sobre su último commit. Deja abierta la que sea de otra persona o Diego haya pedido revisar. No crees etiquetas de publicación sin autorización de Diego. Se publica con una etiqueta `v*` que coincide con la versión de `package.json` (`publish.yml`, con provenance).
