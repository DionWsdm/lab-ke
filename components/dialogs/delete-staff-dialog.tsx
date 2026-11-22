"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

async function deleteStaff(staffId: number)
{
    try {
        const ENDPOINT_API_URL = `/api/admin/staff/${staffId}`;

        const res = await adminRequest(ENDPOINT_API_URL, {
            method: 'DELETE',
            credentials: 'include',
        })

        return res;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export default function DeleteStaffDialog({ staffId, staffName }: { staffId: number, staffName: string })
{
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const toastId = toast.loading("Deleting staff...")

        try {
            await deleteStaff(staffId);
            toast.success("Staff deleted successfully!", { id: toastId });
            router.refresh()

        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Permintaan gagal", { id: toastId })
        }
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="destructive" className="hover:cursor-pointer text-xs text-white bg-red-800 h-6 w-13 rounded-sm">
                    Delete
                </Button>
            </DialogTrigger>
            <DialogContent>
            <form onSubmit={withAdminFeedback(handleSubmit)}>
                <DialogHeader>
                    <DialogTitle>Delete Staff - {staffName}</DialogTitle>
                    <DialogDescription className="flex flex-col gap-1 mb-2">
                        Are you sure you want to delete {staffName} from Staff?
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Delete</Button>
                </DialogFooter>
            </form>
            </DialogContent>
        </Dialog>
    );
}