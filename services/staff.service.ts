import { prisma } from "@/lib/prisma";
import { UpdateStaffInput } from "@/lib/schemas/staff.schema";

interface CreateStaff {
    name: string;
    imageUrl: string;
    role: string;
    linkedin: string;
    divisionNumber: number;
}


export async function getStaffs()
{
    return await prisma.staff.findMany();
}

export async function createStaff(staff: CreateStaff)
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