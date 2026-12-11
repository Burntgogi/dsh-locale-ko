import assert from 'node:assert/strict'
import { readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { presentationFiles } from './presentation.mjs'
import { resolvePatchTarget } from './rc5-paths.mjs'

assert.equal(process.argv.length, 3, 'Usage: node tools/patch-web.mjs <RC5 node_modules directory>')
const modules = realpathSync.native(process.argv[2])
const read = file => readOptional(resolvePatchTarget(modules, file))

function readOptional(target) {
  try {
    return readFileSync(target, 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}
assert.equal(JSON.parse(read('@deepseek-ai/dsh/package.json')).version, '0.2.2-rc.5')
const files = presentationFiles(read)
// Check all destinations before modifying any package file.
const patches = Array.from(files, ([file, content]) => {
  const target = resolvePatchTarget(modules, file)
  return { target, content, original: readOptional(target) }
})
for (const { target, content, original } of patches) {
  if (original !== content) {
    writeFileSync(target, content, { flag: original === undefined ? 'wx' : 'w' })
  }
}
console.log(`RC5 display resources checked: ${files.size}`)
