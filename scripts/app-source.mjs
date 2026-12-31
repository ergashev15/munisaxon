/** Lets the tests import the app's own TypeScript: `@/` addresses, missing file endings and pictures. Import this first. */
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';

const src = new URL('../src/', import.meta.url);
let pictures = 0;
/** Every file gets a number of its own, as in the app: 0 would read as "no picture". */
globalThis.require ??= () => ++pictures;
registerHooks({
  resolve(name, context, next) {
    if (!name.startsWith('@/') && !(name.startsWith('.') && context.parentURL?.startsWith(src.href))) return next(name, context);
    const url = name.startsWith('@/') ? new URL(name.slice(2), src) : new URL(name, context.parentURL);
    const found = ['', '.ts', '/index.ts'].map((end) => new URL(url.href + end)).find((file) => /\.\w+$/.test(file.pathname) && existsSync(file));
    return next(found?.href ?? name, context);
  },
});
