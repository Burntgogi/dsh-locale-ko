import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('Korean bundle registers the source dictionaries and releases them before the language', () => {
  let plugin;
  const window = { __ModuleLoader__: { load(entry) { plugin = entry.factory(); } } };
  runInNewContext(readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8'), { window });
  const registered = new Map();
  const cleanup = [];
  let language;
  plugin.apply({
    effect(setup) { cleanup.push(setup()); },
    locale: {
      addLanguage({ id, fallback }) {
        assert.equal(id, 'ko');
        assert.equal(fallback, 'en');
        language = id;
        return () => { assert.equal(registered.size, 0); language = undefined; };
      },
      register(ns, dicts) {
        assert.equal(language, 'ko');
        assert.ok(!registered.has(ns));
        registered.set(ns, dicts.ko);
        return () => registered.delete(ns);
      },
    },
  });
  const dir = new URL('../locale/ko/', import.meta.url);
  const files = readdirSync(dir).filter(name => name.endsWith('.json'));
  assert.equal(registered.size, files.length);
  for (const file of files) {
    const expected = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
    assert.deepEqual(JSON.parse(JSON.stringify(registered.get(file.slice(0, -5)))), expected);
  }
  assert.match(registered.get('sessionAutoResume')['progress.running'], /\{done\}/);
  for (const dispose of cleanup.reverse()) dispose();
  assert.equal(language, undefined);
});
