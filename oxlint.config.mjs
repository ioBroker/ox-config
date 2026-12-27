/** Glob patterns for JavaScript files */
const JS_SELECTOR = ['**/*.js', '**/*.cjs', '**/*.mjs', '**/*.jsx'];

/** Rules that need type information. JavaScript files are usually not part of a tsconfig, so they are off there. */
const typeAwareRules = {
    'typescript/await-thenable': 'error',
    'typescript/consistent-type-exports': 'error',
    'typescript/dot-notation': [
        'error',
        {
            allowPrivateClassPropertyAccess: true,
            allowProtectedClassPropertyAccess: true,
        },
    ],
    'typescript/no-array-delete': 'error',
    'typescript/no-base-to-string': 'error',
    'typescript/no-duplicate-type-constituents': 'error',
    'typescript/no-floating-promises': 'warn',
    'typescript/no-for-in-array': 'warn',
    'typescript/no-misused-promises': ['error', { checksVoidReturn: false }],
    'typescript/no-redundant-type-constituents': 'error',
    'typescript/no-unnecessary-type-assertion': 'error',
    'typescript/no-unsafe-unary-minus': 'error',
    'typescript/only-throw-error': 'error',
    'typescript/prefer-promise-reject-errors': 'error',
    'typescript/require-await': 'error',
    'typescript/restrict-plus-operands': 'error',
    'typescript/restrict-template-expressions': [
        'error',
        {
            allowNumber: true,
            allowBoolean: true,
            allowAny: true,
            allowNullish: true,
        },
    ],
};

/** Rules without type information that apply to TypeScript files only */
const tsOnlyRules = {
    'no-use-before-define': ['error', { functions: false, typedefs: false, classes: false }],
    'no-var': 'error',
    'prefer-const': 'error',
    'prefer-rest-params': 'error',
    'prefer-spread': 'error',
    'typescript/consistent-type-imports': [
        'error',
        {
            prefer: 'type-imports',
            fixStyle: 'inline-type-imports',
            disallowTypeAnnotations: false,
        },
    ],
    'typescript/explicit-function-return-type': [
        'error',
        {
            allowTypedFunctionExpressions: true,
            allowExpressions: true,
        },
    ],
    'typescript/explicit-module-boundary-types': ['error', { allowArgumentsExplicitlyTypedAsAny: true }],
    'typescript/no-import-type-side-effects': 'error',
    'typescript/no-inferrable-types': ['error', { ignoreProperties: true, ignoreParameters: true }],
    'typescript/no-require-imports': 'error',
};

/** Rules for JavaScript files, where the TypeScript compiler does not check names and types come from JSDoc */
const jsOnlyRules = {
    'jsdoc/check-tag-names': ['warn', { typed: false }],
    'no-redeclare': 'error',
    'no-undef': 'error',
};

/** Rules for all files */
const generalRules = {
    'constructor-super': 'error',
    curly: ['error', 'all'],
    'for-direction': 'error',
    'getter-return': 'error',
    'no-array-constructor': 'error',
    'no-async-promise-executor': 'error',
    'no-case-declarations': 'error',
    'no-class-assign': 'error',
    'no-compare-neg-zero': 'error',
    'no-cond-assign': 'error',
    'no-const-assign': 'error',
    'no-constant-binary-expression': 'error',
    'no-constant-condition': ['error', { checkLoops: 'allExceptWhileTrue' }],
    'no-control-regex': 'error',
    'no-debugger': 'error',
    'no-delete-var': 'error',
    'no-dupe-class-members': 'error',
    'no-dupe-else-if': 'error',
    'no-dupe-keys': 'error',
    'no-duplicate-case': 'error',
    'no-else-return': 'error',
    'no-empty': 'error',
    'no-empty-character-class': 'error',
    'no-empty-pattern': 'error',
    'no-empty-static-block': 'error',
    'no-ex-assign': 'error',
    'no-extra-boolean-cast': 'error',
    'no-fallthrough': 'error',
    'no-func-assign': 'error',
    'no-global-assign': 'error',
    'no-import-assign': 'error',
    'no-invalid-regexp': 'error',
    'no-irregular-whitespace': 'error',
    'no-loss-of-precision': 'error',
    'no-misleading-character-class': 'error',
    'no-new-native-nonconstructor': 'error',
    'no-nonoctal-decimal-escape': 'error',
    'no-obj-calls': 'error',
    'no-prototype-builtins': 'error',
    'no-regex-spaces': 'error',
    'no-self-assign': 'error',
    'no-setter-return': 'error',
    'no-shadow-restricted-names': 'error',
    'no-sparse-arrays': 'error',
    'no-this-before-super': 'error',
    'no-unreachable': 'error',
    'no-unsafe-finally': 'error',
    'no-unsafe-negation': 'error',
    'no-unsafe-optional-chaining': 'error',
    'no-unused-labels': 'error',
    'no-unused-private-class-members': 'error',
    'no-unused-vars': [
        'error',
        {
            ignoreRestSiblings: true,
            argsIgnorePattern: '^_',
            caughtErrors: 'all',
        },
    ],
    'no-useless-backreference': 'error',
    'no-useless-catch': 'error',
    'no-useless-escape': 'error',
    'no-with': 'error',
    'prefer-template': 'error',
    'require-yield': 'error',
    'use-isnan': 'error',
    'valid-typeof': 'error',
    'import/no-duplicates': 'error',
    'typescript/ban-ts-comment': [
        'error',
        {
            'ts-expect-error': false,
            'ts-ignore': true,
            'ts-nocheck': true,
            'ts-check': false,
        },
    ],
    'typescript/no-duplicate-enum-values': 'error',
    'typescript/no-empty-object-type': 'error',
    'typescript/no-extra-non-null-assertion': 'error',
    'typescript/no-misused-new': 'error',
    'typescript/no-namespace': 'error',
    'typescript/no-non-null-asserted-optional-chain': 'error',
    'typescript/no-unnecessary-type-constraint': 'error',
    'typescript/no-unsafe-function-type': 'error',
    'typescript/no-wrapper-object-types': 'error',
    'typescript/prefer-as-const': 'error',
    'typescript/prefer-namespace-keyword': 'error',
    'typescript/triple-slash-reference': 'error',
};

const jsdocRules = {
    'jsdoc/check-access': 'warn',
    'jsdoc/check-property-names': 'warn',
    'jsdoc/check-tag-names': ['warn', { typed: true }],
    'jsdoc/empty-tags': 'warn',
    'jsdoc/implements-on-classes': 'warn',
    'jsdoc/no-blank-blocks': 'error',
    'jsdoc/no-defaults': 'warn',
    'jsdoc/require-param': 'warn',
    'jsdoc/require-param-description': 'warn',
    'jsdoc/require-param-name': 'warn',
    'jsdoc/require-property': 'warn',
    'jsdoc/require-property-description': 'warn',
    'jsdoc/require-property-name': 'warn',
    'jsdoc/require-returns-description': 'warn',
    'jsdoc/require-throws-type': 'warn',
    'jsdoc/require-yields': 'warn',
    'jsdoc/require-yields-type': 'warn',
};

const esmRules = {
    'unicorn/prefer-module': 'error',
    'unicorn/prefer-node-protocol': 'error',
};

const reactRules = {
    'class-methods-use-this': 'warn',
    'react/display-name': 'error',
    'react/error-boundaries': 'error',
    'react/exhaustive-deps': 'warn',
    'react/globals': 'error',
    'react/immutability': 'error',
    'react/incompatible-library': 'warn',
    'react/jsx-key': 'error',
    'react/jsx-no-comment-textnodes': 'error',
    'react/jsx-no-duplicate-props': 'error',
    'react/jsx-no-target-blank': 'error',
    'react/jsx-no-undef': 'error',
    'react/no-children-prop': 'error',
    'react/no-danger-with-children': 'error',
    'react/no-direct-mutation-state': 'error',
    'react/no-find-dom-node': 'error',
    'react/no-render-return-value': 'error',
    'react/no-string-refs': 'error',
    'react/no-unescaped-entities': 'error',
    'react/no-unknown-property': 'error',
    'react/preserve-manual-memoization': 'error',
    'react/purity': 'error',
    'react/react-in-jsx-scope': 'error',
    'react/refs': 'error',
    'react/require-render-return': 'error',
    'react/rules-of-hooks': 'error',
    'react/set-state-in-effect': 'error',
    'react/set-state-in-render': 'error',
    'react/static-components': 'error',
    'react/unsupported-syntax': 'warn',
    'react/use-memo': 'error',
    'typescript/restrict-template-expressions': 'off',
};

/**
 * @param {object} rules Rules to switch off
 * @returns {Record<string, 'off'>} The same rule names, all set to `off`
 */
function allOff(rules) {
    return Object.fromEntries(Object.keys(rules).map(name => [name, 'off']));
}

/** @type {import('oxlint').OxlintConfig} */
const baseRuleSet = {
    plugins: ['typescript', 'import', 'jsdoc'],
    rules: { ...generalRules, ...jsdocRules, ...tsOnlyRules, ...typeAwareRules },
    overrides: [
        {
            files: JS_SELECTOR,
            rules: { ...jsOnlyRules, ...allOff(tsOnlyRules), ...allOff(typeAwareRules) },
        },
    ],
};

/** @type {import('oxlint').OxlintConfig} */
const esmRuleSet = { plugins: ['unicorn'], rules: esmRules };

/** @type {import('oxlint').OxlintConfig} */
const reactRuleSet = { plugins: ['react'], rules: reactRules };

/**
 * Config for ioBroker projects, to be spread into the `oxlint.config.mts` of a project.
 *
 * The rules are in `extends`, so `rules` and `overrides` of the project are merged with them. Oxlint does not
 * inherit `env` and `ignorePatterns` through `extends`, so they have to stay on the top level.
 *
 * @type {import('oxlint').OxlintConfig}
 */
const config = {
    // Only the listed rules are active, so an Oxlint update does not enable new ones
    categories: { correctness: 'off' },
    env: { builtin: true, node: true },
    options: { typeAware: true },
    // The leading slash limits a pattern to the directory of the config file, `build/` would also match `src/build/`
    ignorePatterns: ['.*/', '/build/', '/dist/'],
    extends: [baseRuleSet],
};

export default config;

/**
 * Config for projects that use ESM modules. Includes the default config.
 *
 * @type {import('oxlint').OxlintConfig}
 */
export const esmConfig = {
    ...config,
    extends: [baseRuleSet, esmRuleSet],
};

/**
 * Config for React projects. Includes the default config.
 *
 * @type {import('oxlint').OxlintConfig}
 */
export const reactConfig = {
    ...config,
    env: { builtin: true, browser: true, node: true },
    extends: [baseRuleSet, reactRuleSet],
};
