import nodemailer from "nodemailer";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  recaptchaToken?: unknown;
};
function normalizeField(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}
function getBooleanEnv(value: string | undefined, fallback: boolean) {
  if (!value) return fallback;
  return value.toLowerCase() === "true";
}
function getRequiredEnv(name: string) {
  const value = process.env[name];
  return value?.trim() ? value.trim() : null;
}
export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { message: "Invalid request payload." },
      { status: 400 },
    );
  }
  const name = normalizeField(payload.name);
  const email = normalizeField(payload.email);
  const message = normalizeField(payload.message);
  const recaptchaToken = normalizeField(payload.recaptchaToken);
  const fieldErrors: Record<string, string> = {};
  if (!name) {
    fieldErrors.name = "Please enter your name.";
  }
  if (!email) {
    fieldErrors.email = "Please enter your email address.";
  } else if (!emailPattern.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!message) {
    fieldErrors.message = "Please enter a short message.";
  }
  if (message.length > 5000) {
    fieldErrors.message = "Please keep your message under 5000 characters.";
  }
  if (!recaptchaToken) {
    return Response.json(
      { message: "reCAPTCHA verification is required." },
      { status: 400 },
    );
  }
  if (Object.keys(fieldErrors).length > 0) {
    return Response.json(
      {
        message: "Please correct the highlighted fields.",
        fieldErrors,
      },
      { status: 400 },
    );
  }
  const host = getRequiredEnv("SMTP_HOST");
  const portValue = getRequiredEnv("SMTP_PORT");
  const user = getRequiredEnv("SMTP_USER");
  const pass = getRequiredEnv("SMTP_PASS");
  const from = getRequiredEnv("CONTACT_FROM_EMAIL") ?? user;
  const to = getRequiredEnv("CONTACT_TO_EMAIL") ?? from;
  const recaptchaSecret = getRequiredEnv("RECAPTCHA_SECRET_KEY");
  const recaptchaThreshold =
    Number(process.env.RECAPTCHA_MIN_SCORE ?? "0.5") || 0.5;
  if (
    !host ||
    !portValue ||
    !user ||
    !pass ||
    !from ||
    !to ||
    !recaptchaSecret
  ) {
    return Response.json(
      {
        message:
          "Contact delivery is not configured yet. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, and RECAPTCHA_SECRET_KEY on the server.",
      },
      { status: 500 },
    );
  }
  const verificationResponse = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        secret: recaptchaSecret,
        response: recaptchaToken,
      }),
    },
  );
  const verificationResult = (await verificationResponse.json()) as {
    success?: boolean;
    score?: number;
    action?: string;
  };

  // ✅ MOVED: log before the check so you always see the result
  console.log("reCAPTCHA result:", JSON.stringify(verificationResult));

  if (
    !verificationResult.success ||
    // ✅ FIXED: only reject if action is present but wrong, not if it's missing
    (verificationResult.action !== undefined &&
      verificationResult.action !== "contact_form_submit") ||
    (verificationResult.score ?? 0) < recaptchaThreshold
  ) {
    return Response.json(
      {
        message:
          "reCAPTCHA verification failed. Please refresh the page and try again.",
      },
      { status: 400 },
    );
  }
  const port = Number(portValue);
  if (Number.isNaN(port)) {
    return Response.json(
      { message: "SMTP_PORT must be a valid number." },
      { status: 500 },
    );
  }
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: getBooleanEnv(process.env.SMTP_SECURE, port === 465),
    auth: {
      user,
      pass,
    },
  });
  try {
    await transporter.sendMail({
      from: `MK Technologies Website <${from}>`,
      to,
      replyTo: email,
      subject: `New contact enquiry from ${name}`,
      text: [
        "New contact enquiry received from the MK Technologies website.",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <p>New contact enquiry received from the MK Technologies website.</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });
    return Response.json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("Contact form delivery failed:", error);
    return Response.json(
      {
        message:
          "We could not send your message right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}
function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}