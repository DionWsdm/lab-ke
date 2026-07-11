import { Dispatch, SetStateAction } from "react";
import { 
    LayoutDashboard, 
    UserPen, 
    Book, 
    Calendar,
    Newspaper,
    Users,
    GalleryHorizontal,
} from "lucide-react";

export const publicPages = ["home", "who are we", "activity", "calculator", "training"] as const;
export type PublicPageType = typeof publicPages[number];
export type PublicPageStateProps = [PublicPageType, Dispatch<SetStateAction<PublicPageType>>];

export const adminPages = [
    {
        icon: LayoutDashboard, 
        title: "dashboard"
    }, 
    {
        icon: GalleryHorizontal,
        title: "gallery",
    },
    {
        icon: UserPen, 
        title: "training"
    }, 
    {
        icon: Book, 
        title: "research"
    }, 
    {
        icon: Calendar,
        title: "event",
    },
    {
        icon: Newspaper,
        title: "news",
    },
    {
        icon: Users,
        title: "team",
    },
] as const;
export type AdminPageType = typeof adminPages[number];
export type AdminPageStateProps = [AdminPageType, Dispatch<SetStateAction<AdminPageType>>];

export type RecentActivityCategory = "news" | "event" | "training" | "research" | "team";
export const recentActivityTimeRanges = ["Last 24 hours", "Last 7 days", "Last 30 days"] as const;
export type RecentActivityTimeRange = typeof recentActivityTimeRanges[number];
export interface RecentActivity {
    category: RecentActivityCategory,
    title: string,
    description: string,
    when: string,
};

export interface UpcomingEvent {
    date: Date,
    title: string,
    description: string,
}

export interface Achievement {
    title: string,
    secondTitle: string,
    location: string,
    awards: string[],
    desc: string,
    year: number,
}

export interface Training {
    id: string,
    title: string,
    regisStartDate: Date,
    regisEndDate: Date,
    detailUrl: string,
    location: string,
    priceFrom: number,
    priceTo: number,
    description?: string,
    benefits?: string,
    programs: Program[],
}

export interface Program {
    number: number,
    title: string,
    price: number,
    startDate: Date,
    endDate: Date,
    groupUrl: string,
}

export interface TrainingSpecific {
    id: string,
    title: string,
    regisStartDate: Date,
    regisDuration: number,
    detailUrl: string,
    location: string,
    priceFrom: number,
    priceTo: number
}

export interface GalleryImage {
    id: number,
    imageUrl: string,
    title: string,

}