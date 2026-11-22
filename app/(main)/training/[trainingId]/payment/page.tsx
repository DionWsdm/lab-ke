import PaymentHeader from "@/sections/public/training/payment/header";
import PaymentDetail from "@/sections/public/training/payment/detail";


export default async function PaymentVerificationPage({
  params,
}: {
  params: Promise<{ trainingId: string }>;
}) {
    const { trainingId } = await params;
    
    return (
        <div className="min-h-screen bg-[#FAF7F4]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
                <PaymentHeader />
                <PaymentDetail key={trainingId} trainingId={trainingId} />
            </div>
        </div>
    );
}
