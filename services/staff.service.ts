import { prisma } from "@/lib/prisma";
import { CreateStaffInput, UpdateStaffInput } from "@/lib/schemas/staff.schema";


export async function getStaffs()
{
    return await prisma.staff.findMany();
}

export async function createStaff(staff: CreateStaffInput)
{
    return await prisma.staff.create({
        data: staff
    });
}

export async function deleteStaff(id: number)
{
    return await prisma.staff.delete({
        where: { id }
    });
}

export async function updateStaff(id: number, input: UpdateStaffInput)
{
    return await prisma.staff.update({
        where: { id },
        data: input
    });
}