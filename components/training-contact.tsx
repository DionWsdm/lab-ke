import { trainingContact } from "@/lib/training-contact";

export default function TrainingContact({ contact }: { contact?: string | null }) {
  const text = trainingContact(contact);
  if (!text.trim()) return null;
  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm">
      <p className="mb-2 font-semibold">Contact Person</p>
      <p className="whitespace-pre-wrap break-words">{text}</p>
    </div>
  );
}
