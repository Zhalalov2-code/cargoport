import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LEN = { name: 120, company: 120, email: 200, message: 4000 };

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return Response.json({ error: "invalid_body" }, { status: 400 });
  }

  const { name, company, email, message, website } = body as Record<string, unknown>;

  // honeypot: настоящие посетители никогда не заполняют это скрытое поле
  if (typeof website === "string" && website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const safeCompany = typeof company === "string" ? company.trim() : "";

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !message.trim() ||
    !EMAIL_RE.test(email.trim()) ||
    name.length > MAX_LEN.name ||
    email.length > MAX_LEN.email ||
    message.length > MAX_LEN.message ||
    safeCompany.length > MAX_LEN.company
  ) {
    return Response.json({ error: "invalid_fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.CONTACT_TO;

  if (!apiKey || !from || !to) {
    console.error("Contact form: RESEND env vars are not configured");
    return Response.json({ error: "server_not_configured" }, { status: 500 });
  }

  const safeName = name.trim();
  const safeEmail = email.trim();
  const safeMessage = message.trim();

  const subjectName = safeCompany ? `${safeName} (${safeCompany})` : safeName;

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: safeEmail,
    subject: `New cargo request from ${subjectName}`,
    text: `Name: ${safeName}\n${safeCompany ? `Company: ${safeCompany}\n` : ""}Email: ${safeEmail}\n\n${safeMessage}`,
    html: `<p><strong>Name:</strong> ${escapeHtml(safeName)}</p>${
      safeCompany ? `<p><strong>Company:</strong> ${escapeHtml(safeCompany)}</p>` : ""
    }<p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p><p>${escapeHtml(safeMessage).replace(
      /\n/g,
      "<br/>"
    )}</p>`,
  });

  if (error) {
    console.error("Contact form: failed to send email", error);
    return Response.json({ error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
