"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  FileText,
  UserCircle,
  Phone,
  FlaskConical,
  Home,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useRegistrationStore } from "@/stores/registrationStore";

const steps = [
  {
    number: 1,
    title: "Payment Verification",
    description:
      "Our admin will verify your transaction against the uploaded proof of transfer. This usually happens within 24 business hours.",
  },
  {
    number: 2,
    title: "Registration Confirmation",
    description:
      "Once verified, you will receive an official EECL registration code and a digital receipt via the email provided during checkout.",
  },
  {
    number: 3,
    title: "WhatsApp Group Invitation",
    description:
      "Once your payment is verified, you will receive an invitation to our official WhatsApp group for real-time collaboration and information.",
  },
];

export default function RegistrationSubmittedPage() {
  const router = useRouter();
  const { email } = useRegistrationStore();
  
  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-16">
      {/* Hero */}
      <div className="flex flex-col items-center text-center mb-5">
        <div className="w-20 h-20 rounded-2xl border-2 border-gray-200 bg-white flex items-center justify-center mb-6 shadow-sm">
          <CheckCircle className="w-10 h-10 text-[#8B1A1A]" />
        </div>
        <h1 className="text-4xl font-bold text-[#8B1A1A] mb-4">
          Registration Submitted
        </h1>
        <p className="text-gray-600 max-w-md leading-relaxed mb-5">
          Thank you for your payment. Please check your email {email} within{" "}
          <span className="font-semibold text-gray-900">&lt; 48 hours</span> for
          payment verification and your registration confirmation.
        </p>
        <p className="text-base-primary font-semibold">If you do not receive any email from us within 48 hours, please contact the person listed below.</p>
      </div>

      {/* Divider */}
      <div className="w-full max-w-4xl border-t border-amber-700/30 mb-10" />

      {/* Cards Grid */}
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {/* Next Steps */}
        <Card className="lg:col-span-2 border border-gray-200 bg-white shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-gray-900 text-lg">
              <FileText className="w-5 h-5 text-gray-700" />
              Next Steps
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#1E3A5F] text-white text-sm font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  {step.number}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">
                    {step.title}
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Right Column */}
        <div className="flex flex-col gap-4">
          {/* Contact Support */}
          <Card className="border border-gray-200 bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-[#1E3A5F] text-base">
                <Phone className="w-4 h-4" />
                Contact Support
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-500">
                Need immediate assistance or have questions about your payment?
                Contact our administrative team:
              </p>

              {/* Admin */}
              <div className="flex items-center justify-between border border-gray-100 rounded-lg p-3 bg-gray-50 gap-5">
                <div className="flex items-center gap-2">
                  <UserCircle className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-gray-800">
                      Email
                    </p>
                  </div>
                </div>
                <a href="mailto:energyconversionitscampus@gmail.com" className="text-xs text-[#8B1A1A] font-medium hover:underline"> 
                  Click Here!
                </a>
              </div>

              {/* Hotline */}
              <div className="flex items-center justify-between border border-gray-100 rounded-lg p-3 bg-gray-50 gap-5">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-gray-800">
                      WhatsApp
                    </p>
                  </div>
                </div>
                <a
                  href="https://wa.me/628517333091"
                  className="text-xs text-[#8B1A1A] font-medium hover:underline text-right"
                >
                  +62 851-7333-091 (FAUZI)
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Back to Home */}
      <Button
        onClick={() => router.push("/")}
        className="bg-[#8B1A1A] hover:bg-[#6B1414] text-white px-10 py-6 rounded-lg text-base font-semibold gap-2"
      >
        <Home className="w-4 h-4" />
        Back to Home
      </Button>
    </div>
  );
}