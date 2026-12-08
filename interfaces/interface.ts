import { Dispatch, SetStateAction } from "react";
import { 
    LayoutDashboard, 
    UserPen, 
    Book, 
    Calendar,
    Newspaper,
    Users,
    GalleryHorizontal,
    Lightbulb,
    Star,
} from "lucide-react";

export const publicPages = ["home", "who are we", "our works", "calculator", "training"] as const;
export type PublicPageType = typeof publicPages[number];
export type PublicPageStateProps = [PublicPageType, Dispatch<SetStateAction<PublicPageType>>];

export const adminPages = [
    {
        icon: LayoutDashboard,
        title: "content",
    },
    {
        icon: GalleryHorizontal,
        title: "gallery",
    },
    {
        icon: Lightbulb,
        title: "fun fact",
    },
    {
        icon: Star,
        title: "achievement",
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
        title: "article",
    },
    {
        icon: Users,
        title: "team",
    },
] as const;
export type AdminPageType = typeof adminPages[number];
export type AdminPageStateProps = [AdminPageType, Dispatch<SetStateAction<AdminPageType>>];

export type RecentActivityCategory = "article" | "event" | "training" | "research" | "team";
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
    id: number
    title: string,
    secondTitle: string | null,
    location: string,
    desc: string | null,
    year: number,
    firstAward: string | null,
    secondAward: string | null,
    thirdAward: string | null,
    fourthAward: string | null,
}

export interface Program {
    number: number,
    title: string,
    price: number,
    regisStartDate: Date,
    regisEndDate: Date,
    startDate: Date,
    endDate: Date,
    groupUrl?: string,
}

export type REGISTRATION_STATUS = "VERIFIED" | "PENDING" | "REJECTED";

export interface Registrant {
  email: string;
  phoneNumber: string;
  fullName: string,
  faculty: string;
  major: string;
  university: string;
  ktmUrl: string;
  paymentProofUrl: string;
  isVerified: REGISTRATION_STATUS;
  createdAt: Date;
  programNumber: number;
  program: Program;
  price: number;
};

export interface Training {
    id: string,
    title: string,
    regisStartDate: Date | null,
    regisEndDate: Date | null,
    location: string,
    priceFrom: number,
    priceTo: number,
    totalRegistrants: number;
    pendingRegistrants: number;
    description?: string;
    benefits?: string;
}

export interface TrainingSpecific {
  id: string;
  title: string;
  priceFrom: number;
  priceTo: number;
  regisStartDate: Date | null;
  regisEndDate: Date | null;
  location: string;
  createdAt: Date;
  updatedAt: Date;
  contactPerson?: string | null;
  links: import("@/lib/schemas/training-links.schema").TrainingLink[];
  registReceivedSubject: string | null;
  registReceivedBody: string | null;
  registVerifiedSubject: string | null;
  registVerifiedBody: string | null;
  registRejectedSubject: string | null;
  registRejectedBody: string | null;
  programs: Program[];
  regisration: Registrant[];
};

export interface TrainingStore {
    id: string,
    title: string,
    regisStartDate: Date | null,
    regisEndDate: Date | null,
    detailUrl: string,
    location: string,
    priceFrom: number,
    priceTo: number,
    description?: string,
    benefits?: string,
    contactPerson?: string | null,
    programs: Program[],
}

export interface GalleryImage {
    id: number,
    imageUrl: string,
    title: string,
}

export interface FunFact {
    id: number,
    desc: string,
    title: string,
    postUrl: string,
}

export interface Award {
    number: number,
    achievementId: number,
    title: string,
}

export interface Division {
    id: number,
    number: number,
    title: string,
}

export interface Staff {
    id: number,
    imageUrl: string, 
    name: string,
    role: string | null,
    linkedin: string,
    divisionId: number,
}

export interface Article {
    id: string,
    title: string,
    topic: string,
    content: string,
    imageUrl: string,
    createdAt: Date,
}

export interface Research {
    id: number,
    title: string,
    date: Date,
    journal: string,
    doi: string,
    createdAt: Date,
}
