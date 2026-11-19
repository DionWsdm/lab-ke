import { Program } from "@/interfaces/interface";
import nodemailer from "nodemailer";
import { trainingContact } from "@/lib/training-contact";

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

export type RegistrationEmailTemplate = {
  subject?: string | null;
  body?: string | null;
  contactPerson?: string | null;
};

type RegistrationEmailValues = {
  participantName: string;
  trainingTitle: string;
  programTitle?: string;
  programStartDate?: string;
  programEndDate?: string;
  groupUrl?: string;
  contactPerson?: string;
};

function renderEmailTemplate(template: string, values: RegistrationEmailValues): string {
  return template.replace(/\{(participantName|trainingTitle|programTitle|programStartDate|programEndDate|groupUrl|contactPerson)\}/g, (_, key: keyof RegistrationEmailValues) => values[key] ?? "");
}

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

export async function sendRegistReceived(to: string, trainingTitle: string, participantName: string, template?: RegistrationEmailTemplate) {
  const values = { participantName, trainingTitle, contactPerson: trainingContact(template?.contactPerson) };
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject: renderEmailTemplate(template?.subject?.trim() || `Registration Received — {trainingTitle}`, values),
    text: template?.body?.trim()
      ? renderEmailTemplate(template.body, values)
      : `
Dear ${participantName},


Thank you for registering for the Energy Conversion ${trainingTitle}. We have successfully received your registration and payment proof. Our team will review your submission and verify your registration within 1–2 business days.

You will receive a follow-up email once your registration status has been updated. In the meantime, feel free to reach out to us if you have any questions.

We look forward to seeing you at the training!
______
𝗕𝗲𝘀𝘁 𝗥𝗲𝗴𝗮𝗿𝗱𝘀,
𝗘𝗻𝗲𝗿𝗴𝘆 𝗖𝗼𝗻𝘃𝗲𝗿𝘀𝗶𝗼𝗻 𝗟𝗮𝗯𝗼𝗿𝗮𝘁𝗼𝗿𝘆
𝗘𝗹𝗲𝗰𝘁𝗿𝗶𝗰𝗮𝗹 𝗘𝗻𝗴𝗶𝗻𝗲𝗲𝗿𝗶𝗻𝗴 𝗗𝗲𝗽𝗮𝗿𝘁𝗺𝗲𝗻𝘁
𝗜𝗻𝘀𝘁𝗶𝘁𝘂𝘁 𝗧𝗲𝗸𝗻𝗼𝗹𝗼𝗴𝗶 𝗦𝗲𝗽𝘂𝗹𝘂𝗵 𝗡𝗼𝗽𝗲𝗺𝗯𝗲𝗿
𝗦𝘂𝗿𝗮𝗯𝗮𝘆𝗮, 𝗜𝗻𝗱𝗼𝗻𝗲𝘀𝗶𝗮

𝗖𝗼𝗻𝘁𝗮𝗰𝘁 𝗣𝗲𝗿𝘀𝗼𝗻:
${trainingContact(template?.contactPerson)}


𝗙𝗼𝗹𝗹𝗼𝘄 𝘂𝘀 𝗳𝗼𝗿 𝘂𝗽𝗱𝗮𝘁𝗲𝘀:
https://lab-ke.vercel.app/
Instagram: @energyconversion.its
TikTok: @energyconversionits
LinkedIn: Electrical Energy Conversion Laboratory
    `.trim(),
  });
}

export async function sendRegistVerified(to: string, trainingTitle: string, participantName: string, program: Program, template?: RegistrationEmailTemplate) {
  const values = {
    participantName,
    trainingTitle,
    programTitle: program.title,
    programStartDate: getDateString(program.startDate),
    programEndDate: getDateString(program.endDate),
    groupUrl: program.groupUrl,
    contactPerson: trainingContact(template?.contactPerson),
  };
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject: renderEmailTemplate(template?.subject?.trim() || `🎉 Registration Verified — {trainingTitle}`, values),
    text: template?.body?.trim()
      ? renderEmailTemplate(template.body, values)
      : `
Dear ${participantName},

Thank you for registering for the Energy Conversion ${trainingTitle}. We are pleased to confirm your participation in this program. Here’s the detailed information regarding your schedule and selected module below:

Date & Time: ${getDateString(program.startDate)} - ${getDateString(program.endDate)}
Module: ${program.title}

To ensure administrative and operational processes, please kindly take note of the following information:

𝗪𝗔 𝗚𝗿𝗼𝘂𝗽 𝗟𝗶𝗻𝗸: 
${program.groupUrl}

Notes:
Please join the main WhatsApp group, which will serve as the primary communication channel for all official announcements and updates related to the training.
Once you have accessed the link provided, please also join the WhatsApp group corresponding to your selected module.
These groups are the primary platform for technical coordination, discussion, and updates throughout the training.

𝗣𝗩𝘀𝘆𝘀𝘁 𝗦𝗼𝗳𝘁𝘄𝗮𝗿𝗲 𝗜𝗻𝘀𝘁𝗮𝗹𝗹𝗮𝘁𝗶𝗼𝗻 𝗚𝘂𝗶𝗱𝗲:
https://its.id/m/InstallPVsystTrainingKE
Notes:
Participants are required to have the PVsyst software installed and to follow the provided installation tutorial prior to the training day.

𝗖𝗼𝗻𝗳𝗶𝗱𝗲𝗻𝘁𝗶𝗮𝗹𝗶𝘁𝘆 𝗡𝗼𝘁𝗶𝗰𝗲:
This email and its documents are confidential and must not be shared with anyone. Any unauthorized distribution may result in applicable consequences.

Thank you for your participation. For any further inquiries, please feel free to contact us.

______
𝗕𝗲𝘀𝘁 𝗥𝗲𝗴𝗮𝗿𝗱𝘀,
𝗘𝗻𝗲𝗿𝗴𝘆 𝗖𝗼𝗻𝘃𝗲𝗿𝘀𝗶𝗼𝗻 𝗟𝗮𝗯𝗼𝗿𝗮𝘁𝗼𝗿𝘆
𝗘𝗹𝗲𝗰𝘁𝗿𝗶𝗰𝗮𝗹 𝗘𝗻𝗴𝗶𝗻𝗲𝗲𝗿𝗶𝗻𝗴 𝗗𝗲𝗽𝗮𝗿𝘁𝗺𝗲𝗻𝘁
𝗜𝗻𝘀𝘁𝗶𝘁𝘂𝘁 𝗧𝗲𝗸𝗻𝗼𝗹𝗼𝗴𝗶 𝗦𝗲𝗽𝘂𝗹𝘂𝗵 𝗡𝗼𝗽𝗲𝗺𝗯𝗲𝗿
𝗦𝘂𝗿𝗮𝗯𝗮𝘆𝗮, 𝗜𝗻𝗱𝗼𝗻𝗲𝘀𝗶𝗮

𝗖𝗼𝗻𝘁𝗮𝗰𝘁 𝗣𝗲𝗿𝘀𝗼𝗻:
${trainingContact(template?.contactPerson)}


𝗙𝗼𝗹𝗹𝗼𝘄 𝘂𝘀 𝗳𝗼𝗿 𝘂𝗽𝗱𝗮𝘁𝗲𝘀:
https://lab-ke.vercel.app/
Instagram: @energyconversion.its
TikTok: @energyconversionits
LinkedIn: Electrical Energy Conversion Laboratory

    `.trim(),
  });
}

export async function sendRegistRejected(
  to: string,
  trainingTitle: string,
  participantName: string,
  template?: RegistrationEmailTemplate,
) {
  const values = { participantName, trainingTitle, contactPerson: trainingContact(template?.contactPerson) };
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject: renderEmailTemplate(template?.subject?.trim() || `Registration Update — {trainingTitle}`, values),
    text: template?.body?.trim()
      ? renderEmailTemplate(template.body, values)
      : `
Dear ${participantName},

Thank you for registering for the Energy Conversion PVsyst ${trainingTitle}. Upon reviewing the data you submitted, we found a discrepancy that could not be verified. As a result, we are unable to process your registration at this time.

If you believe this was an error or would like to resubmit with corrected information, please do not hesitate to reach out to us within 3 business days.
______
𝗕𝗲𝘀𝘁 𝗥𝗲𝗴𝗮𝗿𝗱𝘀,
𝗘𝗻𝗲𝗿𝗴𝘆 𝗖𝗼𝗻𝘃𝗲𝗿𝘀𝗶𝗼𝗻 𝗟𝗮𝗯𝗼𝗿𝗮𝘁𝗼𝗿𝘆
𝗘𝗹𝗲𝗰𝘁𝗿𝗶𝗰𝗮𝗹 𝗘𝗻𝗴𝗶𝗻𝗲𝗲𝗿𝗶𝗻𝗴 𝗗𝗲𝗽𝗮𝗿𝘁𝗺𝗲𝗻𝘁
𝗜𝗻𝘀𝘁𝗶𝘁𝘂𝘁 𝗧𝗲𝗸𝗻𝗼𝗹𝗼𝗴𝗶 𝗦𝗲𝗽𝘂𝗹𝘂𝗵 𝗡𝗼𝗽𝗲𝗺𝗯𝗲𝗿
𝗦𝘂𝗿𝗮𝗯𝗮𝘆𝗮, 𝗜𝗻𝗱𝗼𝗻𝗲𝘀𝗶𝗮

𝗖𝗼𝗻𝘁𝗮𝗰𝘁 𝗣𝗲𝗿𝘀𝗼𝗻:
${trainingContact(template?.contactPerson)}


𝗙𝗼𝗹𝗹𝗼𝘄 𝘂𝘀 𝗳𝗼𝗿 𝘂𝗽𝗱𝗮𝘁𝗲𝘀:
https://lab-ke.vercel.app/
Instagram: @energyconversion.its
TikTok: @energyconversionits
LinkedIn: Electrical Energy Conversion Laboratory
    `.trim(),
  });
}
