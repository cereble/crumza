# @crumza/ui

The source of every Crumza item, laid out the way `npx crumza add` copies it into a project. This package is not
published and has no entry points: `packages/crumza/scripts/build.ts` builds it into the registry that ships inside the
`crumza` CLI, and projects get its files through the CLI. How to use them: [crumza.com/docs](https://crumza.com/docs/).

## Layout

| Path                            | What it holds                                                                       |
| ------------------------------- | ----------------------------------------------------------------------------------- |
| `registry.json`                 | Every item: its name, type, the items it needs and its files.                       |
| `src/core/`                     | Tokens, the live brand, colour roles, the base styles and the shared motion parts.  |
| `src/lib/`                      | Motion, DOM helpers and `enhance()`, theme, the brand recipe and the React helpers. |
| `src/components/<name>.css`     | A component's styles, for every framework.                                          |
| `src/components/<name>.tsx`     | Its React component.                                                                |
| `src/components/<name>.ts`      | Its behaviour for plain HTML, which `enhance()` wires.                              |
| `src/icons/<name>.{css,tsx,ts}` | An animated icon: its motion, and its drawing for React and for plain HTML.         |
| `tests/`                        | Unit tests for the pure logic and the rules the source must keep.                   |

Imports inside `src` keep their `.ts` and `.tsx` extensions; the registry build rewrites them and writes a JavaScript
twin of every TypeScript file. A file may import only from its own item and the items that item needs.

## Scripts

```sh
pnpm --filter @crumza/ui build       # writes src/core/brand.css and src/core/springs.css
pnpm --filter @crumza/ui typecheck
pnpm --filter @crumza/ui test
```

`src/core/brand.css` comes from the brand recipe in `src/lib/brand/recipe.ts`, and `src/core/springs.css` from `SPRING`
in `src/lib/motion/spring.ts`. Both are generated; never edit them by hand.

Adding a component or an icon: [CONTRIBUTING.md](../../CONTRIBUTING.md).
