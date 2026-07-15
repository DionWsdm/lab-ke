import PaymentHeader from "@/sections/public/training/payment/header";
import PaymentDetail from "@/sections/public/training/payment/detail";
import { getRegistrationsByTraining } from "@/services/registration.service";

export default async function PaymentVerificationPage({
  params,
}: {
  params: Promise<{ trainingId: string }>;
}) {
    const { trainingId } = await params;
    const registrations = await getRegistrationsByTraining(trainingId);
    
    return (
        <div className="min-h-screen bg-[#FAF7F4]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
                <PaymentHeader />
                <PaymentDetail registrations={registrations} />
            </div>
        </div>
    );
}