import config from '../../../oxfmt.config.mjs';

export default {
    ...config,
    ignorePatterns: [...config.ignorePatterns, '/own.js', '/src-admin/build/', '/src-admin/dist/'],
};
