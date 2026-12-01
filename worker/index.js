/**
 * Serves the GitHub Pages build at iestin.com/p/stardew-crops/.
 *
 * GitHub Pages can't host a repo under another repo's domain at a subpath, so this Worker sits
 * in front of iestin.com (via Cloudflare) and fetches matching requests from GitHub instead.
 */

export const PREFIX = '/p/stardew-crops'
export const ORIGIN = 'https://iestin.github.io/stardew-crops'

/** Request headers worth passing on: caching and compression. Host/cookies stay behind. */
const FORWARDED_HEADERS = ['accept', 'accept-encoding', 'if-none-match', 'if-modified-since']

/** Maps "/p/stardew-crops/assets/x.js" to "https://iestin.github.io/stardew-crops/assets/x.js". */
export function originUrl(url) {
  return ORIGIN + url.pathname.slice(PREFIX.length) + url.search
}

/** Turns a GitHub redirect back into an iestin.com one, so visitors never land on github.io. */
export function publicLocation(location, requestUrl) {
  if (!location?.startsWith(ORIGIN)) return location
  return requestUrl.origin + PREFIX + location.slice(ORIGIN.length)
}

export default {
  async fetch(request) {
    const url = new URL(request.url)

    // Without the trailing slash, relative asset URLs (./assets/...) would resolve to /p/assets/.
    if (url.pathname === PREFIX) {
      return Response.redirect(`${url.origin}${PREFIX}/${url.search}`, 301)
    }
    // The route should only send us our own paths, but pass anything else through untouched.
    if (!url.pathname.startsWith(`${PREFIX}/`)) return fetch(request)

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } })
    }

    const headers = new Headers()
    for (const name of FORWARDED_HEADERS) {
      const value = request.headers.get(name)
      if (value) headers.set(name, value)
    }

    const upstream = await fetch(originUrl(url), { method: request.method, headers, redirect: 'manual' })
    const response = new Response(upstream.body, upstream)
    const location = response.headers.get('location')
    if (location) response.headers.set('location', publicLocation(location, url))
    return response
  },
}
