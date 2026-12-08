import { prisma } from "@/lib/prisma";

export async function getDashboardData() {
  const now = new Date();
  const [trainingCount, openTrainingCount, registrationCount, pendingCount, verifiedCount, pending, upcoming, articleCount, researchCount, staffCount, galleryCount, achievementCount] = await Promise.all([
    prisma.training.count(),
    prisma.training.count({ where: { programs: { some: { regisStartDate: { lte: now }, regisEndDate: { gt: now } } } } }),
    prisma.registration.count(),
    prisma.registration.count({ where: { isVerified: "PENDING" } }),
    prisma.registration.count({ where: { isVerified: "VERIFIED" } }),
    prisma.registration.findMany({ where: { isVerified: "PENDING" }, orderBy: { createdAt: "asc" }, take: 5,
      select: { email: true, fullName: true, trainingId: true, createdAt: true, training: { select: { title: true } }, program: { select: { title: true } } } }),
    prisma.program.findMany({ where: { endDate: { gte: now } }, orderBy: { startDate: "asc" }, take: 5,
      select: { number: true, title: true, startDate: true, endDate: true, trainingId: true, training: { select: { title: true, location: true } } } }),
    prisma.article.count(), prisma.research.count(), prisma.staff.count(), prisma.gallery.count(), prisma.achievement.count(),
  ]);
  return { now, trainingCount, openTrainingCount, registrationCount, pendingCount, verifiedCount, pending, upcoming, articleCount, researchCount, staffCount, galleryCount, achievementCount };
}

export type DashboardData = Awaited<ReturnType<typeof getDashboardData>>;
