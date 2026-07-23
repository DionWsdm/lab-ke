// import { Award } from "@/interfaces/interface";
// import { prisma } from "@/lib/prisma";

// export async function getAwards(number: number, achievementId: number)
// {
//     return await prisma.award.findMany({
//         where: { number, achievementId },
//         orderBy: { 
//             number: "asc"
//         },
//     });
// }

// export async function createAwards(awards: Award[])
// {
//     return await prisma.award.createMany({
//         data: awards
//     })
// }

// export async function deleteAward(number: number, achievementId: number,)
// {
//     return await prisma.award.delete({
//         where: { 
//             number_achievementId: { number, achievementId }
//         }
//     });
// }

// export async function updateAwards(award : Award[])
// {
//     return await prisma.$transaction(
//         award.map((award) => 
//             prisma.award.update({
//                 where: {
//                     number_achievementId: { 
//                         number: award.number,
//                         achievementId: award.achievementId, 
//                     }
//                 },
//                 data: { 
//                     title: award.title
//                 }
//             })
//         )
//     );
// }

// export async function updateAward(award: Award)
// {
//     return await prisma.award.update({
//         where: { 
//             number_achievementId: { 
//                 number: award.number,
//                 achievementId: award.achievementId,
//             } 
//         },
//         data: { 
//             title: award.title,
//         }
//     })
// }