"use client";
import { adminRequest, withAdminFeedback } from "@/lib/admin-request";
import { useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Achievement } from "@/interfaces/interface";
import { toast } from "sonner";
import { useRouter } from "next/navigation";


export default function EditAchievementDialog({ achievement } : { achievement: Achievement })
{
    const router = useRouter();

    const [title, setTitle] = useState(achievement.title || "");
    const [secondTitle, setSecondTitle] = useState(achievement.secondTitle || "");
    const [firstAward, setFirstAward] = useState(achievement.firstAward || "");
    const [secondAward, setSecondAward] = useState(achievement.secondAward|| "");
    const [thirdAward, setThirdAward] = useState(achievement.thirdAward || "");
    const [fourthAward, setFourthAward] = useState(achievement.fourthAward || "");
    const [location, setLocation] = useState(achievement.location || "")
    const [year, setYear] = useState<number>(achievement.year);
    const [desc, setDesc] = useState(achievement.desc || "");

    const submitAchievement = async () => {
        try {
            const ENDPOINT_API_URL = `/api/admin/achievement/${achievement.id}`;

            const payload = { title, secondTitle, location, year, desc, firstAward, secondAward, thirdAward, fourthAward}

            const res = await adminRequest(ENDPOINT_API_URL, {
                method: 'PATCH',
                body: JSON.stringify(payload),
                credentials: 'include',
            })

            return res;
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        await submitAchievement();
        toast.success("Achievement updated successfully!")
        router.refresh()
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
            <Button className="bg-green-600">
                Edit
            </Button>
            </DialogTrigger>
            <DialogContent>
            <form onSubmit={withAdminFeedback(handleSubmit)}>
                <DialogHeader>
                    <DialogTitle>New Achievement</DialogTitle>
                    <DialogDescription className="mb-2">
                        Edit Achievement here. Click &quot;Save&quot; when you&apos;re
                        done.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="title-input">Title<span className="text-base-primary">*</span></Label>
                        <Input value={title} onChange={(e) => setTitle(e.target.value)} id="title-input" type="text" placeholder="1st Winner of Competition A" required/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="secondTitle-input">Secondary Title (Optional)</Label>
                        <Input value={secondTitle} onChange={(e) => setSecondTitle(e.target.value)} id="secondTitle-input" type="text" placeholder="2nd Best Circuit Design" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="year-input">Year<span className="text-base-primary">*</span></Label>
                        <Input value={year} onChange={(e) => setYear(Number(e.target.value))} id="year-input" type="number" placeholder="2021" required/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="location-input">Location<span className="text-base-primary">*</span></Label>
                        <Input value={location} onChange={(e) => setLocation(e.target.value)} id="location-input" type="text" placeholder="Surabaya" required/>
                    </div>
                    <div className="relative flex flex-col gap-1">
                        <Label htmlFor="desc-input">Description (Optional)</Label>
                        <Textarea value={desc} onChange={(e) => setDesc(e.target.value)} id="desc-input" maxLength={300} placeholder="Achievement details"/>
                        <p>{ desc ? desc.length : 0 }/300 characters</p>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="1st-award-input">1st Award (Optional)</Label>
                        <Input value={firstAward} onChange={(e) => setFirstAward(e.target.value)} id="1st-award-input" type="text" placeholder="Best Presentation"/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="2nd-award-input">2nd Award (Optional)</Label>
                        <Input value={secondAward} onChange={(e) => setSecondAward(e.target.value)} id="2nd-award-input" type="text" placeholder="Best Presentation"/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="3rd-award-input">3rd Award (Optional)</Label>
                        <Input value={thirdAward} onChange={(e) => setThirdAward(e.target.value)} id="2nd-award-input" type="text" placeholder="Best Presentation"/>
                    </div>
                    <div className="flex flex-col gap-1 mb-6">
                        <Label htmlFor="4th-award-input">4th Award (Optional)</Label>
                        <Input value={fourthAward} onChange={(e) => setFourthAward(e.target.value)} id="4th-award-input" type="text" placeholder="Best Presentation"/>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Save</Button>
                </DialogFooter>
            </form>
            </DialogContent>
        </Dialog>
    );
}