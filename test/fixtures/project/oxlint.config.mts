import config from '../../../oxlint.config.mjs';

export default {
    ...config,
    ignorePatterns: ['ignored.js'],
    rules: {
        'typescript/no-namespace': 'off',
    },
};
