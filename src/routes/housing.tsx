import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteFooter } from "@/components/site-footer";
import { asset } from "@/lib/asset";
import { ResearchModal } from "@/components/research-modal";
import { DataModal } from "@/components/data-modal";

export const Route = createFileRoute("/housing")({ component: Home });

const sections = [
  {
    letter: "A",
    title: "The alternatives",
    intro:
      "A basic motorhome already exists and is cheaper than placing people in brick-and-mortar housing. Autonomous driving will make a larger version practical.",
    cards: [
      {
        title: "The standard motorhome",
        image: asset("/card-motorhome.jpg"),
        imageAlt: "A basic motorhome with a bed visible and a kettle on a table.",
        body: "A standard motorhome with a bed, kitchen, shower and toilet. Suitable for a single person, a couple or a small family. Available now from European manufacturers and from the first homologated Chinese models. It is cheaper than housing the same people in a conventional apartment, whether the comparison is rent or new construction.",
        meta: "Data by Grokbot.",
        metaKind: "data",
      },
      {
        title: "The autonomous motorhome",
        image: asset("/card-autonomous.jpg"),
        imageAlt: "A normal motorhome beside a larger pill-shaped autonomous unit marked approximately 12 metres.",
        body: "Autonomous driving removes the need for a special licence. The legal maximum in Europe is 12 m long, 2.55 m wide and 4 m high. The cockpit space is freed and the vehicle can navigate around bridges and bottlenecks. Larger units become practical. This change can arrive quickly.",
        meta: "Ongoing research by Grokbot.",
        metaKind: "autonomous",
      },
    ],
  },
  {
    letter: "B",
    title: "For whom?",
    intro:
      "A practical alternative for people priced out of cities and for people who arrived for work. Not a downgrade. A way to find the right place.",
    cards: [
      {
        title: "For migrants",
        image: asset("/card-near-job.jpg"),
        imageAlt: "A motorhome parked beside a workplace.",
        body: "People who arrive for work need to discover where they perform better and where they are happier—manufacturing, hotel work or other sectors. A motorhome lets them try different jobs and locations without being fixed to the neighbourhood that first housed them. Once they earn a stable salary they can rent a conventional place.",
      },
      {
        title: "For Europeans",
        image: asset("/card-settle.jpg"),
        imageAlt: "A motorhome on a road with a hill town, a river city, and countryside as options.",
        body: "Europeans whose skills do not cover the cost of a major city can use the same vehicle. Work that does not pay in Berlin or Lisbon may pay in the countryside of Italy, Romania or Poland. The motorhome is the means to go and see. This is the start of a transformation, not a step down.",
      },
    ],
  },
  {
    letter: "C",
    title: "What the government can do",
    intro:
      "Cheaper than building or renting brick-and-mortar housing, and an alternative use for idle factories.",
    cards: [
      {
        title: "The cost",
        image: asset("/card-cost.jpg"),
        imageAlt: "A tall stack of coins beside an apartment block, and a small stack beside a motorhome.",
        body: "cost-visual",
        meta: "Ongoing research by Grokbot.",
        metaLink: "https://grok.com/bot/5aca225c-e468-4e96-a206-2aec9b85a631",
        metaLinkText: "Open the research",
      },
      {
        title: "Industry plan B",
        image: asset("/card-factory.jpg"),
        imageAlt: "A car assembly line turning into motorhomes.",
        body: "Existing automotive plants can be refurbished and workers retrained. Motorhome production is a natural pivot when passenger-car volumes fall. Initial volumes can be filled by imports from China while European capacity comes online. The result is preserved employment and a mobile housing stock.",
      },
    ],
  },
] as const;

function Home() {
  const [researchOpen, setResearchOpen] = useState<"housing" | "autonomous" | null>(null);
  const [dataOpen, setDataOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <ResearchModal
        open={researchOpen !== null}
        onClose={() => setResearchOpen(null)}
        topic={researchOpen || "housing"}
      />
      <DataModal open={dataOpen} onClose={() => setDataOpen(false)} />
      <main className="mx-auto max-w-5xl px-5 pt-8 pb-20 sm:px-6">
        <header className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
          <p className="font-display text-lg leading-none text-fg">
            Adorno <span className="text-accent">Thinks and Thanks</span>
          </p>
          <p className="shrink-0 text-xs tracking-[0.14em] text-accent uppercase">
            Draft v0.4 · 6 December 2026
          </p>
        </header>

        <section className="mt-10 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-accent uppercase">
              The issue
            </p>
            <h1 className="mt-2 font-display text-5xl leading-[1.02] font-medium tracking-tight text-fg sm:text-6xl">
              The housing crisis
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg">
              Stop thinking in brick and mortar. Think in motorhomes.
            </p>
            <p className="mt-6 max-w-xl border-l-2 border-accent pl-4 text-base leading-relaxed text-fg">
              For those in need, those seeking work or refuge, and those priced out of high-competition cities.
            </p>
            <div className="mt-6 max-w-xl space-y-4 text-sm leading-relaxed text-muted">
              <p>
                The housing crisis has clear origins. Short-term rentals made tourist stays more profitable than long-term leases. International capital followed the yield. Then the migration crisis required housing large numbers of people, much of it funded by taxpayers. The result is a bottleneck which traditional construction has not solved.
              </p>
              <p>
                Motorhomes remove that constraint. They are mobile, can be purchased from China, and produced at industrial scale in Europe. People can travel the Union, test locations, and settle where work and cost of living align. Many would choose the countryside once they have explored the option.
              </p>
            </div>
          </div>
          <figure>
            <img
              src={asset("/cover-housing.jpg")}
              alt="A paper collage: a motorhome, a crossed-out apartment block, coins, a factory, and scissors cutting a brick wall."
              className="aspect-video w-full rounded-card border border-border object-cover"
            />
          </figure>
        </section>

        <div className="mt-16 space-y-14">
          {sections.map((section) => (
            <section key={section.letter} className="border-t border-border pt-8">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center bg-accent text-sm font-semibold text-ink">
                  {section.letter}
                </span>
                <div>
                  <h2 className="font-display text-3xl font-medium text-fg">{section.title}</h2>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-fg">{section.intro}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {section.cards.map((card) => (
                  <article
                    key={card.title}
                    className="rounded-card border border-border bg-surface p-5"
                  >
                    <h3 className="font-display text-2xl font-medium text-accent">{card.title}</h3>
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="mt-3 aspect-[3/2] w-full rounded-md border border-border object-cover"
                    />
                    {card.body === "cost-visual" ? (
                      <div className="mt-3 space-y-3 text-sm leading-relaxed text-fg">
                        <p>
                          For a single person, a couple, or a couple with a first child the government faces a choice. A fixed apartment ties them to the jobs within reach of that neighbourhood. A motorhome lets them search for work and for the place where they are more likely to settle and earn. The second path gets people into employment faster.
                        </p>
                        <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">
                          What the government pays each month
                        </p>
                        <p className="mt-2">
                          Apartment rent reflects typical build cost of roughly 200,000 €. Motorhome rent applies the same logic to a 50,000 € unit bought in bulk by a specialist provider that also handles maintenance.
                        </p>
                        <div className="grid grid-cols-2 gap-3 text-center">
                          <div className="rounded-md border border-border bg-bg p-3">
                            <p className="text-xs tracking-wider text-muted uppercase">Fixed city apartment</p>
                            <p className="mt-1 font-display text-xl font-medium">1,300 €/mo</p>
                            <p className="mt-1 text-xs text-muted">limited to local jobs</p>
                          </div>
                          <div className="rounded-md border border-accent bg-bg p-3">
                            <p className="text-xs tracking-wider text-accent uppercase">Motorhome rental</p>
                            <p className="mt-1 font-display text-xl font-medium">~400 €/mo</p>
                            <p className="mt-1 text-xs text-muted">free to find work</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="mt-3 text-sm leading-relaxed text-fg">{card.body}</p>
                    )}
                    {"meta" in card && card.meta ? (
                      <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-border pt-2 text-xs text-muted">
                        <span>{card.meta}</span>
                        {"metaKind" in card && card.metaKind === "data" ? (
                          <button
                            onClick={() => setDataOpen(true)}
                            className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                          >
                            Open the data
                          </button>
                        ) : "metaKind" in card && card.metaKind === "autonomous" ? (
                          <button
                            onClick={() => setResearchOpen("autonomous")}
                            className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                          >
                            Open the research
                          </button>
                        ) : "metaLink" in card && card.metaLink ? (
                          <button
                            onClick={() => setResearchOpen("housing")}
                            className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                          >
                            {card.metaLinkText || "Open the research"}
                          </button>
                        ) : null}
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <SiteFooter />
      </main>
    </div>
  );
}
