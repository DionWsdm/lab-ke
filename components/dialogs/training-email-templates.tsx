import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export type TrainingEmailTemplatesValue = {
  registReceivedSubject: string;
  registReceivedBody: string;
  registVerifiedSubject: string;
  registVerifiedBody: string;
  registRejectedSubject: string;
  registRejectedBody: string;
};

type Props = {
  value: TrainingEmailTemplatesValue;
  onChange: (value: TrainingEmailTemplatesValue) => void;
};

const templates = [
  { key: "received", title: "Registrasi diterima", subject: "registReceivedSubject", body: "registReceivedBody" },
  { key: "verified", title: "Registrasi terverifikasi", subject: "registVerifiedSubject", body: "registVerifiedBody" },
  { key: "rejected", title: "Registrasi ditolak", subject: "registRejectedSubject", body: "registRejectedBody" },
] as const;

export function TrainingEmailTemplates({ value, onChange }: Props) {
  const update = (key: keyof TrainingEmailTemplatesValue, next: string) => {
    onChange({ ...value, [key]: next });
  };

  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <h3 className="font-semibold">Email registrasi</h3>
      <p className="mt-2 text-sm text-gray-500">
        Subject atau isi yang dikosongkan akan menggunakan template bawaan. Token yang tersedia: {" "}
        <code>{"{participantName}"}</code>, <code>{"{trainingTitle}"}</code>, <code>{"{programTitle}"}</code>,{" "}
        <code>{"{programStartDate}"}</code>, <code>{"{programEndDate}"}</code>, <code>{"{groupUrl}"}</code>, <code>{"{contactPerson}"}</code>, <code>{"{trainingLinks}"}</code>.
      </p>
      <p className="mt-3 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm leading-relaxed text-blue-900">
        Daftar tautan training hanya dikirim melalui email Registrasi terverifikasi setelah admin menyetujui pendaftaran.
        Token {"{trainingLinks}"} hanya diisi pada email tersebut; pada email diterima atau ditolak, token ini dikosongkan.
      </p>
      <div className="mt-4 flex flex-col gap-5">
        {templates.map(({ key, title, subject, body }) => (
          <section key={key} className="flex flex-col gap-2 border-t border-gray-100 pt-4">
            <h3 className="font-medium">{title}</h3>
            <div className="flex flex-col gap-1">
              <Label htmlFor={`${key}-subject`}>Subject</Label>
              <Textarea
                id={`${key}-subject`}
                rows={2}
                value={value[subject]}
                onChange={(event) => update(subject, event.target.value)}
                placeholder="Gunakan subject bawaan"
              />
            </div>
            <div className="flex flex-col gap-1">
              <Label htmlFor={`${key}-body`}>Isi email</Label>
              <Textarea
                id={`${key}-body`}
                rows={7}
                value={value[body]}
                onChange={(event) => update(body, event.target.value)}
                placeholder="Gunakan isi email bawaan"
              />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
