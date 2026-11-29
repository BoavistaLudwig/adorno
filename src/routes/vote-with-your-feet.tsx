import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { asset } from "@/lib/asset";

export const Route = createFileRoute("/vote-with-your-feet")({ component: Home });

const sections = [
  {
    letter: "A",
    title: "National and local",
    intro:
      "Two levels of power. One is closed. One is open to any EU citizen who moves and registers.",
    cards: [
      {
        title: "National elections",
        image: asset("/card-national.jpg"),
        imageAlt: "A national parliament building with a flag and a closed door.",
        body: "The national parliament and the regional assemblies are for nationals only. An EU citizen does not vote there. That level stays closed.",
      },
      {
        title: "Local elections",
        image: asset("/card-local.jpg"),
        imageAlt: "A small town hall with a clock tower beside a ballot box.",
        body: "The mayor, the town council, and the neighborhood are for residents. Any EU citizen who lives there can vote and run. That is the local level.",
      },
    ],
  },
  {
    letter: "B",
    title: "The opportunity",
    intro:
      "The rule that lets you vote. And the count that decides where.",
    cards: [
      {
        title: "Article 22(1) TFEU",
        image: asset("/card-article22.jpg"),
        imageAlt: "A formal document with a seal and the outline of the EU circle of stars.",
        body: "Article 22(1) of the Treaty on the Functioning of the European Union gives every EU citizen the right to vote and stand in municipal elections in any other member state, under the same conditions as nationals. Directive 94/80/EC sets the mechanics. It is not a loophole. It is the rule.",
      },
      {
        title: "Organize the numbers",
        image: asset("/card-expert.jpg"),
        imageAlt: "A map of Europe with marked towns, a calculator, and figures with suitcases pointing at one town.",
        body: "Find the place that matches what you want. Move there. Support it with your vote. Then organize more people who move there for the same vision. That is the scale. A city of hundreds of thousands can turn on a few thousand people who arrive and vote. The method is the same everywhere.",
      },
    ],
  },
  {
    letter: "C",
    title: "The players",
    intro:
      "One finds the town and the missing votes. The other opens the door.",
    cards: [
      {
        title: "The expat",
        image: asset("/card-expert.jpg"),
        imageAlt: "A map of Europe with marked towns, a calculator, and figures with suitcases pointing at one town.",
        body: "Decide what you want. A conservative town. Low local tax. Fast permits. A place to bring and grow a business. Find where that already exists. Count the votes that are missing. Organize the group that registers there and flips the council.",
      },
      {
        title: "The local",
        image: asset("/card-local-welcome.jpg"),
        imageAlt: "A town hall with an open door and figures with suitcases arriving.",
        body: "If you want the same outcome and you are open to like-minded Europeans moving in, say so. Make the registration and the move simple. The people who arrive for that town will vote with you.",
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
            Draft v0.1 · 29 November 2026
          </p>
        </header>

        <section className="mt-10 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-accent uppercase">
              The opportunity
            </p>
            <h1 className="mt-2 font-display text-5xl leading-[1.02] font-medium tracking-tight text-fg sm:text-6xl">
              Vote with your feet
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg">
              EU citizens can move, register, and vote in local elections.
            </p>
            <p className="mt-6 max-w-xl border-l-2 border-accent pl-4 text-base leading-relaxed text-fg">
              Enough people in the right place can lock the council they want.
            </p>
            <div className="mt-6 max-w-xl space-y-4 text-sm leading-relaxed text-muted">
              <p>
                National elections stay with nationals. Local elections do not. The mayor, the council, the neighborhood — any EU citizen who lives there and registers can vote and run. That is the rule.
              </p>
              <p>
                The rest follows. Find the place that matches what you want. Count the votes that are missing. Move, register, and vote. The local who wants the same outcome opens the door. It is every municipality, not a special case.
              </p>
            </div>
          </div>
          <figure>
            <img
              src={asset("/cover-feet.jpg")}
              alt="A paper collage: feet walking across a map of Europe, a ballot box, and a town hall."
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
