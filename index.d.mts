import type { HashElement, ResolvedOptions } from './types/public.js';
import type { ParsedArgs } from './types/internal.js';
export type Options = import('./types/public.js').Options;
export type HashedElement = import('./types/public.js').HashedElement;
export type HashCallback = import('./types/public.js').HashCallback;
/**
 * @param {typeof import("node:fs")} fs
 * @returns {HashElement}
 */
export declare function prep(fs: typeof import("node:fs")): HashElement;
/**
 * @param {IArguments | Array<string|Options|HashCallback|undefined>} args
 * @returns {Promise<ParsedArgs>}
 */
export declare function parseParameters(args: IArguments | Array<string | Options | HashCallback | undefined>): Promise<ParsedArgs>;
export declare const hashElement: HashElement;
declare const _default: {
    defaults: ResolvedOptions;
    hashElement: HashElement;
};
export default _default;
