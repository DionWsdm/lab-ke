"use client"
import { Card } from "@/components/ui/card";
import { useRef, useState, useEffect } from "react";
import { currencyFormatter, getDateString } from "@/utils/util";
import { useRegistrationStore } from "@/stores/registrationStore";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Upload, MapPin, CalendarDays, BadgeCheck, FileUser, ChevronDown, ChevronUp } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { getAvailableTrainings } from "@/app/(main)/training/training.api";
import type { Training } from "@/interfaces/interface";
import Image from "next/image";

// ── About Section ────────────────────────────────────────────────────────────

export default function About() {
    const desc = "The Electric Energy Conversion Laboratory (EECL) offers world-class training programs designed for professionals, graduate researchers, and industry partners. Our curriculum bridges the gap between theoretical power electronics and practical laboratory implementation."
    
    return (
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-center">
            {/* Text */}
            <div className="flex flex-col gap-5 flex-1">
                <p className="text-h3 spacing text-2xl sm:text-3xl lg:text-h3 font-bold leading-snug">
                    Advanced Training & Research Seminars
                </p>
                <p className="text-text-primary text-b2 text-sm sm:text-base">{desc}</p>
                <div className="flex flex-wrap gap-3 items-center text-b4 font-medium">
                    <div className="flex gap-1 items-center text-base-primary">
                        <BadgeCheck className="size-5" />
                        <p>Certified Programs</p>
                    </div>
                    <div className="flex gap-1 items-center text-[#013880]">
                        <FileUser className="size-5" />
                        <p>Hands-on Lab Work</p>
                    </div>
                </div>
            </div>

            {/* Image */}
            <div className="w-full lg:w-auto shrink-0">
                <Image
                    src="/training.jpg"
                    alt="training"
                    width={1000}
                    height={1000}
                    className="w-full lg:w-120 max-h-64 lg:max-h-none object-cover object-center rounded-lg"
                />
            </div>
        </div>
    );
}