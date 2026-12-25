import config from '../../../oxfmt.config.mjs';

export default {
    ...config,
    ignorePatterns: [...config.ignorePatterns, 'build/'],
};
