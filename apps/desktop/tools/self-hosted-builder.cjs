const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const { parse } = require('yaml')

if (process.env.CODYNC_SELF_HOSTED !== '1') throw new Error('Set CODYNC_SELF_HOSTED=1 before building a self-hosted app')
const base = parse(readFileSync(join(__dirname, '../electron-builder.yml'), 'utf8'))
module.exports = {
  ...base,
  publish: null,
  mac: {
    ...base.mac,
    target: [{ target: 'zip', arch: ['arm64'] }],
    artifactName: 'codync-self-hosted-macos-arm64.${ext}',
    identity: null,
    notarize: false,
  },
}
