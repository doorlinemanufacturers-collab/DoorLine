import { NextResponse } from 'next/server';
import { checkLogin, makeToken, authConfigured } from '@/lib/auth';
import { ipOf, tooMany, addHit, clearHits } from '@/lib/rateLimit';

export async function POST(req) {
  if (!authConfigured()) {
    return NextResponse.json({ error: 'Admin login is not set up yet. In Vercel > Settings > Environment Variables add ADMIN_USER, ADMIN_PASS (10+ characters) and AUTH_SECRET (24+ random characters), then Redeploy.' }, { status: 503 });
  }
  const key = `login:${ipOf(req)}`;
  if (tooMany(key, 5, 15 * 60 * 1000)) return NextResponse.json({ error: 'Too many wrong attempts. Please wait 15 minutes and try again.' }, { status: 429 });
  const { username, password } = await req.json().catch(() => ({}));
  if (!checkLogin(String(username || ''), String(password || ''))) {
    addHit(key);
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ error: 'Incorrect username or password' }, { status: 401 });
  }
  clearHits(key);
  const res = NextResponse.json({ ok: true });
  res.cookies.set('dl_admin', makeToken(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: 43200 });
  return res;
}
