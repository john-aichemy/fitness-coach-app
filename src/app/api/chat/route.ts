import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const webhookUrl = "https://n8n.srv1501250.hstgr.cloud/webhook/fitness-coach";

  let body: { message: string; sessionId: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!body.message?.trim() || !body.sessionId) {
    return NextResponse.json({ error: "message and sessionId required" }, { status: 400 });
  }

  const n8nRes = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: body.message.trim(), sessionId: body.sessionId }),
  });

  if (!n8nRes.ok) {
    return NextResponse.json({ error: "Coach unavailable" }, { status: 502 });
  }

  const data = await n8nRes.json();
  return NextResponse.json({ response: data.response });
}
