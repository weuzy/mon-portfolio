import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const buildTransporter = () => {
  const user = process.env.GMAIL_SMTP_USER;
  const pass = process.env.GMAIL_SMTP_PASS;

  if (!user || !pass) {
    throw new Error("SMTP credentials (GMAIL_SMTP_USER/GMAIL_SMTP_PASS) are missing.");
  }

  return {
    transporter: nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
    }),
    user,
  };
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, project, message } = body ?? {};

    if (!name || !email || !project || !message) {
      return NextResponse.json({ error: "Tous les champs sont requis." }, { status: 400 });
    }

    const { transporter, user } = buildTransporter();
    const to = process.env.GMAIL_SMTP_TO ?? user;

    await transporter.sendMail({
      from: `Portfolio Ousseynou <${user}>`,
      to,
      replyTo: email,
      subject: `Nouveau lead — ${name}`,
      text: `Projet: ${project}\nEmail: ${email}\n\n${message}`,
      html: `
        <h2>Nouveau message depuis le portfolio</h2>
        <p><strong>Nom :</strong> ${name}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Projet :</strong> ${project}</p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("contact form error", error);
    const message = error instanceof Error ? error.message : "Erreur interne";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
