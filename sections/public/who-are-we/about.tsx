import Image from "next/image";
import { getSiteContent } from "@/services/site-content.service";
import type { SiteContentInput } from "@/lib/schemas/site-content.schema";

export default async function About({ content }: { content?: SiteContentInput["team"] }) {
  const team = content ?? (await getSiteContent()).team;
  return (
    <section className="flex w-full flex-col gap-5">
      <h2 className="text-2xl font-bold text-base-primary lg:text-3xl">{team.title}</h2>
      <div className="flex flex-col-reverse items-center gap-6 lg:flex-row lg:gap-10">
        <p className="w-full min-w-0 flex-1 whitespace-pre-wrap break-words text-base leading-relaxed text-text-primary">{team.content}</p>
        {team.imageUrl && <Image src={team.imageUrl} alt={team.imageAlt} width={900} height={600} className="h-auto max-h-96 w-full rounded-lg object-cover lg:w-1/2" />}
      </div>
    </section>
  );
}
