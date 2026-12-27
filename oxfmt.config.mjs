/** @type {import('oxfmt').OxfmtConfig} */
export default {
    printWidth: 120,
    semi: true,
    tabWidth: 4,
    useTabs: false,
    trailingComma: 'all',
    singleQuote: true,
    singleAttributePerLine: true,
    endOfLine: 'lf',
    bracketSpacing: true,
    arrowParens: 'avoid',
    quoteProps: 'as-needed',
    sortPackageJson: false,
    // Oxfmt formats every file type it knows, ioBroker projects only format source code. The patterns ignore all
    // files, then include directories and source files again. Hidden and output directories stay ignored.
    ignorePatterns: [
        '*',
        '!*/',
        '!*.js',
        '!*.cjs',
        '!*.mjs',
        '!*.jsx',
        '!*.ts',
        '!*.cts',
        '!*.mts',
        '!*.tsx',
        '.*/',
        '/build/',
        '/dist/',
    ],
};
