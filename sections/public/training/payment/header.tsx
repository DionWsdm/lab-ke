"use client"
import { useRegistrationStore } from "@/stores/registrationStore";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PaymentHeader()
{
    const router = useRouter();
    const { training } = useRegistrationStore();

    return (
        <>
        <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors mb-6"
        >
            <ChevronLeft className="w-4 h-4" />
            Kembali
        </button>

        <div className="mb-8">
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-2">
                Payment & Verification
            </h1>
            <p className="text-sm sm:text-base text-gray-500 max-w-lg">
                Complete your registration for <span className="font-medium text-gray-700">{training.title}</span>. Please follow the instructions below to finalize your training session seat.
            </p>
        </div>
        </>
    )
}