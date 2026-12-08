import { prisma } from "@/lib/prisma";
import { assertRegistrationBackup, registrationExportSelect } from "@/lib/registration-backup";

// Parent -> program -> participants: the same locking order as registration creation.
// New registrations and status changes cannot slip between snapshot validation and deletion.
export function createTrainingDeleter(database: Pick<typeof prisma, "$transaction">) {
  return async (trainingId: string, programNumber: number | undefined, snapshot: string | null) => database.$transaction(async tx => {
    await tx.$queryRaw`SELECT "id" FROM "Training" WHERE "id" = ${trainingId}::uuid FOR UPDATE`;
    await tx.training.findUniqueOrThrow({ where: { id: trainingId }, select: { id: true } });
    if (programNumber !== undefined) {
      await tx.$queryRaw`SELECT "number" FROM "Program" WHERE "trainingId" = ${trainingId}::uuid AND "number" = ${programNumber} FOR UPDATE`;
      await tx.program.findUniqueOrThrow({ where: { number_trainingId: { trainingId, number: programNumber } }, select: { number: true } });
      await tx.$queryRaw`SELECT "email" FROM "Registration" WHERE "trainingId" = ${trainingId}::uuid AND "programNumber" = ${programNumber} ORDER BY "email" FOR UPDATE`;
    } else {
      await tx.$queryRaw`SELECT "number" FROM "Program" WHERE "trainingId" = ${trainingId}::uuid ORDER BY "number" FOR UPDATE`;
      await tx.$queryRaw`SELECT "email" FROM "Registration" WHERE "trainingId" = ${trainingId}::uuid ORDER BY "email" FOR UPDATE`;
    }
    const rows = await tx.registration.findMany({
      where: { trainingId, ...(programNumber === undefined ? {} : { programNumber }) },
      orderBy: [{ createdAt: "asc" }, { email: "asc" }], select: registrationExportSelect,
    });
    assertRegistrationBackup(snapshot, trainingId, programNumber, rows);
    if (programNumber === undefined) await tx.training.delete({ where: { id: trainingId } });
    else await tx.program.delete({ where: { number_trainingId: { trainingId, number: programNumber } } });
    return rows;
  });
}

export const deleteWithRegistrationBackup = createTrainingDeleter(prisma);
