import { Division } from "@/interfaces/interface";
import CreateDivisionDialog from "@/components/dialogs/create-division-dialog";
import CreateStaffDialog from "@/components/dialogs/create-staff-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Staff } from "@/interfaces/interface";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import DeleteStaffDialog from "@/components/dialogs/delete-staff-dialog";
import DeleteDivisionDialog from "@/components/dialogs/delete-division-dialog";
import EditDivisionDialog from "@/components/dialogs/edit-division-dialog";

function StaffCard({ staff, isAdmin } : { staff: Staff, isAdmin: boolean })
{
    return (
        <Card className="w-75 rounded-none items-center shadow-lg">
            <Image src={staff.imageUrl} alt={staff.name} width={1000} height={1000} className="w-full h-80 object-cover rounded-none"/>
            <div className="flex flex-col gap-2 w-60">
                <div className="flex flex-col gap-1 w-full">
                    <p className="text-b3 text-base-primary font-bold">{staff.name}</p>
                    <p className="text-b5 text-text-primary">{staff.role}</p>
                </div>
                <a href={`https://www.linkedin.com/in/${staff.linkedin}/`} className="w-full">
                    <Button className="flex items-center gap-2 w-full rounded-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="21px" height="21px" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="currentColor" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z" />
                        </svg>
                        <p className="text-white">LinkedIn</p>
                    </Button>
                </a>
            </div>
            { isAdmin ? <DeleteStaffDialog staffId={staff.id} staffName={staff.name}/> : [] }
        </Card> 
    )
}

function DivisionStaffs({ division, staffs, isAdmin = false } : { division: Division, staffs: Staff[], isAdmin?: boolean })
{
    return (
        <div className="flex flex-col gap-5 w-full">
            <div className="flex gap-3 py-5 border-b border-text-highlight">
                { isAdmin ? <div className="flex w-10 items-center justify-center rounded-full text-white font-bold bg-base-primary">{division.number}</div> : <></> }
                <div className="flex w-full justify-between">
                    <p className="text-3xl text-base-primary font-bold">{division.title}</p>
                    { isAdmin ?
                        <div className="flex gap-1 items-center">
                            <EditDivisionDialog division={division} />
                            <DeleteDivisionDialog divisionId={division.id} divisionTitle={division.title} />
                        </div> : 
                        <></>
                    }
                </div>
            </div>
            <div className="flex flex-col gap-3">
                { isAdmin ? <CreateStaffDialog division={division}/> : <></> }
                { staffs.length ? 
                    <div className="flex gap-3">
                        { staffs.map((staff, index) => <StaffCard staff={staff} key={index} isAdmin={isAdmin} />) }
                    </div>
                    :
                    <p>No staff yet.</p>
                }
            </div>
        </div>
    );  
}


export default async function Staffs({ isAdmin = false } : { isAdmin?: boolean })
{
    const divisions = await prisma.division.findMany({
        orderBy: {
            number: "asc"
        },
        include: {
            staffs: true
        }
    })

    if (!divisions.length)
        return (
            <div className="flex flex-col gap-12 w-full">
                { !isAdmin ? 
                    <div className="flex flex-col w-full">
                        <p className="text-3xl text-base-primary font-bold">Our Team</p>
                        <p>Currently, there are no personels to show.</p>
                    </div> : 
                    <div className="flex flex-col w-full gap-2">
                        <CreateDivisionDialog />
                        <p>Currently, there are no personels to show.</p>
                    </div>
                }
            </div>
        );
    
    return (
        <div className="mb-10">
            <div className="flex flex-col w-full">
                { isAdmin ? <div className="mb-5"><CreateDivisionDialog /></div> : <></> }
                <div>
                    {
                        divisions.map((division, index) => <DivisionStaffs isAdmin={isAdmin} division={division} staffs={division.staffs} key={index} />)
                    }
                </div>
            </div>
        </div>
    );
}