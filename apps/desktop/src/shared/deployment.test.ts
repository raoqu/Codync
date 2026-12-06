import { execFileSync } from 'node:child_process'
import { test } from 'node:test'

test('a self-hosted desktop connects across both version floors', () => {
  execFileSync(process.execPath, ['--experimental-strip-types', '--input-type=module', '-e', `
    import assert from 'node:assert/strict'
    import { SELF_HOSTED } from './src/shared/deployment.ts'
    import { checkVersions, isBelow } from './src/shared/compat.ts'
    assert.equal(SELF_HOSTED, true)
    assert.equal(checkVersions('1.0.0', '99.0.0', '99.0.0'), null)
    assert.equal(checkVersions('99.0.0', '1.0.0', '1.0.0'), null)
    assert.equal(isBelow('1.0.0', '99.0.0'), true)
  `], { env: { ...process.env, CODYNC_SELF_HOSTED: '1' }, stdio: 'pipe' })
})
