import { CARS } from '../src/data/cars.js';
import { localAnswer, SYSTEM_PROMPT, type Answer } from '../src/lib/answers.js';

interface InMsg {
  role: 'user' | 'assistant';
  content: string;
}

const MODEL = process.env.CHAT_MODEL || 'openai/gpt-4.1-mini';

function parseReply(text: string): Answer {
  const m = text.match(/CARROS:\s*([a-z0-9,\-\s]+)\s*$/i);
  const cars = m ? m[1].split(',').map((s) => s.trim()).filter((s) => CARS.some((c) => c.slug === s)) : undefined;
  const reply = text.replace(/CARROS:[^\n]*$/i, '').replace(/[*#_`]/g, '').trim();
  return { reply, cars: cars?.length ? cars : undefined };
}

export async function handleChat(req: Request): Promise<Response> {
  let messages: InMsg[] = [];
  try {
    const body = (await req.json()) as { messages?: InMsg[] };
    messages = (body.messages ?? [])
      .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
  } catch {
    return Response.json({ error: 'Pedido inválido' }, { status: 400 });
  }
  const last = [...messages].reverse().find((m) => m.role === 'user');
  if (!last) return Response.json({ error: 'Envie uma pergunta' }, { status: 400 });

  const token = process.env.AI_GATEWAY_API_KEY || req.headers.get('x-vercel-oidc-token') || process.env.VERCEL_OIDC_TOKEN;
  if (token) {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 12000);
      const r = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
        method: 'POST',
        signal: ctrl.signal,
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        body: JSON.stringify({ model: MODEL, temperature: 0.3, max_tokens: 350, messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages] }),
      });
      clearTimeout(t);
      if (r.ok) {
        const j = (await r.json()) as { choices?: { message?: { content?: string } }[] };
        const text = j.choices?.[0]?.message?.content;
        if (text) return Response.json({ ...parseReply(text), source: 'ia' });
      }
    } catch {
      /* cai para o motor local */
    }
  }
  return Response.json({ ...localAnswer(last.content), source: 'local' });
}
