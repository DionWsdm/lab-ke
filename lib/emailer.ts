import { Program } from "@/interfaces/interface";
import nodemailer from "nodemailer";
import { defaultRegistrationEmails, renderRegistrationEmail, emailValues } from "@/lib/registration-email-templates";
import type { TrainingLink } from "@/lib/schemas/training-links.schema";

const port = Number(process.env.SMTP_PORT);

function getDateString(date: string | Date): string {
    const iso = typeof date === "string" ? date : date.toISOString();
    const [datePart, timePart] = iso.split("T");
    const [year, month, day] = datePart.split("-");
    const [hour, minute] = timePart.replace("Z", "").split(":");
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return `${day} ${months[Number(month) - 1]} ${year}, ${hour}.${minute}`;
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: port,
  secure: port === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export type RegistrationEmailTemplate = { subject?: string | null; body?: string | null; contactPerson?: string | null; links?: TrainingLink[] };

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

export async function notifyNewRegist(trainingTitle: string, trainingId: string, participantName: string, participantEmail: string)
{
  await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.SMTP_FROM,
        subject: `New Registration for ${trainingTitle}`,
        text: `
Participant ${participantName} with email ${participantEmail} has registered for ${trainingTitle}.
Please continue to verify his/her registration data at https://lab-ke.vercel.app/admin/training/${trainingId}
        `
  });
}

async function sendRegistrationEmail(kind: "Received" | "Verified" | "Rejected", to: string, trainingTitle: string, participantName: string, template?: RegistrationEmailTemplate, program?: Program) {
 const values: Record<string, string> = emailValues(participantName, trainingTitle, template?.contactPerson, template?.links, kind);
 if (program) Object.assign(values, { programTitle: program.title, programStartDate: getDateString(program.startDate), programEndDate: getDateString(program.endDate), groupUrl: program.groupUrl });
 await transporter.sendMail({ from: process.env.SMTP_FROM, to,
 subject: renderRegistrationEmail(template?.subject?.trim() || defaultRegistrationEmails[`regist${kind}Subject`], values),
 text: renderRegistrationEmail(template?.body?.trim() || defaultRegistrationEmails[`regist${kind}Body`], values) });
}
export async function sendRegistReceived(to: string, title: string, name: string, template?: RegistrationEmailTemplate) { await sendRegistrationEmail("Received", to, title, name, template); }
export async function sendRegistVerified(to: string, title: string, name: string, program: Program, template?: RegistrationEmailTemplate) { await sendRegistrationEmail("Verified", to, title, name, template, program); }
export async function sendRegistRejected(to: string, title: string, name: string, template?: RegistrationEmailTemplate) { await sendRegistrationEmail("Rejected", to, title, name, template); }
