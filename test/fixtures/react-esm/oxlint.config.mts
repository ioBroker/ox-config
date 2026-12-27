import { esmConfig, reactConfig } from '../../../oxlint.config.mjs';

export default {
    ...reactConfig,
    extends: [...esmConfig.extends, ...reactConfig.extends],
};
