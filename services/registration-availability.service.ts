import { prisma } from "@/lib/prisma";

// Match the normalized unique index, including registrations created before normalization.
export async function isEmailRegistered(trainingId: string, email: string) {
  const rows = await prisma.$queryRaw<{ registered: boolean }[]>`
    SELECT EXISTS (
      SELECT 1 FROM "Registration"
      WHERE "trainingId" = ${trainingId}::uuid AND lower(btrim("email")) = ${email.trim().toLowerCase()}
    ) AS "registered"
  `;
  return rows[0].registered;
}
