import { Dispatch, SetStateAction } from "react";
import { 
    LayoutDashboard, 
    UserPen, 
    Book, 
    Calendar,
    Newspaper,
    Users,
} from "lucide-react";

export const publicPages = ["home", "people", "activity", "calculator", "training"] as const;
export type PublicPageType = typeof publicPages[number];
export type PublicPageStateProps = [PublicPageType, Dispatch<SetStateAction<PublicPageType>>]

export const adminPages = [
    {
        icon: LayoutDashboard, 
        title: "dashboard"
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
export type AdminPageStateProps = [AdminPageType, Dispatch<SetStateAction<AdminPageType>>]