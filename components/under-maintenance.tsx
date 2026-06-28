// components/under-maintenance.tsx
"use client";

import { FlaskConical, Wrench, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";

export default function UnderMaintenance() {
    const router = useRouter();

    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 bg-[#FAF7F4]">
            {/* Icon */}
            <div className="relative mb-8">
                <div className="w-24 h-24 rounded-2xl bg-[#8B1A1A]/10 flex items-center justify-center">
                    <FlaskConical className="w-12 h-12 text-[#8B1A1A]" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-amber-100 border-2 border-white flex items-center justify-center">
                    <Wrench className="w-4 h-4 text-amber-600" />
                </div>
            </div>

            {/* Text */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 text-center mb-3">
                Under Maintenance
            </h1>
            <p className="text-sm sm:text-base text-gray-500 text-center max-w-md leading-relaxed mb-2">
                This page is currently being worked on. We're putting in the effort to make it great.
            </p>
            <p className="text-sm text-gray-400 text-center mb-10">
                Please check back later.
            </p>

            {/* Divider */}
            <div className="w-16 h-0.5 bg-[#8B1A1A]/20 rounded-full mb-10" />

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
                <Button
                    onClick={() => router.back()}
                    variant="outline"
                    className="gap-2 border-gray-200 text-gray-600 hover:border-[#8B1A1A]/30 hover:text-[#8B1A1A]"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Go Back
                </Button>
                <Button
                    onClick={() => router.push("/")}
                    className="bg-[#8B1A1A] hover:bg-[#6B1414] text-white gap-2"
                >
                    Back to Home
                </Button>
            </div>

            {/* Footer note */}
            <p className="mt-16 text-xs text-gray-300">
                © EECL — Electric Energy Conversion Laboratory
            </p>
        </div>
    );
}