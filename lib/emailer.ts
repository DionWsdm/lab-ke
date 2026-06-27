import nodemailer from "nodemailer";

const port = Number(process.env.SMTP_PORT);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: port,
  secure: port === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function notifAdminLogin(time: Date, ip: string)
{
    const formattedTime = time.toLocaleString("id-ID", {
        timeZone: "Asia/Jakarta",
    });

    await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.SMTP_FROM,
        subject: "Admin Login Detected",
        text: `
An administrator has successfully logged into the Lab KE system.
Time:${formattedTime}
IP Address:${ip}
If this login was not expected, please investigate immediately.
        `
    });
}

export async function sendRegistReceived(to: string, trainingTitle: string) {
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject: `Registration Received — ${trainingTitle}`,
    text: `
Dear Participant,

Thank you for registering for ${trainingTitle}!

We have successfully received your registration and payment proof. Our team will review your submission and verify your registration within 1–2 business days.

You will receive a follow-up email once your registration status has been updated. In the meantime, feel free to reach out to us if you have any questions.

We look forward to seeing you at the training!

Warm regards,
EECL Team
Energi Conversion & Electronics Laboratory
    `.trim(),
  });
}

export async function sendRegistVerified(to: string, trainingTitle: string) {
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject: `🎉 Registration Verified — ${trainingTitle}`,
    text: `
Dear Participant,

Great news! Your registration for ${trainingTitle} has been verified and confirmed.

You are now officially registered for the training. 
Please check your WhatsApp, you will be invited to the training group chat.
Further details regarding the schedule, location, and preparation materials will be sent to you closer to the event date.

If you have any questions or need assistance, do not hesitate to contact our team.

We are excited to have you join us!

Warm regards,
EECL Team
Energi Conversion & Electronics Laboratory
    `.trim(),
  });
}

export async function sendRegistRejected(
  to: string,
  trainingTitle: string,
) {
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject: `Registration Update — ${trainingTitle}`,
    text: `
Dear Participant,

Thank you for your interest in ${trainingTitle} and for taking the time to submit your registration.

After carefully reviewing your submission, we regret to inform you that we are unable to approve your registration at this time.
Please check your registration data truth or whether you've really made a payment or not.

We understand this may be disappointing, and we sincerely apologize for any inconvenience this may cause. If you believe this decision was made in error, or if you would like further clarification, please do not hesitate to reach out to our administrative team.

We hope to see you at a future training session.

Warm regards,
EECL Team
Energi Conversion & Electronics Laboratory
    `.trim(),
  });
}