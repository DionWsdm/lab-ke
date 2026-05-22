import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Title()
{
    return (
        <div className="flex flex-row gap-20 items-center">
            <div className="flex flex-col gap-2">
                <p className="text-h4 text-base-primary">Electric Energy Conversion Laboratory</p>
                <p>
                    Precision energy research and high-voltage 
                    technical administration. Monitoring real-time 
                    laboratory performance and academic engagements
                </p>
            </div>
            <Button className="flex flex-row gap-1 w-49 h-12 rounded-none">
                <Plus />
                <p className="text-b3">New Training</p>
            </Button>
        </div>
    );
}