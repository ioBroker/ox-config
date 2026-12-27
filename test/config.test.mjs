import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { test } from 'node:test';

const require = createRequire(import.meta.url);

/**
 * Runs a tool in a fixture directory. No config path is passed, so the tool has to discover the config file.
 *
 * @param {string} tool Name of the package and its binary
 * @param {string} fixture Directory below `fixtures`
 * @param {string[]} args Arguments for the tool
 * @returns {import('node:child_process').SpawnSyncReturns<string>} The finished process
 */
function run(tool, fixture, ...args) {
    const bin = path.join(path.dirname(require.resolve(`${tool}/package.json`)), 'bin', tool);
    const cwd = path.join(import.meta.dirname, 'fixtures', fixture);
    return spawnSync(process.execPath, [bin, ...args], { cwd, encoding: 'utf8' });
}

/**
 * @param {string} fixture Directory below `fixtures`
 * @returns {Record<string, string[]>} The sorted, unique rule names reported per file
 */
function lint(fixture) {
    const { stdout, stderr } = run('oxlint', fixture, '--format=json');
    assert.ok(stdout.startsWith('{'), `oxlint did not report JSON: ${stdout}${stderr}`);
    const findings = {};
    for (const { filename, code } of JSON.parse(stdout).diagnostics) {
        const file = path.basename(filename);
        findings[file] = [...new Set([...(findings[file] ?? []), code])].sort();
    }
    return findings;
}

test('default and nested React config report the expected rules', () => {
    assert.deepEqual(lint('project'), {
        'backend.ts': [
            'typescript(explicit-function-return-type)',
            'typescript(explicit-module-boundary-types)',
            'typescript(no-floating-promises)',
        ],
        'typeImports.ts': ['typescript(consistent-type-imports)', 'typescript(no-import-type-side-effects)'],
        'imports.ts': ['import(no-duplicates)', 'jsdoc(no-blank-blocks)'],
        'legacy.js': ['eslint(no-undef)', 'eslint(prefer-template)'],
        'common.cjs': ['eslint(no-undef)'],
        'module.mjs': ['eslint(no-undef)'],
        'view.jsx': ['eslint(no-undef)'],
        'List.tsx': ['react(jsx-key)', 'typescript(no-floating-promises)'],
    });
});

test('ESM config adds the module rules', () => {
    assert.deepEqual(lint('esm'), {
        'index.mjs': ['eslint(no-debugger)', 'unicorn(prefer-module)', 'unicorn(prefer-node-protocol)'],
    });
});

test('combined React and ESM config keeps the exceptions of the React config', () => {
    assert.deepEqual(lint('react-esm'), {
        'List.tsx': ['react(jsx-key)', 'unicorn(prefer-node-protocol)'],
    });
});

test('format config covers source files only', () => {
    const { stdout } = run('oxfmt', 'format', '--list-different');
    assert.deepEqual(stdout.trim().split(/\r?\n/).sort(), [
        'quoted.ts',
        'unformatted.cjs',
        'unformatted.cts',
        'unformatted.js',
        'unformatted.jsx',
        'unformatted.mjs',
        'unformatted.mts',
        'unformatted.ts',
        'unformatted.tsx',
    ]);
});

test('default ignore patterns skip hidden directories everywhere, output directories only next to the config file', () => {
    assert.deepEqual(lint('ignores'), {
        'kept1.js': ['eslint(no-debugger)'],
        'kept2.js': ['eslint(no-debugger)'],
        'kept3.js': ['eslint(no-debugger)'],
    });

    const { stdout } = run('oxfmt', 'ignores', '--list-different');
    assert.deepEqual(stdout.trim().split(/\r?\n/).sort(), [
        'src-admin/src/build/kept3.js',
        'src/build/kept1.js',
        'src/dist/kept2.js',
    ]);
});
