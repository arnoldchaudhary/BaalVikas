// Zero-dependency Resend HTTP email sender (reliable on Render free tier — no SMTP port blocks).
// Falls back to server console logging only when NODE_ENV !== "production" and RESEND_API_KEY is unset.

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildCodeTemplate({ name, code, purpose }) {
  const isReset = purpose === "RESET_PASSWORD";
  const subject = isReset
    ? `${code} is your BaalVikas password reset code`
    : `${code} is your BaalVikas email verification code`;
  const heading = isReset ? "Reset your password" : "Verify your email";
  const intro = isReset
    ? "Use this 6-digit code to reset your BaalVikas password. It expires in 15 minutes."
    : "Use this 6-digit code to verify your email address for BaalVikas. It expires in 15 minutes.";
  const safeName = escapeHtml(name || "there");

  const text = [
    `Namaste ${name || "there"},`,
    "",
    intro,
    "",
    `Your code: ${code}`,
    "",
    "If you did not request this, you can safely ignore this email.",
    "",
    "— BaalVikas · Montessori Management",
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background:#FAF8F5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1E1C19;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:480px;margin:0 auto;background:#FFFFFF;border-radius:16px;border:1px solid #E8E4DC;overflow:hidden;">
    <tr>
      <td style="background:#2E7D6B;padding:20px 28px;color:#FFFFFF;font-size:20px;font-weight:800;letter-spacing:-0.3px;">
        Baal<span style="color:#F4A91F;">Vikas</span>
      </td>
    </tr>
    <tr>
      <td style="padding:28px;">
        <h1 style="margin:0 0 8px;font-size:20px;color:#1E1C19;">${heading}</h1>
        <p style="margin:0 0 18px;font-size:14px;line-height:1.5;color:#5C5849;">Namaste ${safeName},</p>
        <p style="margin:0 0 20px;font-size:14px;line-height:1.5;color:#5C5849;">${intro}</p>
        <div style="background:#E8F5F1;border:1px solid #CFE6DF;border-radius:12px;padding:16px;text-align:center;margin:0 0 20px;">
          <span style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:32px;font-weight:800;letter-spacing:8px;color:#1E574A;">${code}</span>
        </div>
        <p style="margin:0;font-size:12px;line-height:1.5;color:#6F695B;">If you did not request this, you can safely ignore this email. Never share this code with anyone.</p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}

async function sendAuthCodeEmail({ to, name, code, purpose }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "BaalVikas <onboarding@resend.dev>";
  const { subject, text, html } = buildCodeTemplate({ name, code, purpose });

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[emailService:dev] ${purpose} for ${to} -> code: ${code}`);
      return { delivered: true, mode: "dev-console" };
    }
    console.warn(`[emailService] RESEND_API_KEY missing; cannot send ${purpose} email.`);
    return { delivered: false, mode: "unconfigured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to: [to], subject, text, html }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error(`[emailService] Resend returned ${res.status}: ${body.slice(0, 200)}`);
      return { delivered: false, mode: "provider-error" };
    }

    return { delivered: true, mode: "resend" };
  } catch (err) {
    console.error("[emailService] Network error sending email:", err.message);
    return { delivered: false, mode: "network-error" };
  }
}

module.exports = { sendAuthCodeEmail, buildCodeTemplate };
