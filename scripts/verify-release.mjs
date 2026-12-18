import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

// Keep the fixture under the repository so the copied script resolves semver.
const root = fs.mkdtempSync(path.join(import.meta.dirname, '.release-'))
try {
  fs.mkdirSync(path.join(root, 'scripts'))
  const script = 'scripts/check-release-version.mjs'
  fs.copyFileSync(new URL('./check-release-version.mjs', import.meta.url), path.join(root, script))
  fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ name: 'fixture', version: '1.0.0-rc.2', private: true }))

  const run = version => spawnSync(process.execPath, [script, version], { cwd: root, encoding: 'utf8' })
  for (const version of ['1.0.0-rc.10', '1.0.0', '2.0.0-alpha.1']) {
    const result = run(version)
    assert.equal(result.status, 0, result.stderr)
  }
  for (const version of ['0.9.9', '1.0.0-rc.1', '1.0.0-rc.2']) {
    const result = run(version)
    assert.equal(result.status, 1, version)
    assert.match(result.stderr, /is not greater than/)
  }
  for (const version of ['', '2.0.0-rc..1', '2.0.0-rc.01', '02.0.0', 'v2.0.0', '2.0.0+build', ' 2.0.0']) {
    const result = run(version)
    assert.equal(result.status, 1, version)
    assert.match(result.stderr, /is not a version/)
  }
}
finally {
  fs.rmSync(root, { recursive: true, force: true })
}
