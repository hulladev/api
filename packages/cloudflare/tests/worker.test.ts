import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { Miniflare } from 'miniflare'
import { expect, test } from 'vitest'

test('a statically mounted Worker starts before any request context exists', async () => {
  const entry = fileURLToPath(new URL('./worker.ts', import.meta.url))
  const script = execFileSync('bun', ['build', entry, '--target=browser'], { encoding: 'utf8' })
  const worker = new Miniflare({ modules: true, script, bindings: { region: 'eu' }, compatibilityDate: '2025-11-18' })
  try {
    const response = await worker.dispatchFetch('https://worker.test/health')
    expect(await response.json()).toBe('eu')
  } finally {
    await worker.dispose()
  }
})
