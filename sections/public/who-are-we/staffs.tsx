import { prisma } from "@/lib/prisma";


export default async function Staffs({ isAdmin = false } : { isAdmin?: boolean })
{
    const staffs = await prisma.staff.findMany({
        orderBy: {
            divisionNumber: "asc"
        }
    })

    if (!staffs.length)
        return (
            <div className="flex flex-col gap-12 w-full">
                { !isAdmin ? 
                    <div className="flex flex-col w-full">
                        <p className="text-3xl text-base-primary font-bold">Our Team</p>
                        <p>Currently, there are no personels to show.</p>
                    </div> : <></>
                }
                <p>Currently, there are no personels to show.</p>
            </div>
        );
    
    return (
        <div>

        </div>
    );
}