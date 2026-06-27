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
    await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.SMTP_FROM,
        subject: "Admin Login Detected",
        text: `
            An administrator has successfully logged into the Lab KE system.

            Time:
            ${time.toLocaleString("id-ID")}

            IP Address:
            ${ip}

            If this login was not expected, please investigate immediately.
        `
    });
}

export async function sendRegistReceived(to: string, trainingTitle: string)
{
    await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to,
        subject: `We've Received Your Registration for ${trainingTitle}`,
        text: `
            Something-something 2
        `
    })
}

export async function sendRegistVerified(to: string, trainingTitle: string)
{
    await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to,
        subject: `Your ${trainingTitle} Registration Has Been Verified!`,
        text: `
            Something-something 
        `
    })
}