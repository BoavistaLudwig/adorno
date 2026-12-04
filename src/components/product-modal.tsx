type Product = {
  title: string;
  tease: string;
  body: string[];
};

export const products: Record<"deportation" | "remigration" | "visa" | "isa", Product> = {
  deportation: {
    title: "Deportation insurance",
    tease: "An insurance fee on entry that covers removal.",
    body: [
      "Anyone who enters pays a fee until they leave. Tourist, student, nomad, expat, or worker.",
      "If they must leave, the insurance covers the exit and the process in between.",
      "The insurer earns on the pool of people who never claim. The taxpayer does not pay the plane or the process.",
    ],
  },
  remigration: {
    title: "Remigration as Deportation Plus",
    tease: "An industry for those who did not make it.",
    body: [
      "For those who arrived under an open-border offer, received housing and support, and did not become self-sustaining.",
      "Support ends. They get structured options: return home with a flight and a small start budget, or skill toward work in a third country.",
      "Staff, managers, contracts, and measured outcomes. More expensive than pure deportation because it is a service, not just a flight.",
    ],
  },
  visa: {
    title: "Work visa as the flipped Golden Visa",
    tease: "An employer buys the visa. No welfare, no vote, no automatic naturalization.",
    body: [
      "An employer buys a work visa for a specific talent, the way a rich applicant buys a Golden Visa (Portugal’s main route is still €500,000 into a qualifying fund).",
      "It requires the deportation insurance. If the job fails, the remigration industry handles the exit.",
      "No welfare, no vote, no automatic naturalization. Written so no later government can mass-naturalize the cohort to change the electorate.",
    ],
  },
  isa: {
    title: "Work visa as an income share",
    tease: "No upfront fee. The worker pays a share of income.",
    body: [
      "The employer does not buy the visa. The worker takes the place and pays a fixed share of earned income for a fixed term.",
      "Nothing is due until income is earned. If the job fails or income falls below a floor, the share stops. A cap ends the obligation.",
      "Same rules as the bought visa: no welfare, no vote, no automatic naturalization. Deportation insurance still required. Remigration if it fails.",
    ],
  },
};

export function ProductModal({
  open,
  onClose,
  topic,
}: {
  open: boolean;
  onClose: () => void;
  topic: "deportation" | "remigration" | "visa" | "isa" | null;
}) {
  if (!open || !topic) return null;
  const product = products[topic];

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
            <p className="text-xs tracking-[0.16em] text-accent uppercase">Final product</p>
            <h2 className="mt-1 font-display text-2xl font-medium text-fg">{product.title}</h2>
          </div>
          <button onClick={onClose} className="shrink-0 text-sm text-muted hover:text-fg">
            Close
          </button>
        </div>
        <ul className="mt-6 space-y-3 text-sm leading-relaxed text-fg">
          {product.body.map((line, i) => (
            <li key={i} className="border-l border-border pl-3">
              {line}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
