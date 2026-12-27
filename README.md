# Oxlint and Oxfmt config for ioBroker projects

Shared configuration for [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) (linter) and [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) (formatter). It replaces `@iobroker/eslint-config`, which uses ESLint and Prettier.

## Installation

Install the package via

```bash
npm i @iobroker/ox-config --save-dev
```

npm also installs these peer dependencies, so a project does not list them itself:

| Package           | Purpose                                              |
| ----------------- | ---------------------------------------------------- |
| `oxlint`          | Linter                                               |
| `oxlint-tsgolint` | Runs the lint rules that need type information       |
| `oxfmt`           | Formatter                                            |
| `typescript`      | TypeScript 7.1, provides `tsc` for the type checking |

Node.js 22.18 or newer is required.

**TypeScript 7.1 has no classic compiler API.** `require('typescript')` only returns the version, so tools that use this API do not work with it. The most common one is `ts-node`, see [Replace `ts-node`](#replace-ts-node). TypeScript 7 also rejects some old `tsconfig.json` options, for example `baseUrl` and `"moduleResolution": "node10"`.

## Getting started

Create an `oxlint.config.mts` in the root directory of the project:

```ts
import config from '@iobroker/ox-config';

export default {
    ...config,
    // more files to exclude from linting, see "Ignored files"
    ignorePatterns: [...config.ignorePatterns, '/admin/', '/test/'],
    // rules to change for this project
    rules: {
        // 'jsdoc/require-param': 'off',
    },
};
```

And an `oxfmt.config.mts` with the following content:

```ts
import config from '@iobroker/ox-config/oxfmt.config.mjs';

export default {
    ...config,
    ignorePatterns: [...config.ignorePatterns, '/admin/', '/test/'],
};
```

Add the scripts to `package.json`:

```json
{
    "scripts": {
        "lint": "oxlint && oxfmt --check",
        "format": "oxfmt"
    }
}
```

Things to know:

- **Use the file extension `.mts`.** Neither tool finds a `.mjs` config on its own. Both then use their own defaults without an error.
- **Spread the Oxlint config, do not put it into `extends`.** Oxlint does not take over `env` and `ignorePatterns` from `extends`, so it would report `process` and other Node.js globals as undefined in JavaScript files.
- **Keep `...config.ignorePatterns` if you set your own `ignorePatterns`,** otherwise the default patterns are lost. In the Oxfmt config they also limit Oxfmt to JavaScript and TypeScript files. Without them it formats JSON, Markdown, YAML, CSS and more.
- **List `node_modules` in `.gitignore`.** Oxlint skips the files that are listed there and has no built-in exclusion for `node_modules`.
- **Some rules for JavaScript files need an override.** The config switches some rules on or off for `.js`, `.cjs`, `.mjs` and `.jsx` files only, and such an override wins over `rules`. To change `no-undef` for example, use `overrides: [{ files: ['**/*.js'], rules: { 'no-undef': 'off' } }]`.
- **Editor:** install the [Oxc extension](https://oxc.rs/docs/guide/usage/linter/editors.html) instead of the ESLint and Prettier extensions.

## Ignored files

Both configs ignore these directories by default:

| Pattern    | Ignores                                                                                  |
| ---------- | ---------------------------------------------------------------------------------------- |
| `.*/`      | Hidden directories at any depth, for example `.claude/`, `.dev-server/` and `.vscode/`   |
| `/build/`  | The build output next to the config file                                                 |
| `/dist/`   | The build output next to the config file                                                 |

**Start a pattern for a directory with a slash.** `/lib/` ignores only the directory next to the config file. `lib/` ignores every directory with this name, also `src/lib/`, and nothing reports that these source files are not checked.

These files are not ignored by default, because it depends on the project whether they should be checked. Add the patterns that you need:

| Pattern                    | When to add it                                                                                  |
| -------------------------- | ----------------------------------------------------------------------------------------------- |
| `/admin/`                  | `admin` contains only build output and JSON config. Do not add it if you maintain source code there |
| `/test/`, `**/*.test.js`   | The tests should not be checked                                                                 |
| `**/adapter-config.d.ts`   | The file is generated or does not follow the rules                                              |
| `/*.config.*`              | The config files of tools should not be checked                                                 |

Other things to know:

- **Monorepos:** `/build/` does not match `packages/example/build/`. Add patterns like `/packages/*/build/`.
- **Frontend in a subdirectory with its own `oxlint.config.mts`:** Oxlint uses only the patterns of that config for the files there. Repeat a pattern like `**/*.test.js` there if needed.
- **Copies of the project in a hidden directory,** for example Git worktrees in `.claude/worktrees/`: add the directory to `.gitignore`. Oxlint also loads the config files in ignored directories, and stops with ``The `options.typeAware` option is only supported in the root config``. It does not do that for directories in `.gitignore`.
- **Start both tools without `-c`.** Patterns are relative to the directory of the config file, so with `-c node_modules/...` they do not match. With `-c`, Oxlint also does not use the config of a subdirectory.

To see which files Oxlint checks, run `npx oxlint --debug=files`.

## ES modules

If the project uses ES modules, use `esmConfig`. It includes the default config.

```ts
import { esmConfig } from '@iobroker/ox-config';

export default {
    ...esmConfig,
};
```

## ReactJS project

For a ReactJS project use `reactConfig`. It includes the default config.

```ts
import { reactConfig } from '@iobroker/ox-config';

export default {
    ...reactConfig,
};
```

If the `tsconfig.json` uses `"jsx": "react-jsx"`, switch off the rule `react/react-in-jsx-scope`.

If the frontend is a subdirectory of the adapter, for example `src-admin`, create an additional `oxlint.config.mts` there. Oxlint accepts `options` only in the root config, so remove them in the nested one:

```ts
import { reactConfig } from '@iobroker/ox-config';

export default {
    ...reactConfig,
    options: undefined,
};
```

The default ignore patterns apply to the subdirectory too, so `src-admin/build/` is ignored. The Oxfmt config in the root directory also applies to the subdirectory, so add the output directory there, for example `'/src-admin/build/'`.

One `oxlint` run in the root directory then checks backend and frontend, each with its own config. Do not exclude the subdirectory in the root config. Always start Oxlint in the root directory, because the type-aware rules are off if it is started in the subdirectory. A separate lint script for the frontend is not needed any more. The `rules` of the root config do not apply to the subdirectory, so repeat them there if needed.

To combine React and ESM rules, merge the `extends` of both configs. `reactConfig` has to come last, because it switches off a rule of the default config:

```ts
import { esmConfig, reactConfig } from '@iobroker/ox-config';

export default {
    ...reactConfig,
    extends: [...esmConfig.extends, ...reactConfig.extends],
};
```

## Migration from `@iobroker/eslint-config`

1. Make sure that `npm run lint` passes with the old setup, and commit.

2. Remove the old packages:

    ```bash
    npm uninstall @iobroker/eslint-config typescript ts-node
    ```

    Also remove every other ESLint and Prettier package. This command lists them:

    ```bash
    npm ls --depth=0 | grep -E "eslint|prettier"
    ```

    Then install the new package. This order is important: if an older `typescript` or a package like `typescript-eslint` is still in the project, the installation fails with `ERESOLVE`.

    ```bash
    npm i @iobroker/ox-config --save-dev
    ```

3. Create `oxlint.config.mts` and `oxfmt.config.mts` as shown in [Getting started](#getting-started), and move the settings over:

    | Old                                                 | New                                                                                     |
    | --------------------------------------------------- | --------------------------------------------------------------------------------------- |
    | `[...config, { ignores: [...] }]`                   | `ignorePatterns: [...config.ignorePatterns, ...]` in both config files, see [Ignored files](#ignored-files). Do not take over a frontend directory such as `src-admin/` |
    | `[...config, { rules: {...} }]`                     | `rules: {...}` in `oxlint.config.mts`                                                   |
    | `[...config, { files: [...], rules: {...} }]`       | `overrides: [{ files: [...], rules: {...} }]` in `oxlint.config.mts`                    |
    | `[...config, ...esmConfig]`                         | `...esmConfig`                                                                          |
    | `[...config, ...reactConfig]`                       | `...reactConfig`                                                                        |
    | `languageOptions.parserOptions` (`projectService`)  | Not needed, Oxlint finds the `tsconfig.json` of each file                               |
    | Rule prefix `@typescript-eslint/`                   | `typescript/`                                                                           |
    | Rule prefix `react-hooks/`                          | `react/`                                                                                |
    | Options in `prettier.config.mjs`                    | The same options in `oxfmt.config.mts`                                                  |
    | `.prettierignore`                                   | Still read by Oxfmt. Alternatively use `ignorePatterns` in `oxfmt.config.mts`           |

    Remove settings for rules that [do not exist in Oxlint](#differences-to-iobrokereslint-config).

4. Delete `eslint.config.mjs` and `prettier.config.mjs`, also in subdirectories such as `src-admin`. If the frontend has its own `package.json`, remove its `lint` script and `eslintConfig` section.

5. Change the scripts in `package.json`. ESLint reported format errors as part of `lint`. Oxlint does not, so `lint` has to call `oxfmt --check`, otherwise the CI no longer checks the format.

    ```json
    {
        "scripts": {
            "lint": "oxlint && oxfmt --check",
            "format": "oxfmt"
        }
    }
    ```

    Remove separate lint scripts for the frontend, and the steps in `.github/workflows` that call them. Remove jobs for Node.js versions below 22.18.

6. [Replace `ts-node`](#replace-ts-node) if the project uses it.

7. Run `npm run format` and commit the result separately, so the review of the other changes stays readable. Expect small changes, mostly a leading `|` in union types that span several lines.

8. Run `npm run lint`, the type check, the build and the tests. `npx oxlint --fix` fixes some of the lint findings.

`eslint-disable` comments can stay, Oxlint reads them, including the old rule names.

### Replace `ts-node`

[`tsx`](https://github.com/privatenumber/tsx) runs TypeScript files without the TypeScript compiler API. Like `ts-node` with `transpileOnly`, it does not check types, so keep a separate `tsc --noEmit` script.

```bash
npm i tsx --save-dev
```

| Old                                                    | New                                                 |
| ------------------------------------------------------ | --------------------------------------------------- |
| `"require": ["ts-node/register"]` in the mocha config  | `"require": ["tsx/cjs"]`                            |
| `ts-node script.ts`                                    | `tsx script.ts`                                     |
| `ts-node --project tsconfig.x.json script.ts`          | `tsx --tsconfig tsconfig.x.json script.ts`          |
| `node --loader ts-node/esm script.ts`                  | `node --import tsx script.ts`                       |
| Environment variable `TS_NODE_PROJECT=tsconfig.x.json` | Environment variable `TSX_TSCONFIG_PATH=tsconfig.x.json` |

Remove the `ts-node` section from the `tsconfig` files. Also search the source code and tests for `ts-node`, because it can be started with `spawn` or `npx` there.

### Differences to `@iobroker/eslint-config`

Imports that are used only as types have to be marked as type imports: `import type { A }`, or `import { type A, b }` in a mixed import. A statement that contains only types has to use `import type { A }`, because `import { type A }` can leave an empty import behind that still loads the module. Two commands change the existing imports. The second one is limited to one rule, because `--fix-suggestions` can change the behavior of the code for other rules:

```bash
npx oxlint --fix
npx oxlint -A all -D typescript/no-import-type-side-effects --fix-suggestions
```

Oxlint does not have these rules, so they are no longer checked. Remove them from your config:

- General: `no-dupe-args`, `no-octal`
- JSDoc: `require-jsdoc`, `check-alignment`, `check-param-names`, `check-types`, `check-values`, `escape-inline-tags`, `multiline-blocks`, `no-multi-asterisks`, `no-types`, `reject-any-type`, `reject-function-type`, `require-next-type`, `require-returns-check`, `require-yields-check`, `tag-lines`, `ts-no-empty-object-type`, `valid-types`
- Duplicate imports: `@/no-duplicate-imports`, use `import/no-duplicates` (already active)
- React: `no-deprecated`, `no-unused-class-component-methods`, and `config` and `gating` of `react-hooks`

`brace-style`, `quote-props` and `prettier/prettier` are covered by Oxfmt.

## Migration from an own ESLint configuration

For projects that never used `@iobroker/eslint-config` and have their own `eslint.config.js`/`.mjs` (flat config) or `.eslintrc.*` file.

1. Make sure that `npm run lint` passes with the old setup, and commit.

2. Remove TypeScript, ESLint, Prettier and all their plugins and configs. This command lists the direct dependencies in question:

    ```bash
    npm ls --depth=0 | grep -E "eslint|prettier|typescript|ts-node"
    ```

    Uninstall what is listed, for example:

    ```bash
    npm uninstall eslint @eslint/js @eslint/eslintrc @typescript-eslint/eslint-plugin @typescript-eslint/parser typescript-eslint eslint-config-prettier eslint-plugin-prettier prettier typescript ts-node
    ```

3. Install this package:

    ```bash
    npm i @iobroker/ox-config --save-dev
    ```

4. Create `oxlint.config.mts` and `oxfmt.config.mts` as shown in [Getting started](#getting-started). Start without own rules, and take over only what the project really needs:

    | Old                                                  | New                                                                         |
    | ---------------------------------------------------- | --------------------------------------------------------------------------- |
    | `.eslintignore`, `ignorePatterns`, `ignores`         | `ignorePatterns` in both config files, see [Ignored files](#ignored-files)  |
    | `env`, `languageOptions.globals`                     | `env` and `globals`. Node.js is already set, keep it with `...config.env`   |
    | `extends`, `plugins`, `parser`, `parserOptions`      | Not needed for the rules of this package                                    |
    | `rules`                                              | `rules`, with the prefix `typescript/` instead of `@typescript-eslint/`     |
    | `.prettierrc*`                                       | Prefer the shared format. Different options go into `oxfmt.config.mts`      |

    To check whether Oxlint knows a rule, run `npx oxlint --rules`.

5. Delete `.eslintrc.*`, `.eslintignore`, `eslint.config.*`, `.prettierrc*` and `prettier.config.*`. Remove `eslintConfig` and `prettier` sections from `package.json`.

6. Continue with step 5 of the [migration from `@iobroker/eslint-config`](#migration-from-iobrokereslint-config).

The shared rules are probably stricter than the old ones. If there are too many findings to fix at once, set these rules to `warn` in `oxlint.config.mts` and fix them step by step.

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

-   (@Apollon77) Oxlint and Oxfmt ignore hidden directories, `build` and `dist` by default. Projects with their own `ignorePatterns` in `oxlint.config.mts` have to add `...config.ignorePatterns` to get them

### 0.1.0 (2026-12-27)

-   (@Apollon77) initial release
