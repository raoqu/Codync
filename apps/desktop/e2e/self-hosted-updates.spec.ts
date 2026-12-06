import { test, expect } from '@playwright/test'
import { resolve } from 'node:path'
import { attach } from './sandbox.ts'

test('a self-hosted desktop keeps both version directions connected', async () => {
  test.skip(process.env.CODYNC_SELF_HOSTED !== '1', 'requires the self-hosted build')
  const { browser, page } = await attach()
  try {
    const result = await page.evaluate(async (path) => {
      const { BotMirror } = await import(path) as typeof import('../src/renderer/store/bot-mirror')
      const mirror = Object.assign(Object.create(BotMirror.prototype), {
        appVersion: '1.0.0',
        unreadable: true,
        hostVersion: { version: '99.0.0', minApp: '99.0.0' },
      }) as InstanceType<typeof BotMirror>
      const newerHost = mirror.mismatch
      mirror.hostVersion = { version: '1.0.0', minApp: '0.0.0' }
      return { newerHost, olderHost: mirror.mismatch, olderHostLeadChoice: mirror.hasLeadChoice }
    }, `/@fs${resolve(__dirname, '../src/renderer/store/bot-mirror.ts')}`)
    expect(result).toEqual({ newerHost: null, olderHost: null, olderHostLeadChoice: false })
    const updates = await page.evaluate(() => window.codync.updates.state())
    expect(updates.supported).toBe(false)
    expect(updates.autoCheck).toBe(false)
    expect(updates.autoDownload).toBe(false)
  } finally {
    await browser.close()
  }
})
