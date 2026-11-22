import { prisma } from "@/lib/prisma";
import { sendRegistVerified, sendRegistRejected } from "@/lib/emailer";
import { trainingLinksSchema } from "@/lib/schemas/training-links.schema";

export class ReviewConflictError extends Error {}

export function createRegistrationReviewer(database: Pick<typeof prisma, "$transaction">, mailer = { sendRegistVerified, sendRegistRejected }) {
 return async (trainingId: string, email: string, status: "VERIFIED" | "REJECTED") => database.$transaction(async (tx) => {
    // Lock the row before reading status or sending mail. A competing reviewer fails
    // immediately; a failed send rolls back and releases the lock with status PENDING.
    await tx.$queryRaw`SELECT "email" FROM "Registration" WHERE "trainingId" = ${trainingId}::uuid AND "email" = ${email} FOR UPDATE NOWAIT`;
    const registration = await tx.registration.findUniqueOrThrow({
      where: { email_trainingId: { email, trainingId } },
      include: { training: true, program: true },
    });
    if (registration.isVerified !== "PENDING") throw new ReviewConflictError("Pendaftaran sudah diproses dan statusnya tidak dapat diubah lagi.");
    const training = registration.training;
    if (status === "VERIFIED") {
      await mailer.sendRegistVerified(email, training.title, registration.fullName, registration.program, {
        subject: training.registVerifiedSubject, body: training.registVerifiedBody,
        contactPerson: training.contactPerson, links: trainingLinksSchema.parse(training.links),
      });
    } else {
      await mailer.sendRegistRejected(email, training.title, registration.fullName, {
        subject: training.registRejectedSubject, body: training.registRejectedBody, contactPerson: training.contactPerson,
      });
    }
    return tx.registration.update({ where: { email_trainingId: { email, trainingId } }, data: { isVerified: status } });
  }, { timeout: 60000, maxWait: 5000 });
}

export const reviewRegistration = createRegistrationReviewer(prisma);

export function isReviewLockConflict(error: unknown): boolean {
  const visited = new Set<object>();
  function inspect(value: unknown): boolean {
    if (!value || typeof value !== "object" || visited.has(value)) return false;
    visited.add(value);
    const item = value as Record<string, unknown>;
    if (item.code === "P2034" || item.code === "55P03" || item.originalCode === "55P03") return true;
    if (typeof item.message === "string" && item.message.includes("could not obtain lock on row")) return true;
    return [item.meta, item.cause, item.driverAdapterError].some(inspect);
  }
  return inspect(error);
}
