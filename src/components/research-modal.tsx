type ResearchEntry = {
  timestamp: string;
  title?: string;
  items: string[];
};

const workVisaResearch: ResearchEntry[] = [
  {
    timestamp: "18 November 2026",
    title: "First research run",
    items: [
      "Work status without automatic citizenship can still be attractive. Singapore's Employment Pass is purely a work permit; permanent residence is a separate, discretionary decision. Germany's Blue Card leads at most to settlement after 21–27 months, not to citizenship.",
      "Insurance instead of welfare already works. Sweden requires employer-paid health, life, injury and pension cover from day one. The Netherlands and Switzerland require individual health insurance. The UK charges an upfront health surcharge of £1,035 a year.",
      "Salary floors tied to wages stop undercutting. Denmark's pay limit is DKK 552,000 (cash and pension only). The UK rule is £41,700 or the occupation's going rate, whichever is higher.",
      "A trusted-employer fast lane works only with enforcement. Dutch recognised sponsors get decisions in about two weeks with roughly a 99% approval rate. The UK care visa without that enforcement led to exploitation and 1,948 employer licences revoked; overseas care recruitment was stopped in July 2025.",
      "Workers should be able to change employers. Qatar, Saudi Arabia and the UAE have removed the employer's legal veto on changing jobs or leaving, at least on paper. The UAE also covers unpaid wages through mandatory insurance of up to AED 20,000.",
      "The EU Blue Card is already a strong base. The 2024 recast accepts 6-month contracts, uses a salary band of 1.0–1.6 times average pay, and allows moving within the EU after 12 months. Germany alone issued 41,215 cards in 2023.",
      "History points the same way. The German guest worker program, the US Bracero program, the Gulf sponsorship system and the UK care route all show that a temporary visa tied to one employer, without enforcement or a clear membership rule, ends in either exploitation or unplanned settlement.",
    ],
  },
  {
    timestamp: "22 November 2026",
    title: "Second run",
    items: [
      "The EU Single Permit recast (Directive 2024/1233, to be transposed by 21 May 2026) lets a worker be tied to their first employer for at most 6 months, and allows 3 months of unemployment, or 6 after two years. Article 12 requires equal treatment in social security, which limits how far a European product can swap contributory cover for private insurance.",
      "The UK's earned settlement plan (government response, 12 Nov 2026) is a clear case of a work visa that does not automatically lead to citizenship. The default wait for settlement becomes 10 years, dropping to 5 years from £50,271 or for public-service roles, and to 3 years from £125,141, or rising to 20 years if public funds were claimed. Applicants need B2 English, and citizenship still requires 12 months already settled.",
      "Portugal has confirmed the D3 salary floor on an official page: 1.5 times average gross pay, or 3 times the IAS, with lower multiples for shortage jobs. Lei 61/2025 adds a 2-year wait for family reunification, with highly qualified workers and Blue Card holders exempt. An AIMA task force made 386,791 decisions to clear a backlog of over a million cases.",
      "New Zealand's AEWV dropped the median-wage floor on 10 March 2025, in favour of the minimum wage plus market rate. A 2024 Public Service Commission review found Immigration NZ had cut verification checks in 2022–23 to meet processing targets, which raised the risk of exploitation.",
      "Gulf reforms still look weaker in practice. An ILO paper on Saudi Arabia (Nov 2025) records allegations that kafala remains largely intact: workers can only change jobs freely after one year, only 618 final-exit permits were obtained by workers, and about 3.6 million domestic and farm workers are excluded. In Qatar, 60,251 job changes had been approved by September 2024, but unpaid wages are still the main complaint.",
    ],
  },
];

const citizenshipResearch: ResearchEntry[] = [
  {
    timestamp: "19 November 2026",
    title: "Baseline survey: denizen statuses, Gulf/Asian residence products, Baltic non-citizens, EU LTR law, historical precedents",
    items: [
      "The EU long-term residence rules haven't been updated. Directive 2003/109/EC still applies: status after 5 years, equal treatment in work and welfare, no political rights, and the status is lost after 12 months outside the EU. The 2022 proposal to shorten the wait to 3 years has been stuck since 2024.",
      "UAE Golden Visa: 5 or 10 years, renewable, with no sponsor needed. Holders can bring a spouse, children of any age and parents, and there's no limit on time spent abroad. It never leads to citizenship.",
      "Saudi Premium Residency: permanent residence for a one-time SAR 800,000, or SAR 100,000 a year. Since 2024 there are also SAR 4,000 versions tied to a role, such as investor or skilled professional.",
      "Japan's Zainichi special permanent residents: about 274,000 people (end of 2024). Because Japan grants citizenship only by descent, the status passes from generation to generation.",
      "Latvian non-citizens: down from about 730,000 in 1995 to about 166,000 in 2025. Since 2020 their newborn children automatically become citizens, so the status is no longer inherited.",
      "Estonia: non-citizens with grey passports fell to about 59,000. A 2025 constitutional amendment removed local voting rights from non-EU foreigners, and from stateless residents as of March 2026.",
      "Two European Court of Human Rights rulings set the legal limits. In Andrejeva v. Latvia (2009), cutting a pension only because the person lacked citizenship was ruled discrimination. In Kurić v. Slovenia (2012), erasing 25,671 settled residents from the register was ruled a violation.",
      "Germany is the main failure case. Settlement continued after guest-worker recruitment stopped in 1973. Birthright citizenship came in 2000, and the 2024 reform cut the wait to 5 years and allowed dual citizenship. Naturalisations hit a record 291,955 in 2024.",
      "The strongest barriers in Europe are in Liechtenstein, Andorra and Switzerland. Liechtenstein requires a municipal vote, parliament and the Prince, with a legal right only after 30 years. Andorra requires 20 years. Switzerland requires federal, cantonal and municipal approval after 10 years.",
    ],
  },
  {
    timestamp: "22 November 2026",
    title: "Thin-area run: Singapore PR rules, Qatar/Bahrain/Oman residence, US nationals, Dutch Moluccans, British residual statuses, 2025–26 European naturalisation tightening",
    items: [
      "The closest European template is the Dutch Moluccans Act of 1976. About 12,500 people are treated as Dutch in law but are not Dutch nationals. They have no national or provincial vote, keep local and European Parliament votes, and can naturalise for free.",
      "Qatar's Permanent Residency Law No. 10/2018 requires 20 years' residence (10 if born there) and Arabic, and caps grants at 100 a year. Holders get health, education, property and family rights, but not citizenship.",
      "Singapore PR tightens from 1 December 2025: status is lost if no re-entry permit is in place within 180 days, and it can be revoked for undesirable conduct, including political interference. About 450 PR sons a year gave up PR to avoid national service in 2014–2023. In 2024, 22,766 people became citizens and 35,264 became PRs.",
      "The UK is lengthening the path to settlement. In its November 2026 response, the standard wait goes from 5 to 10 years, or 20 for anyone who used public funds. The rules start in December 2026 and take effect in 2027.",
      "Portugal, Sweden and Italy also tightened in 2025–26. Portugal raised naturalisation to 7 years for EU and Portuguese-speaking nationals and 10 for others, and birthright citizenship now needs a parent with 5 years' legal residence. Sweden went from 5 to 8 years on 6 June 2026. Italy limited citizenship by descent. A Dutch bill to go from 5 to 10 years is still being drafted.",
      "US birthright citizenship was left standing. In Trump v. Barbara (30 June 2026), the Supreme Court struck down the executive order ending it. There are about 12.8 million green-card holders, 8.7 million of them eligible to naturalise but not naturalised. American Samoa remains the main US case of non-citizen nationals.",
      "Residual British statuses such as British Overseas Citizens and British Protected Persons confer no right to live in the UK. They can register as citizens only if they hold no other nationality. Windrush compensation has paid £133.48m on 4,221 of 12,414 claims as of August 2026.",
    ],
  },
];

const housingResearch: ResearchEntry[] = [
  {
    timestamp: "20 November 2026",
    title: "First collection run — Berlin, Paris, Barcelona, Amsterdam, Vienna, Lisbon",
    items: [
      "Berlin: government housing benefit up to €449/month for one person and €543.40 for two, heating extra €102–133 (AV-Wohnen). Emergency accommodation ~€35 per person per day.",
      "Paris: housing benefit counts rent up to €336.97 (single) or €406.40 (couple) plus €61.29 charges. Emergency hotel places €22.1/night, CHRS shelters €42.8 (IGAS 2025).",
      "Barcelona: new leases averaged €1,140.89/month in Q2 2026. City temporary units cost €40.36/day.",
      "Amsterdam: rent benefit counts rent up to €932.93/month. Average bare rent ~€600 social / €1,100 mid-range.",
      "Vienna: minimum income includes €307.47 for housing; rent supplement can raise to €667.78. Average rent with charges €694.3/month.",
      "Lisbon: median new lease €17.79/m². Affordable-rental scheme caps a one-bed at €1,006.",
      "Long-term motorhome (Germany): roadsurfer subscription from €1,147/month (insurance + maintenance included, fuel and pitch extra). Schaffer-Mobil €999/month (24-month) or €1,098.90 (1–6 months). Camplust from €1,890/month in winter.",
      "Pitch fees roughly double the motorhome basket (examples: Amsterdam €22–32/night, Berlin €12 + €12.50 per adult).",
      "Public/NGO examples: Ireland lends Travellers up to €80k for caravans. Bristol charges van dwellers £31.50/week for council pitches. Barcelona built 12 APROP container flats for €940k.",
    ],
  },
  {
    timestamp: "22 November 2026",
    title: "Second collection run",
    items: [
      "Berlin: Bürgergeld for 2026 is still €563 a month. Of that, €45.68 is meant for electricity for a single adult. In 2025, 12,677 single Bürgergeld households in Berlin had to top up the rent themselves, by €193.06 a month on average.",
      "Paris: Samusocial's 2025 report shows Paris spent €129.52m on hotel nights for homeless people, about 16,930 nights a day, which works out to about €20.96 per person per night. National 2026 cost per night: hotel €22.11, emergency shelter €29.01, CHRS hostel €43.05.",
      "Barcelona: official rental statistics confirm average new-contract rent of €1,140.89 in Q2 2026. First monthly pitch price near the city: €279 a month at Camping L'Avencó, about 50 km out, March to November, electricity extra.",
      "Amsterdam: Nibud averages for one person (June 2026): electricity €29.50, gas in a flat €114, and water €17.70 a month. A 2019 municipal note still puts emergency shelter at €40 per person per night.",
      "Vienna: the city's homelessness service had 4,628 places at the end of 2025 but publishes no cost per place. Obdach Wien spent €47.3m in 2025, of which €9.0m went to short-stay emergency houses.",
      "Lisbon: on 8 April 2026 the council gave Housing First €383,250 for 12 months for at least 50 homes, about €639 per home per month. That's the council's share only.",
      "Motorhomes: Schaffer-Mobil's base model does have a shower and WC. At €999 a month on a 24-month contract, with insurance and tax included, it is still the cheapest livable motorhome found so far. Bruchköbel in Germany charges €450 per person per month for council-run homeless tiny houses and containers.",
      "Still missing: no public body housing people in motorhomes. Spanish and Portuguese operators still quote long-term prices only on request. No contents-insurance figure for any city. No long-stay pitch rates yet for Vienna, Amsterdam or Paris.",
    ],
  },
];

const deportationResearch: ResearchEntry[] = [
  {
    timestamp: "No run yet",
    title: "Research not started",
    items: [
      "No research run has been collected for deportation yet. The research layer stays here. Findings will be added as timestamped blocks when a run is made.",
    ],
  },
];

const remigrationResearch: ResearchEntry[] = [
  {
    timestamp: "No run yet",
    title: "Research not started",
    items: [
      "No research run has been collected for remigration yet. The research layer stays here. Findings will be added as timestamped blocks when a run is made.",
    ],
  },
];

const moneyResearch: ResearchEntry[] = [
  {
    timestamp: "4 December 2026",
    title: "One-time run: punishments that already exist",
    items: [
      "Misuse of public money is already a crime. The open question is the suitable punishment, and whether it is used.",
      "United States: embezzlement of public funds (18 U.S.C. § 641) carries up to 10 years when the amount is over $1,000. Bribery of a public official carries up to 15 years. Extortion under the Hobbs Act carries up to 20 years.",
      "Spain: malversación (embezzlement of public property) is 2 to 6 years plus disqualification from office. Aggravated cases (serious harm, or over €50,000) are 4 to 8 years, with longer disqualification.",
      "United Kingdom: fraud against the government under the Fraud Act 2006 carries up to 10 years. Canada: fraud on the government (Criminal Code s. 121) carries up to 5 years. Germany: subsidy fraud (§ 264) carries up to 5 years.",
      "The pattern is the same. Prison, a fine, and removal from office. The suitable punishment is not a new invention. It is using the one that already exists, and applying it to the people who spend taxpayer money on those who never paid in.",
    ],
  },
];

const violenceResearch: ResearchEntry[] = [
  {
    timestamp: "4 December 2026",
    title: "One-time run: have judges been punished for releasing repeat offenders?",
    items: [
      "No established practice in the Western world jails a judge for releasing a repeat offender who then kills or rapes. Judicial immunity is the rule. Discipline, censure, and removal exist, and are rarely used for a release decision.",
      "The United States has a live proposal, not a law. The Judicial Accountability for Irresponsible Leniency Act (JAIL Act, 2026) would strip immunity so victims can sue a judge who released a violent repeat offender who then committed another violent crime.",
      "A public proposal called 'three strikes for judges' would escalate from discipline to prosecution after repeated releases that lead to serious harm. It is not law anywhere.",
      "The cases that fuel the question are public. Releases of people with dozens of prior arrests, followed by a killing. The judge is not charged. The offender is.",
      "The gap is the point. The offender is punished. The person who put them back on the street is not. That is the conversation this card starts.",
    ],
  },
];

const autonomousResearch: ResearchEntry[] = [
  {
    timestamp: "6 December 2026",
    title: "Europe — tracked brands",
    items: [
      "No European motorhome brand has announced a fully autonomous motorhome or a date for one.",
      "Driver assistance arrives through the chassis, not through the body builder. Hymer offers Mercedes Sprinter light and radar systems: lane keeping, distance, crosswind. Renault Master, used by Ahorn Camp and produced at Erwin Hymer, carries ADAS as standard.",
      "Erwin Hymer Group and Ahorn Camp signed a five-year production agreement in March 2025. Vehicles are built at the San Casciano plant on the new Renault Master. Safety is framed as ADAS and an intelligent braking system, not as autonomy.",
      "The tracked groups — Erwin Hymer, Trigano, Knaus Tabbert, Rapido, Pilote, Swift — have no public partnership with an autonomous-driving company and no announced date.",
    ],
  },
  {
    timestamp: "6 December 2026",
    title: "United States",
    items: [
      "No dedicated motorhome autonomy programme from Thor, Forest River or Winnebago in the current public record. Placeholder until the next regional run.",
    ],
  },
  {
    timestamp: "6 December 2026",
    title: "Asia",
    items: [
      "No dedicated motorhome autonomy programme from Chinese homologated brands in the current public record. Placeholder until the next regional run.",
    ],
  },
  {
    timestamp: "6 December 2026",
    title: "Rest of the world",
    items: [
      "No dedicated motorhome autonomy programme in the current public record. Placeholder until the next regional run.",
    ],
  },
];

export function ResearchModal({
  open,
  onClose,
  topic,
}: {
  open: boolean;
  onClose: () => void;
  topic: "visa" | "citizenship" | "housing" | "deportation" | "remigration" | "money" | "violence" | "autonomous";
}) {
  if (!open) return null;

  const data =
    topic === "visa"
      ? workVisaResearch
      : topic === "citizenship"
      ? citizenshipResearch
      : topic === "housing"
      ? housingResearch
      : topic === "deportation"
      ? deportationResearch
      : topic === "remigration"
      ? remigrationResearch
      : topic === "money"
      ? moneyResearch
      : topic === "violence"
      ? violenceResearch
      : topic === "autonomous"
      ? autonomousResearch
      : [];

  const heading =
    topic === "visa"
      ? "World-class work visa"
      : topic === "citizenship"
      ? "Second-class citizenship"
      : topic === "housing"
      ? "Housing cost comparison"
      : topic === "deportation"
      ? "Deportation"
      : topic === "remigration"
      ? "Remigration"
      : topic === "money"
      ? "Money"
      : topic === "autonomous"
      ? "Autonomous driving"
      : "Violence";

  const oneTime = topic === "money" || topic === "violence";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-card border border-border bg-bg p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.16em] text-accent uppercase">
              {oneTime ? "One-time research" : "Ongoing research"}
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-fg">
              {heading}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {oneTime
                ? "A single run by Grokbot. Noted and initiated."
                : "Collected by Grokbot. Each block is one research run."}
            </p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 text-sm text-muted hover:text-fg"
          >
            Close
          </button>
        </div>

        <div className="mt-6 space-y-8">
          {data.map((entry) => (
            <article key={entry.timestamp} className="border-t border-border pt-5">
              <p className="text-xs font-medium tracking-wider text-muted uppercase">
                {entry.timestamp}
              </p>
              {entry.title ? (
                <h3 className="mt-1 font-display text-lg font-medium text-fg">
                  {entry.title}
                </h3>
              ) : null}
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-fg">
                {entry.items.map((item, i) => (
                  <li key={i} className="pl-3 border-l border-border">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-muted">
          {oneTime
            ? "One run. The conversation starts here."
            : "Future runs will append new timestamped blocks. This is a first draft of the research layer."}
        </p>
      </div>
    </div>
  );
}