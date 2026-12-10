import { NextResponse } from 'next/server';
import { addLead, redisReady } from '@/lib/redis';
import { ipOf, tooMany, addHit } from '@/lib/rateLimit';

export async function POST(req) {
  try {
    const ipKey = `inq:${ipOf(req)}`;
    if (tooMany(ipKey, 8, 60 * 60 * 1000)) return NextResponse.json({ ok: false, error: 'Too many requests. Please try again later.' }, { status: 429 });
    addHit(ipKey);
    const raw = await req.text();
    if (raw.length > 6000) return NextResponse.json({ ok: false, error: 'Message too long' }, { status: 413 });
    const b = JSON.parse(raw);
    if (b.website) return NextResponse.json({ ok: true }); // honeypot
    const clean = (v, n) => String(v || '').replace(/[<>]/g, '').trim().slice(0, n);
    const lead = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: clean(b.name, 80), shop: clean(b.shop, 100), city: clean(b.city, 60), phone: clean(b.phone, 30), msg: clean(b.msg, 1000), source: clean(b.source, 40), date: new Date().toISOString() };
    if (!lead.name || !lead.phone) return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
    if (redisReady()) await addLead(lead);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
