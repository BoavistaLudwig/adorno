import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { asset } from "@/lib/asset";

export const Route = createFileRoute("/direct-democracy")({ component: Home });

const sections = [
  {
    letter: "A",
    title: "The current bottlenecks",
    intro:
      "Two limits keep decisions slow and distant. Time, and the system that sits between the vote and the result.",
    cards: [
      {
        title: "Votes every four years",
        image: asset("/card-four-years.jpg"),
        imageAlt: "A paper calendar with a long gap of four years and a clock.",
        body: "Citizens vote once every four years. By the time the next election arrives, the original problem has changed or the promised fix has been postponed. There is a permanent lag between what people want and what gets done.",
      },
      {
        title: "The party system",
        image: asset("/card-party-system.jpg"),
        imageAlt: "An old mechanical apparatus of gears and levers with a red X.",
        body: "Parties and politicians sit between the citizen and the decision. They filter, delay, and trade issues. The system was built for a slower century. It is now the bottleneck, not the solution.",
      },
    ],
  },
  {
    letter: "B",
    title: "What is already possible",
    intro:
      "Two systems already let citizens decide specific questions directly. Neither is theoretical.",
    cards: [
      {
        title: "Switzerland",
        image: asset("/card-switzerland.jpg"),
        imageAlt: "A red Swiss cross beside a ballot box and paper ballots.",
        body: "Citizens can propose constitutional changes and challenge laws passed by parliament. Mandatory referendums cover certain treaties and constitutional matters. The country has run this way for decades. It is the clearest working model.",
      },
      {
        title: "California",
        image: asset("/card-california.jpg"),
        imageAlt: "A paper outline of California beside a ballot and a sun.",
        body: "Ballot initiatives and referendums let voters propose and approve laws and constitutional amendments. Prop 13, term limits, and many other measures came from the ballot, not from the legislature. It is the largest-scale example outside Switzerland.",
      },
    ],
  },
  {
    letter: "C",
    title: "What you can do",
    intro:
      "The citizen and the politician both gain. One gets a direct say. The other gets a mandate that is harder to ignore.",
    cards: [
      {
        title: "The citizen",
        image: asset("/card-citizen.jpg"),
        imageAlt: "A paper silhouette placing a ballot, with conversation marks around them.",
        body: "Talk about it. Research the models. Vote for parties or candidates that support binding referendums. Share concrete examples. The more people treat direct votes as normal, the harder it is to keep them off the table.",
      },
      {
        title: "The politician",
        image: asset("/card-politician.jpg"),
        imageAlt: "A paper silhouette at a podium with a large ballot and a raised hand of support.",
        body: "A direct vote gives a clear mandate. If the public backs a measure, execution is simpler and opposition is weaker. Propose a referendum on a specific issue. Use the result as cover and as proof. It is leverage, not a loss of power.",
      },
    ],
  },
] as const;

function Home() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <main className="mx-auto max-w-5xl px-5 pt-8 pb-20 sm:px-6">
        <header className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
          <p className="font-display text-lg leading-none text-fg">
            Adorno <span className="text-accent">Thinks and Thanks</span>
          </p>
          <p className="shrink-0 text-xs tracking-[0.14em] text-accent uppercase">
            Draft v0.1 · 27 November 2026
          </p>
        </header>

        <section className="mt-10 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-accent uppercase">
              The opportunity
            </p>
            <h1 className="mt-2 font-display text-5xl leading-[1.02] font-medium tracking-tight text-fg sm:text-6xl">
              Direct democracy
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg">
              The biggest opportunity for Europe. The biggest gift.
            </p>
            <p className="mt-6 max-w-xl border-l-2 border-accent pl-4 text-base leading-relaxed text-fg">
              Unlock the shared willingness to try things. Turn common ideas into action.
            </p>
            <div className="mt-6 max-w-xl space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Europe has the wealth, the education, and the institutions. What it lacks is a direct line from what citizens want to what governments do. Elections every four years leave a permanent lag. Parties filter every proposal.
              </p>
              <p>
                Direct democracy closes that gap. Citizens vote on specific questions. Switzerland has done it for decades. California does it at state scale. The result is not chaos. It is a system that can try things, keep what works, and stop what does not. That is how a place becomes heaven on earth.
              </p>
            </div>
          </div>
          <figure>
            <img
              src={asset("/cover-democracy.jpg")}
              alt="A paper collage: a ballot box, Swiss cross, scissors cutting red tape, and an outline of Europe."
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
