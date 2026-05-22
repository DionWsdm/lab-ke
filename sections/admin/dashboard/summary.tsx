import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Calendar } from "lucide-react";

function ActiveEventSummary({ activeEventAmount, conferencesAmount, seminarsAmount }: { activeEventAmount: number, conferencesAmount: number, seminarsAmount: number })
{
    return (
        <Card className="rounded-none w-81 border-t-4 border-text-highlight">
            <CardContent className="text-b3">
                <p>ACTIVE EVENTS</p>
                <p className="text-base-primary">{activeEventAmount}</p>
            </CardContent>
            <CardFooter>
                <div className="flex flex-row items-center gap-2 text-text-highlight">
                    <Calendar className="size-4"/>
                    <p>{conferencesAmount} conferences, {seminarsAmount} seminars</p>
                </div>
            </CardFooter>
        </Card>
    );
}

function TrainingSummary({ trainingAmount }: { trainingAmount: number })
{
    return (
        <Card className="rounded-none w-81 border-t-4 border-amber-300">
            <CardContent className="text-b3">
                <p>PENDING TRAINING REGISTRATIONS</p>
                <p className="text-base-primary">{trainingAmount}</p>
            </CardContent>
            <CardFooter>
                <p className="text-base-primary">Needs Urgent Review !</p>
            </CardFooter>
        </Card>
    );
}

function ResearcherSummary({ researcherAmount, lastTermResearcherAmount }: { researcherAmount: number, lastTermResearcherAmount: number })
{
    const diffResearcherAmount = researcherAmount - lastTermResearcherAmount;
    const standardClassName = "flex flex-row gap-1 items-center";
    const text = `${diffResearcherAmount} people from last term.`;
    let highlight; 

    if (diffResearcherAmount > 0)
        highlight = (
            <div className={standardClassName}>
                <p className="text-green-400">+ {text}</p>
            </div>
        )
    else if (diffResearcherAmount < 0)
        highlight = (
            <div className={standardClassName}>
                <p className="text-red-400">- {text}</p>
            </div>
        )
    else
        highlight = (
            <div className={standardClassName}>
                <p>~ {text}</p>
            </div>
        )

    return (
        <Card className="rounded-none w-81 border-t-4 border-base-tertiary shadow-lg">
            <CardContent className="text-b3">
                <p>TOTAL RESEARCHERS</p>
                <p className="text-base-primary">{researcherAmount}</p>
            </CardContent>
            <CardFooter className="flex flex-row">
                {highlight}
            </CardFooter>
        </Card>
    );
}

export default function Summary()
{
    const researcherAmount = 10;
    const lastTermResearcherAmount = 0;
    const trainingAmount = 5;
    const activeEventAmount = 6;
    const conferencesAmount = 3;
    const seminarsAmount = 3;

    return (
        <div className="flex flex-row w-full gap-5 justify-between">
            <ResearcherSummary researcherAmount={researcherAmount} lastTermResearcherAmount={lastTermResearcherAmount} />
            <TrainingSummary trainingAmount={trainingAmount} />
            <ActiveEventSummary activeEventAmount={activeEventAmount} conferencesAmount={conferencesAmount} seminarsAmount={seminarsAmount}/>
        </div>
    );
}