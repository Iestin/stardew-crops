# iestin.com/p/stardew-crops proxy

A Cloudflare Worker that serves the GitHub Pages build (`iestin.github.io/stardew-crops/`)
at `iestin.com/p/stardew-crops/`. Only that path goes through it; the rest of iestin.com is untouched.

## One-time setup (Cloudflare dashboard → iestin.com)

1. **DNS → Records:** set the `A` records for `iestin.com` to **Proxied** (orange cloud).
   Workers only run on proxied traffic.
2. **SSL/TLS → Overview:** set the mode to **Full**.
   Not "Flexible": GitHub Pages redirects HTTP to HTTPS, which loops forever with Flexible.
3. **Deploy the Worker** from this folder:
   ```sh
   npx wrangler login    # opens the browser to sign in to Cloudflare
   npx wrangler deploy   # creates the Worker and its iestin.com/p/stardew-crops* route
   ```

## Check

```sh
curl -I https://iestin.com/p/stardew-crops/   # expect 200
curl -I https://iestin.com/p/stardew-crops    # expect 301 to the version with a slash
```

The Worker rarely changes. App updates deploy to GitHub Pages on every push to `main`
and show up through the Worker automatically.
