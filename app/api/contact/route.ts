import { NextResponse } from "next/server";
import { CONTACT_INFO } from "@/lib/site";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  date?: unknown;
  eventType?: unknown;
  guests?: unknown;
  message?: unknown;
}

function asTrimmedString(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const name = asTrimmedString(body.name, 120);
  const email = asTrimmedString(body.email, 200);
  const phone = asTrimmedString(body.phone, 40);
  const date = asTrimmedString(body.date, 40);
  const eventType = asTrimmedString(body.eventType, 80);
  const guests = asTrimmedString(body.guests, 20);
  const message = asTrimmedString(body.message, 4000);

  if (!name || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please provide your name and a valid email address." },
      { status: 400 },
    );
  }

  const submission = {
    name,
    email,
    phone,
    date,
    eventType,
    guests,
    message,
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Unable to send your enquiry right now. Please email us directly." },
          { status: 502 },
        );
      }
      return NextResponse.json({ ok: true, delivered: true });
    } catch {
      return NextResponse.json(
        { error: "Unable to send your enquiry right now. Please email us directly." },
        { status: 502 },
      );
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL ?? CONTACT_INFO.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ?? "DAM Craft Events <onboarding@resend.dev>";

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `New event enquiry${eventType ? ` (${eventType})` : ""} — ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            phone ? `Phone: ${phone}` : null,
            date ? `Event date: ${date}` : null,
            eventType ? `Event type: ${eventType}` : null,
            guests ? `Approx. attendees: ${guests}` : null,
            "",
            message || "(No additional details provided)",
          ]
            .filter((line) => line !== null)
            .join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Unable to send your enquiry right now. Please email us directly." },
          { status: 502 },
        );
      }
      return NextResponse.json({ ok: true, delivered: true });
    } catch {
      return NextResponse.json(
        { error: "Unable to send your enquiry right now. Please email us directly." },
        { status: 502 },
      );
    }
  }

  const subject = encodeURIComponent(
    `Event enquiry${eventType ? `: ${eventType}` : ""} — ${name}`,
  );
  const mailBody = encodeURIComponent(
    [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      date ? `Event date: ${date}` : null,
      eventType ? `Event type: ${eventType}` : null,
      guests ? `Approx. attendees: ${guests}` : null,
      "",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n"),
  );

  return NextResponse.json({
    ok: true,
    delivered: false,
    mailtoUrl: `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${mailBody}`,
  });
}
