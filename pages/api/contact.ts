import type { NextApiRequest, NextApiResponse } from "next";
import { Resend } from "resend";
import { EmailTemplate } from "../../components/EmailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const name = text(req.body?.name, 200);
  const email = text(req.body?.email, 200);
  const message = text(req.body?.message, 5000);
  const subject = text(req.body?.subject, 200) || `Portfólio: mensagem de ${name}`;

  // The form validates too, but the route must not trust the client.
  if (!name || !message || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "invalid_fields" });
  }

  const { data, error } = await resend.emails.send({
    from: "Portfólio <onboarding@resend.dev>",
    to: [process.env.EMAIL_TO ?? ""],
    reply_to: email,
    subject,
    react: EmailTemplate({ name, email, message }),
    text: `${name} <${email}>\n\n${message}`,
  });

  if (error) return res.status(502).json({ error: "send_failed" });
  return res.status(200).json({ id: data?.id });
};

export default handler;
