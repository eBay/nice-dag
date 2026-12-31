const test = require('node:test');
const assert = require('node:assert/strict');
const { existsSync } = require('node:fs');
const { createRequire } = require('node:module');
const path = require('node:path');

const packageDir = path.join(__dirname, '..');
const packageJson = require('../package.json');
const packageRequire = createRequire(path.join(packageDir, 'package.json'));
const expectedExports = ['NiceDagEdges', 'NiceDagNodes', 'NiceDagRootView', 'useNiceDag'];

test('package entry files exist', () => {
  assert.ok(existsSync(path.resolve(packageDir, packageJson.main)), 'main entry is missing');
  assert.ok(existsSync(path.resolve(packageDir, packageJson.module)), 'module entry is missing');
  assert.ok(existsSync(path.resolve(packageDir, packageJson.exports['.'].require)), 'require export is missing');
  assert.ok(existsSync(path.resolve(packageDir, packageJson.exports['.'].import)), 'import export is missing');
});

test('require resolves the CommonJS entry', () => {
  const entry = packageRequire('@ebay/nice-dag-vue3');
  assert.deepEqual(Object.keys(entry).sort(), [...expectedExports].sort());
  assert.equal(
    packageRequire.resolve('@ebay/nice-dag-vue3'),
    path.resolve(packageDir, packageJson.exports['.'].require)
  );
  for (const name of expectedExports) {
    assert.notEqual(entry[name], undefined);
  }
});

test('import resolves the ESM entry', async () => {
  const entry = await import('@ebay/nice-dag-vue3');
  assert.deepEqual(Object.keys(entry).sort(), [...expectedExports].sort());
  for (const name of expectedExports) {
    assert.notEqual(entry[name], undefined);
  }
});
