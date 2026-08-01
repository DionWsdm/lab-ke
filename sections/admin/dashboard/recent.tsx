// "use client"
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { RecentActivity, RecentActivityTimeRange, recentActivityTimeRanges } from "@/interfaces/interface";
// import { Newspaper, UserPen, Book, Calendar, Users, ChevronDown } from "lucide-react";
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
// import { Button } from "@/components/ui/button";
// import { useState } from "react";
// import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

// const ActivityIcons = {
//     "news": Newspaper,
//     "training": UserPen,
//     "research": Book,
//     "event": Calendar,
//     "team": Users,
// };

// const activities: RecentActivity[] = [
//     {
//         category: "training",
//         title: "Traning Registration",
//         description: "Candidate Alvino Revaldi (#REG-9912) applied for the Advanced Induction Training Program.",
//         when: "6h ago",
//     },
//     {
//         category: "team",
//         title: "Team Updated",
//         description: "Admin123 removed Alvino Revaldi (Technical Division) and added Ahmad Fauzan (Technical Division).",
//         when: "Oct 12",
//     },
// ];

// function Activity({ activity }: { activity: RecentActivity})
// {
//     const { category, title, description, when } = activity;
//     const Icon = ActivityIcons[category];

//     return (
//         <div className="flex flex-row justify-between">
//             <div className="flex flex-row gap-3 items-center">
//                 <Icon className="size-5 text-base-primary"/>
//                 <div className="flex flex-col w-120">
//                     <p className="font-semibold text-b3">{title}</p>
//                     <p>{description}</p>
//                 </div>
//             </div>
//             <p>{when}</p>
//         </div>
//     )
// }

// export default function Recent()
// {
//     const [timeRange, setTimeRange] = useState<RecentActivityTimeRange>("Last 7 days");

//     return (
//         <Card className="w-168.5 px-5 min-h-90">
//             <CardHeader className="flex justify-between border-b border-base-tertiary px-0 items-center">
//                 <p>Recent Activity</p>
//                 <DropdownMenu>
//                     <DropdownMenuTrigger>
//                         <Button className="flex flex-row gap-1">
//                             <p>{timeRange}</p>
//                             <ChevronDown />
//                         </Button>
//                     </DropdownMenuTrigger>
//                     <DropdownMenuContent>
//                         {
//                             recentActivityTimeRanges.map((timeRange, index) => <DropdownMenuItem key={index} onClick={() => setTimeRange(timeRange)}>{timeRange}</DropdownMenuItem>)
//                         }
//                     </DropdownMenuContent>
//                 </DropdownMenu>
//             </CardHeader>
//             <CardContent className="flex flex-col gap-5">
//                 {
//                     activities.map((activity, index) => <Activity activity={activity} key={index}/>)
//                 }
//                 <Pagination>
//                     <PaginationContent>
//                         <PaginationItem>
//                             <PaginationPrevious />
//                         </PaginationItem>
//                         <PaginationItem>
//                             <PaginationLink>1</PaginationLink>
//                         </PaginationItem>
//                         <PaginationItem>
//                             <PaginationLink isActive>2</PaginationLink>
//                         </PaginationItem>
//                         <PaginationItem>
//                             <PaginationLink>3</PaginationLink>
//                         </PaginationItem>
//                         <PaginationItem>
//                             <PaginationLink>...</PaginationLink>
//                         </PaginationItem>
//                         <PaginationItem>
//                             <PaginationNext />
//                         </PaginationItem>
//                     </PaginationContent>
//                 </Pagination>
//             </CardContent>
//         </Card>
//     );
// }