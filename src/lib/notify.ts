const NOTIFY_URL = process.env.NEXT_PUBLIC_NOTIFY_URL || '';

export interface NotifyPayload {
  eventType: string;
  title: string;
  message?: string;
  details?: string;
}

export async function sendTelegramEvent(payload: NotifyPayload): Promise<boolean> {
  if (!NOTIFY_URL) return false;
  try {
    const res = await fetch(NOTIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projectId: 'WLE-2026-0009-WetMaGyi-Birthday',
        ...payload,
      }),
    });
    if (!res.ok) return false;
    const data = (await res.json().catch(() => ({ ok: false }))) as { ok?: boolean };
    return Boolean(data.ok);
  } catch {
    return false;
  }
}
