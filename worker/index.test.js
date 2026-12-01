import { afterEach, describe, expect, it, vi } from 'vitest'
import worker, { originUrl, publicLocation } from './index.js'

afterEach(() => vi.unstubAllGlobals())

function stubOrigin(response) {
  const fetchMock = vi.fn().mockResolvedValue(response)
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

describe('url mapping', () => {
  it('maps public paths to GitHub Pages', () => {
    expect(originUrl(new URL('https://iestin.com/p/stardew-crops/assets/a.js?v=1'))).toBe(
      'https://iestin.github.io/stardew-crops/assets/a.js?v=1',
    )
  })

  it('rewrites GitHub redirects back to iestin.com', () => {
    const request = new URL('https://iestin.com/p/stardew-crops/x')
    expect(publicLocation('https://iestin.github.io/stardew-crops/x/', request)).toBe(
      'https://iestin.com/p/stardew-crops/x/',
    )
    expect(publicLocation('https://example.com/', request)).toBe('https://example.com/')
  })
})

describe('worker', () => {
  it('adds the trailing slash so relative assets resolve', async () => {
    const response = await worker.fetch(new Request('https://iestin.com/p/stardew-crops'))
    expect(response.status).toBe(301)
    expect(response.headers.get('location')).toBe('https://iestin.com/p/stardew-crops/')
  })

  it('serves the page from GitHub Pages without forwarding cookies', async () => {
    const fetchMock = stubOrigin(new Response('<html>', { status: 200 }))
    const request = new Request('https://iestin.com/p/stardew-crops/', {
      headers: { cookie: 'secret=1', accept: 'text/html' },
    })
    const response = await worker.fetch(request)

    expect(await response.text()).toBe('<html>')
    const [target, init] = fetchMock.mock.calls[0]
    expect(target).toBe('https://iestin.github.io/stardew-crops/')
    expect(init.headers.get('cookie')).toBeNull()
    expect(init.headers.get('accept')).toBe('text/html')
  })

  it('rejects anything other than GET and HEAD', async () => {
    const request = new Request('https://iestin.com/p/stardew-crops/', { method: 'POST' })
    expect((await worker.fetch(request)).status).toBe(405)
  })
})
