import assert from 'node:assert/strict'
import { lstatSync, realpathSync } from 'node:fs'
import path from 'node:path'

function assertInside(root, target) {
  const prefix = root.endsWith(path.sep) ? root : root + path.sep
  assert.ok(target !== root && target.startsWith(prefix), `Path outside RC5 node_modules: ${target}`)
}

// The caller supplies the canonical node_modules root.
export function resolvePatchTarget(root, file) {
  const target = path.resolve(root, file)
  assertInside(root, target)

  let existing = target
  while (true) {
    let physical
    try {
      physical = realpathSync.native(existing)
    } catch (error) {
      // A missing translation can be created under a verified parent.
      // A dangling symlink is an existing entry and must fail closed.
      if (existing === root || error.code !== 'ENOENT' ||
        lstatSync(existing, { throwIfNoEntry: false })) throw error
      existing = path.dirname(existing)
      continue
    }
    const resolved = path.resolve(physical, path.relative(existing, target))
    assertInside(root, resolved)
    return resolved
  }
}
