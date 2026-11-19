import { Card } from "@/components/ui/card";
import { researchIcons } from "@/lib/research-icons";
import { getSiteContent } from "@/services/site-content.service";

export default async function Area() {
  const { research } = await getSiteContent();
  return (
    <section className="flex w-full flex-col gap-8">
      <div className="space-y-3">
        <h2 className="text-h4">{research.title}</h2>
        {research.caption && <p className="whitespace-pre-wrap text-text-primary">{research.caption}</p>}
      </div>
      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {research.cards.map((card) => {
          const Icon = researchIcons[card.icon];
          return (
            <Card key={card.id} className="flex min-w-0 flex-col gap-6 p-7 sm:p-10">
              <div className="flex size-16 items-center justify-center rounded-lg bg-base-primary/5"><Icon className="size-6 text-base-primary" aria-hidden="true" /></div>
              <h3 className="break-words text-xl font-semibold">{card.title}</h3>
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-text-primary">{card.caption}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
