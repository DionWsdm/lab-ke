import { UpcomingEvent } from "@/interfaces/interface";
import { Card } from "@/components/ui/card";
import { getDateString } from "@/utils/util";


const upcomingEvents: UpcomingEvent[] = [
    {
        date: new Date(),
        title: "Safety Induction Phase 1",
        description: "Mandatory for all new post-grad registrations entering the HV zone."
    },
    {
        date: new Date(),
        title: "Safety Induction Phase 1",
        description: "Mandatory for all new post-grad registrations entering the HV zone."
    },
    {
        date: new Date(),
        title: "Safety Induction Phase 1",
        description: "Mandatory for all new post-grad registrations entering the HV zone."
    },
    {
        date: new Date(),
        title: "Safety Induction Phase 1",
        description: "Mandatory for all new post-grad registrations entering the HV zone."
    },
]

function UpcomingEventCard({ upcomingEvent }: { upcomingEvent: UpcomingEvent })
{
    const { date, title, description } = upcomingEvent;

    return (
        <Card className="h-50 w-60 rounded-none border-base-tertiary border items-center">
            <div className="flex flex-col gap-1 w-46">
                <p className="font-bold text-base-primary text-b4">{getDateString(date)}</p>
                <p className="font-semibold text-b3">{title}</p>
                <p className="text-b5">{description}</p>
            </div>
        </Card>
    );
}

export default function Upcoming()
{
    return (
        <div className="flex flex-col gap-5">
            <p>Upcoming Laboratory Events</p>
            <div className="flex flex-row gap-5">
                {
                    upcomingEvents.map((upcomingEvent, index) => <UpcomingEventCard upcomingEvent={upcomingEvent} key={index}/>)
                }
            </div>
        </div>
    );
}