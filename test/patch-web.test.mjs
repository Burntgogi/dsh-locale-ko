import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { resolvePatchTarget } from '../tools/rc5-paths.mjs'

const patcher = fileURLToPath(new URL('../tools/patch-web.mjs', import.meta.url))
const packageJson = '@deepseek-ai/dsh/package.json'
const managerFile = '@deepseek-ai/dsh-plugin-manager/lib/index.js'
const liveshare = '@deepseek-ai/dsh-experimental-liveshare'
const version = '{"version":"0.2.2-rc.5"}'
const manager = 'const koreanCatalogReadmes = {};\nfunction localizeCatalogReadme() {}\n'

function fixture(t) {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'rc5-patch-'))
  t.after(() => rmSync(directory, { recursive: true, force: true }))
  const modules = path.join(directory, 'node_modules')
  const outside = path.join(directory, 'node_modules-other')
  mkdirSync(modules)
  mkdirSync(outside)
  return { directory, modules, outside }
}

function write(root, file, content) {
  const target = path.join(root, file)
  mkdirSync(path.dirname(target), { recursive: true })
  writeFileSync(target, content)
}

function writeRc5Modules(modules) {
  write(modules, packageJson, version)
  write(modules, '@deepseek-ai/dsh-client-ui-model-selection/lib/client.js', 'const localizedEffortName=() => {};')
  write(modules, '@deepseek-ai/dsh-sandbox/lib/index.js', 'const koreanJustification = "";')
  write(modules, '@deepseek-ai/dsh-app-boot/lib/index.js', 'function readPluginMeta(specifier, parentURL) {}')
  write(modules, '@deepseek-ai/dsh-official-bundles/lib/index.js', 'const koreanCatalogMetadata = {};')
  write(modules, managerFile, manager)
  const billing = 'Incurs charges, paid by the account or API key chosen under Billing.'
  const descriptions = {
    'dsh-web-deepseek-api': ["Can't reach intranet or local addresses. " + billing, billing],
    'dsh-web-fetch-http': ['Free, and can reach intranet and local addresses. Does not support pages that need JavaScript or sign-in, or PDFs.'],
    'dsh-web-search-deepseek': [
      'No per-search charge, but every search uses extra model tokens. Requires a DeepSeek account or API key.',
      billing,
    ],
  }
  for (const [name, entries] of Object.entries(descriptions)) {
    const source = entries.map(text => `\tdescription = {\n\t\ten: "${text}",\n\t}\n`).join('')
    write(modules, `@deepseek-ai/${name}/lib/index.js`, source)
  }
  write(modules, liveshare + '/locale/en.json', '{}')
  write(modules, liveshare + '/README.md', '# LiveShare\n')
}

function run(modules) {
  const result = spawnSync(process.execPath, [patcher, modules], { encoding: 'utf8' })
  if (result.error) throw result.error
  return result
}

test('patches existing resources and creates translations under a linked root', t => {
  const { directory, modules } = fixture(t)
  writeRc5Modules(modules)
  const alias = path.join(directory, 'linked_modules')
  symlinkSync(modules, alias, 'junction')

  const result = run(alias)
  assert.equal(result.status, 0, result.stderr)
  const patchedManager = readFileSync(path.join(modules, managerFile), 'utf8')
  assert.notEqual(patchedManager, manager)
  const locale = JSON.parse(readFileSync(path.join(modules, liveshare, 'locale/ko.json'), 'utf8'))
  assert.equal(locale.meta.detail, 'README.ko.md')
  assert.ok(existsSync(path.join(modules, liveshare, 'README.ko.md')))

  const rerun = run(alias)
  assert.equal(rerun.status, 0, rerun.stderr)
  assert.equal(readFileSync(path.join(modules, managerFile), 'utf8'), patchedManager)
})

test('rejects traversal to a similarly named sibling of node_modules', t => {
  const { modules, outside } = fixture(t)
  write(outside, 'resource.js', 'outside')
  const root = realpathSync.native(modules)
  assert.throws(() => resolvePatchTarget(root, '../node_modules-other/resource.js'), /Path outside RC5 node_modules/)
})

test('rejects an external package directory before reading the version', t => {
  const { modules, outside } = fixture(t)
  write(outside, packageJson, version)
  symlinkSync(path.join(outside, '@deepseek-ai'), path.join(modules, '@deepseek-ai'), 'junction')

  const result = run(modules)
  assert.equal(result.status, 1)
  assert.match(result.stderr, /Path outside RC5 node_modules/)
})

test('rejects a missing output under an external directory link', t => {
  const { modules, outside } = fixture(t)
  symlinkSync(outside, path.join(modules, 'linked_package'), 'junction')
  const root = realpathSync.native(modules)
  assert.throws(() => resolvePatchTarget(root, 'linked_package/docs/README.ko.md'), /Path outside RC5 node_modules/)
  assert.ok(!existsSync(path.join(outside, 'docs')))
})

test('rejects a linked output file before modifying other package files', t => {
  const { modules, outside } = fixture(t)
  writeRc5Modules(modules)
  write(outside, 'README.ko.md', 'outside')
  const externalFile = path.join(outside, 'README.ko.md')
  const output = path.join(modules, liveshare, 'README.ko.md')
  try {
    symlinkSync(externalFile, output, 'file')
  } catch (error) {
    if (process.platform !== 'win32' || error.code !== 'EPERM') throw error
    return t.skip('Windows file symlinks require Developer Mode or elevation')
  }

  const result = run(modules)
  assert.equal(result.status, 1)
  assert.match(result.stderr, /Path outside RC5 node_modules/)
  assert.equal(readFileSync(externalFile, 'utf8'), 'outside')
  assert.equal(readFileSync(path.join(modules, managerFile), 'utf8'), manager)
  assert.ok(!existsSync(path.join(modules, liveshare, 'locale/ko.json')))
})

test('rejects a dangling output link without creating its destination', t => {
  const { modules, outside } = fixture(t)
  writeRc5Modules(modules)
  const externalFile = path.join(outside, 'README.ko.md')
  symlinkSync(externalFile, path.join(modules, liveshare, 'README.ko.md'), 'junction')

  const result = run(modules)
  assert.equal(result.status, 1)
  assert.match(result.stderr, /ENOENT.*README\.ko\.md/)
  assert.ok(!existsSync(externalFile))
  assert.equal(readFileSync(path.join(modules, managerFile), 'utf8'), manager)
})

test('preflights output paths before modifying other package files', t => {
  const { modules, outside } = fixture(t)
  writeRc5Modules(modules)
  symlinkSync(outside, path.join(modules, liveshare, 'README.ko.md'), 'junction')

  const result = run(modules)
  assert.equal(result.status, 1)
  assert.match(result.stderr, /Path outside RC5 node_modules/)
  assert.equal(readFileSync(path.join(modules, managerFile), 'utf8'), manager)
  assert.ok(!existsSync(path.join(modules, liveshare, 'locale/ko.json')))
})
