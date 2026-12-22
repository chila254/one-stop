import { Resend } from "resend";

type ApplicationEmailData = {
  name: string;
  email: string | null;
  phone: string | null;
  roleTitle: string | null;
  cvUrl: string | null;
  cvText: string | null;
  coverLetterUrl: string | null;
  coverLetterText: string | null;
};

export async function notifyAdminOfApplication(
  application: ApplicationEmailData,
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipients = [
    ...(process.env.ADMIN_EMAIL ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean),
    ...(process.env.ADMIN_EMAIL_2 ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean),
  ];
  if (!apiKey || recipients.length === 0) {
    return;
  }

  const from =
    process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";

  const resend = new Resend(apiKey);

  const lines = [
    `Name: ${application.name}`,
    `Role: ${application.roleTitle || "General application"}`,
    `Email: ${application.email || "—"}`,
    `Phone: ${application.phone || "—"}`,
    "",
    application.cvUrl ? `CV file: ${application.cvUrl}` : "CV file: none",
    application.cvText ? `CV text:\n${application.cvText}` : "CV text: none",
    "",
    application.coverLetterUrl
      ? `Cover letter file: ${application.coverLetterUrl}`
      : "Cover letter file: none",
    application.coverLetterText
      ? `Cover letter text:\n${application.coverLetterText}`
      : "Cover letter text: none",
  ];

  try {
    await resend.emails.send({
      from,
      to: recipients,
      subject: `New job application: ${application.name}`,
      text: lines.join("\n"),
    });
  } catch (error) {
    console.error("Could not send application email:", error);
  }
}