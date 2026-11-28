import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const company = String(body?.company ?? '').trim();
    const message = String(body?.message ?? '').trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
    if (!webhookUrl) {
      return NextResponse.json(
        { error: 'Form storage is not configured yet. Please email invitrolifescience@gmail.com directly.' },
        { status: 503 }
      );
    }

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ name, email, company, message }),
      redirect: 'manual',
    });

    // Google Apps Script executes doPost and responds with 302 to script.googleusercontent.com
    if (res.status === 302 || res.status === 301) {
      const location = res.headers.get('location') || '';
      if (location.includes('accounts.google.com')) {
        return NextResponse.json(
          { error: 'Google Sheet access is restricted. In Apps Script, set "Who has access" to "Anyone".' },
          { status: 502 }
        );
      }
      if (location.includes('script.googleusercontent.com')) {
        const finalRes = await fetch(location, { method: 'GET' });
        if (finalRes.ok) {
          return NextResponse.json({ ok: true });
        }
      }
      return NextResponse.json({ ok: true });
    }

    if (!res.ok) {
      console.error('Google Sheet webhook error:', res.status, await res.text().catch(() => ''));
      return NextResponse.json(
        { error: `Failed to save message (HTTP ${res.status}). Please email invitrolifescience@gmail.com.` },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request.' },
      { status: 400 }
    );
  }
}
