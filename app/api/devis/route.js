export async function POST(request) {
  const { texte, piege } = await request.json().catch(() => ({}));
  if (piege || typeof texte !== 'string' || !texte.trim() || texte.length > 1500) {
    return Response.json({ ok: false }, { status: 400 });
  }
  const { CALLMEBOT_PHONE, CALLMEBOT_APIKEY } = process.env;
  if (!CALLMEBOT_PHONE || !CALLMEBOT_APIKEY) {
    console.error('Clés manquantes dans .env.local');
    return Response.json({ ok: false }, { status: 500 });
  }
  const params = new URLSearchParams({ phone: CALLMEBOT_PHONE, text: texte, apikey: CALLMEBOT_APIKEY });
  try {
    const res = await fetch(`https://api.callmebot.com/whatsapp.php?${params}`, { signal: AbortSignal.timeout(15000) });
    const reponse = await res.text();
    const ok = res.ok && /queued|message sent/i.test(reponse);
    if (!ok) console.error('CallMeBot :', res.status, reponse);
    return Response.json({ ok }, { status: ok ? 200 : 502 });
  } catch (e) {
    console.error(e);
    return Response.json({ ok: false }, { status: 502 });
  }
}
