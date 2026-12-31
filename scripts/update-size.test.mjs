import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

test('an update over the air stays under the limit of 1000 files', () => {
  const { extra } = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8')).expo;
  const files = new Set(extra.updates.assetPatternsToBeBundled.flatMap((pattern) => globSync(pattern)));
  // Files of the packages come on top. With more than this, make a new store version and raise `content` in fingerprint.config.js.
  assert.ok(files.size < 950, `${files.size} files`);
});
