import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteFooter } from "@/components/site-footer";
import { asset } from "@/lib/asset";
import { ResearchModal } from "@/components/research-modal";
import { ProductModal, products } from "@/components/product-modal";

export const Route = createFileRoute("/migration")({ component: Home });

const sections = [
  {
    letter: "A",
    title: "Commercialize the known solutions",
    intro:
      "The free market takes over. People have to earn money doing it. Otherwise the government will find endless excuses to postpone the effort.",
    cards: [
      {
        title: "Deportation",
        image: asset("/card-deportation.jpg"),
        imageAlt: "An open jail door, a short path, and a plane already on the runway.",
        body: "Deportation for criminals. Makes sense. Doesn't work well yet. Sometimes 1 plane is booked for 1 deportee. Let the free market run it. Eventually migrants will run ICE-like agencies and make a lot of money. Win win.",
        meta: "Ongoing research by Grokbot.",
        metaLinkText: "Open the research",
      },
      {
        title: "Remigration",
        image: asset("/card-remigration.jpg"),
        imageAlt: "Three options on a table: a seminar, a home, and another city.",
        body: "Remigration for anyone who can't make it and depends on social welfare. People lost in Europe, or disgusting people with no shame about living on strangers' costs. Also makes sense. Still new. It will cost more than deportation. Let someone earn 90.000€/month if they can remigrate 90.000 people/month.",
        meta: "Ongoing research by Grokbot.",
        metaLinkText: "Open the research",
      },
    ],
  },
  {
    letter: "B",
    title: "Invent additional solutions",
    intro:
      "Even with deportation and remigration, the nation still changes. Many migrants will stay through work. If their votes will change your home country, invent more solutions.",
    close:
      "Without these solutions written into law, the left will eventually naturalize migrants for votes.",
    caution: "Be careful",
    close2:
      "If humanoid robots are eventually produced in the millions, the need for workers will change.",
    caution2: "Be careful",
    cards: [
      {
        title: "World-class work visa",
        image: asset("/card-visa.jpg"),
        imageAlt: "A blank business identification card with a chip and a color stripe.",
        body: "A world-class working visa. Attractive to the employer, the worker, and the country. NO welfare. NO vote. NO naturalization. None of it happens on its own. Health, no work, and leaving the country are paid privately. Not by the taxpayer.",
        meta: "Ongoing research by Grokbot.",
        metaLink: "https://grok.com/bot/81167b95-e090-450f-a1ec-876b2e8ac72e",
        metaLinkText: "Open the research chat",
      },
      {
        title: "Second-class citizenship",
        image: asset("/card-citizenship.jpg"),
        imageAlt: "A formal certificate with a seal, not a plastic card.",
        body: "A counteroffer to residency. Countries already sell that: no welfare, no vote, no naturalization. A safe country is already a plan B. Good enough to settle. Good enough to bring your family. NO automatic citizenship. The country does not have to change because you stayed.",
        meta: "Ongoing research by Grokbot.",
        metaLink: "https://grok.com/bot/5b643de4-ac85-4e25-8d4e-6684ef41cb96",
        metaLinkText: "Open the research",
      },
    ],
  },
  {
    letter: "C",
    title: "Punish the crisis",
    intro:
      "Enforce what is already ruled. Tax money cannot go to people who never paid in or to other nations while your own suffers. Repeat offenders who kill or rape must stay off the street. Punish the releases and the waste.",
    cards: [
      {
        title: "Money",
        image: asset("/card-tax.jpg"),
        imageAlt: "A unit chart: a small cluster of dots beside a much larger red field.",
        body: "Tax money has to be worth something to the people who pay it. It is not, when it goes to other nations and to people who never paid in. Waste and fraud have to be punished. Start there. The taxpayer decides what the money is for. What is not acceptable is against the law.",
        meta: "One-time research by Grokbot.",
        metaLinkText: "Open the research",
      },
      {
        title: "Violence",
        image: asset("/card-offenders.jpg"),
        imageAlt: "A few dots beside a tall stack of marks. A small group, most of the harm.",
        body: "Repeat offenders have to be dealt with. So do the judges and prosecutors who let them back on the street. They leave them out after a killing or a gang rape. They make everyone look bad. They create the harm. This is common sense. Punish both.",
        meta: "One-time research by Grokbot.",
        metaLinkText: "Open the research",
      },
    ],
  },
] as const;

function Home() {
  const [researchOpen, setResearchOpen] = useState<"visa" | "citizenship" | "deportation" | "remigration" | "money" | "violence" | null>(null);
  const [productOpen, setProductOpen] = useState<"deportation" | "remigration" | "visa" | "isa" | null>(null);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <ResearchModal
        open={researchOpen !== null}
        onClose={() => setResearchOpen(null)}
        topic={researchOpen || "visa"}
      />
      <ProductModal
        open={productOpen !== null}
        onClose={() => setProductOpen(null)}
        topic={productOpen}
      />
      <main className="mx-auto max-w-5xl px-5 pt-8 pb-20 sm:px-6">
        <header className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
          <p className="font-display text-lg leading-none text-fg">
            Adorno <span className="text-accent">Thinks and Thanks</span>
          </p>
          <p className="shrink-0 text-xs tracking-[0.14em] text-accent uppercase">
            Draft v0.5 · 4 December 2026
          </p>
        </header>

        <section className="mt-10 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-accent uppercase">
              The issue
            </p>
            <h1 className="mt-2 font-display text-5xl leading-[1.02] font-medium tracking-tight text-fg sm:text-6xl">
              The migration crisis
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg">
              One focus: the migration crisis. Not migration.
            </p>
            <p className="mt-6 max-w-xl border-l-2 border-accent pl-4 text-base leading-relaxed text-fg">
              We need to make different people earn more money with what we want.
            </p>
            <div className="mt-6 max-w-xl space-y-4 text-sm leading-relaxed text-muted">
              <p>
                This insane version of migration succeeded for so long because it is wanted.
                Employers want it because migrants work harder. An asylum industry grew where
                some Germans earn 90.000€ a month. Everyday citizens appreciate it as an
                enrichment, because some migrants have a much more outgoing, schmoozing
                character than Europeans.
              </p>
              <p>
                Because of that, you cannot simply end the crisis. Your own people appreciate them, the asylum industry has made some people rich, and employers need the work. So the response has to be built differently.
              </p>
            </div>
          </div>
          <figure>
            <img
              src={asset("/cover-crisis.jpg")}
              alt="A paper collage: a plane, coins, a visa, scissors cutting red tape, and a gavel."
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
                    <p className="mt-3 text-sm leading-relaxed text-fg">{card.body}</p>
                    {"meta" in card && card.meta ? (
                      <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-border pt-2 text-xs text-muted">
                        <span>{card.meta}</span>
                        <button
                          onClick={() =>
                            setResearchOpen(
                              card.title === "Deportation"
                                ? "deportation"
                                : card.title === "Remigration"
                                ? "remigration"
                                : card.title === "Second-class citizenship"
                                ? "citizenship"
                                : card.title === "Money"
                                ? "money"
                                : card.title === "Violence"
                                ? "violence"
                                : "visa"
                            )
                          }
                          className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                        >
                          {"metaLinkText" in card ? card.metaLinkText || "Open the research" : "Open the research"}
                        </button>
                      </div>
                    ) : null}
                    {card.title === "Deportation" || card.title === "Remigration" || card.title === "World-class work visa" ? (
                      <div className="mt-3 border-t border-border pt-2 text-xs text-muted">
                        <p className="font-medium tracking-wider text-accent uppercase">Final product</p>
                        <button
                          onClick={() =>
                            setProductOpen(
                              card.title === "Deportation"
                                ? "deportation"
                                : card.title === "Remigration"
                                ? "remigration"
                                : "visa"
                            )
                          }
                          className="mt-1 block text-left text-fg underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                        >
                          {card.title === "Deportation"
                            ? products.deportation.tease
                            : card.title === "Remigration"
                            ? products.remigration.tease
                            : products.visa.tease}
                        </button>
                      </div>
                    ) : null}
                    {card.title === "World-class work visa" ? (
                      <div className="mt-3 border-t border-border pt-2 text-xs text-muted">
                        <p className="font-medium tracking-wider text-accent uppercase">Final product</p>
                        <button
                          onClick={() => setProductOpen("isa")}
                          className="mt-1 block text-left text-fg underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                        >
                          {products.isa.tease}
                        </button>
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
              {"close" in section ? (
                <aside className="mt-4 max-w-2xl border-l-2 border-accent bg-surface px-4 py-3">
                  {"caution" in section ? (
                    <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">
                      {section.caution}
                    </p>
                  ) : null}
                  <p className="mt-1 text-sm leading-relaxed text-fg">{section.close}</p>
                </aside>
              ) : null}
              {"close2" in section ? (
                <aside className="mt-3 max-w-2xl border-l-2 border-accent bg-surface px-4 py-3">
                  {"caution2" in section ? (
                    <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">
                      {section.caution2}
                    </p>
                  ) : null}
                  <p className="mt-1 text-sm leading-relaxed text-fg">{section.close2}</p>
                </aside>
              ) : null}
            </section>
          ))}
        </div>

        <SiteFooter />
      </main>
    </div>
  );
}
