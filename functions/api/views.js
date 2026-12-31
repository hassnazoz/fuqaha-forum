export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const slug = url.searchParams.get('slug');
  if (!slug) return Response.json({ count: 0 });

  const row = await env.DB.prepare('SELECT count FROM views WHERE slug = ?').bind(slug).first();
  return Response.json({ count: row ? row.count : 0 });
}

export async function onRequestPost({ request, env }) {
  try {
    const { slug } = await request.json();
    if (!slug) return Response.json({ count: 0 }, { status: 400 });

    await env.DB.prepare(
      'INSERT INTO views (slug, count) VALUES (?, 1) ON CONFLICT(slug) DO UPDATE SET count = count + 1'
    ).bind(slug).run();

    const row = await env.DB.prepare('SELECT count FROM views WHERE slug = ?').bind(slug).first();
    return Response.json({ count: row ? row.count : 1 });
  } catch (e) {
    return Response.json({ count: 0 }, { status: 500 });
  }
}
