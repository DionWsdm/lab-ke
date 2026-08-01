"use client";
import { ArrowLeft  } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Back()
{
    const router = useRouter();
    return (
        <div className="flex items-center hover:cursor-pointer gap-1 text-base-primary border-b border-base-primary" onClick={() => router.back()}>
            <ArrowLeft className="size-4"/>
            <p>Go Back</p>
        </div>
    );
}