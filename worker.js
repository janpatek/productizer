export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const target = url.searchParams.get("url");
    if (!target) return new Response("Missing ?url=", { status: 400 });
    const resp = await fetch(target, { headers: { "user-agent": "Mozilla/5.0" } });
    const body = await resp.text();
    return new Response(body, {
      status: resp.status,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "access-control-allow-origin": "*"
      }
    });
  }
}
