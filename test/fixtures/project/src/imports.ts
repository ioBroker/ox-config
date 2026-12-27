import { save } from './backend';
import { untyped } from './backend';

/** */
export const all = [save, untyped];
export const annotated: import('./types').First = { value: 1 };
