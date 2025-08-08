# Productizer – one‑file app + proxy deploy

## Option A: Vercel (static hosting + simple proxy)
1) Create a new Git repo with these files, or drag‑and‑drop the folder in Vercel dashboard.
2) `vercel` (CLI) or click *Deploy*.  
3) After deploy, set your proxy prefix in Settings inside the app to:  
   `https://<your-vercel-domain>/api/proxy?url=`

## Option B: Cloudflare Worker (CORS proxy)
1) Install Wrangler: `npm i -g wrangler`
2) Login: `wrangler login`
3) Deploy: `wrangler deploy`
4) Copy the URL (e.g. `https://productizer-proxy.yourname.workers.dev/?url=`)  
   and put it into **Settings → HTML Fetch Prefix** in the app.

## Local quick test
- Open `index.html` in a browser. For sites with CORS, use a public read‑only proxy (for testing only):  
  `https://r.jina.ai/http://`

## Notes
- Respect target sites' Terms of Service when fetching HTML.
- The proxy returns raw HTML only, no scripts or assets are proxied.
- You can easily harden the proxy by whitelisting your own domains.


**Update:** The proxy now URL-encodes the target (`encodeURIComponent`) to handle links with query parameters like `?utm=...`.
