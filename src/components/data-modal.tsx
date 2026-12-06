type ShareBar = { name: string; share: number; note: string };
type PriceBar = { name: string; low: number; high: number };
type Supplier = { name: string; role: string; note: string };

const share: ShareBar[] = [
  { name: "Erwin Hymer Group", share: 24.1, note: "Published, CYTD June 2025. Thor Industries. Camper-van leader at 25.4%." },
  { name: "Trigano", share: 22, note: "Estimate. Largest brand count in Europe. Dominant in France." },
  { name: "Knaus Tabbert", share: 9, note: "Estimate. German group: Knaus, Weinsberg, Morelo." },
  { name: "Rapido", share: 6, note: "Estimate. French group." },
  { name: "Groupe Pilote", share: 5, note: "Estimate. Strong in France; Pilote led individual registrations in 2025." },
  { name: "Swift", share: 4, note: "Estimate. UK-focused." },
  { name: "Others", share: 29.9, note: "Adria is inside Trigano. Carthago, Hobby, Eura Mobil, independents." },
];

const prices: PriceBar[] = [
  { name: "Trigano", low: 42, high: 110 },
  { name: "Erwin Hymer", low: 48, high: 200 },
  { name: "Knaus Tabbert", low: 55, high: 130 },
  { name: "Rapido", low: 60, high: 140 },
  { name: "Pilote", low: 58, high: 120 },
];

const suppliers: Supplier[] = [
  { name: "Fiat / Stellantis Ducato", role: "Base chassis", note: "The default platform. Most European motorhomes start here." },
  { name: "Mercedes Sprinter, Renault Master, Ford Transit", role: "Alternative chassis", note: "Premium and van-conversion routes. ADAS arrives through these platforms." },
  { name: "AL-KO / DexKo", role: "Chassis and suspension", note: "Kötz. Low-frame chassis, wide track. Hidden champion. Part of DexKo Global." },
  { name: "Truma", role: "Heating and hot water", note: "German. Standard equipment in most European units." },
  { name: "Dometic", role: "Appliances and climate", note: "Swedish. Fridges, toilets, air. Global." },
  { name: "Thetford, Fiamma, Eberspächer", role: "Toilets, awnings, heating", note: "Specialists. Fiamma is Italian. The others are German." },
  { name: "Goldschmitt", role: "Chassis specialist", note: "Inside Erwin Hymer Group. A way in through the group." },
];

function Bar({ value, max, color }: { value: number; max: number; color: string }) {
  return (
    <div className="h-3 w-full rounded-sm bg-bg">
      <div className={`h-3 rounded-sm ${color}`} style={{ width: `${(value / max) * 100}%` }} />
    </div>
  );
}

export function DataModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  const maxShare = Math.max(...share.map((s) => s.share));
  const maxPrice = Math.max(...prices.map((p) => p.high));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-6" onClick={onClose}>
      <div
        className="flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-border bg-bg shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
          <div>
            <p className="text-xs tracking-[0.16em] text-accent uppercase">Data</p>
            <h2 className="mt-1 font-display text-2xl font-medium text-fg">The standard motorhome</h2>
            <p className="mt-1 text-sm text-muted">European brands, prices, and the stack. Seeded 6 December 2026. Weekly updates follow.</p>
          </div>
          <button onClick={onClose} className="shrink-0 text-sm text-muted hover:text-fg">Close</button>
        </div>

        <div className="grid flex-1 gap-4 overflow-y-auto p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
          <section className="rounded-card border border-border bg-surface p-4">
            <h3 className="font-display text-lg font-medium text-fg">Who sells them</h3>
            <p className="mt-1 text-xs text-muted">Europe market share. One number is published. The rest are industry estimates, marked as such.</p>
            <ul className="mt-4 space-y-3">
              {share.map((row) => (
                <li key={row.name}>
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="text-fg">{row.name}</span>
                    <span className="font-medium text-accent">{row.share}%</span>
                  </div>
                  <div className="mt-1">
                    <Bar value={row.share} max={maxShare} color="bg-accent" />
                  </div>
                  <p className="mt-1 text-xs leading-snug text-muted">{row.note}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-card border border-border bg-surface p-4">
            <h3 className="font-display text-lg font-medium text-fg">What they cost</h3>
            <p className="mt-1 text-xs text-muted">Advertised range in thousand euro. Entry model to top of the normal range. Truck-based units above €300k excluded.</p>
            <ul className="mt-4 space-y-4">
              {prices.map((row) => (
                <li key={row.name}>
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="text-fg">{row.name}</span>
                    <span className="text-muted">{row.low}–{row.high}k</span>
                  </div>
                  <div className="relative mt-1 h-3 w-full rounded-sm bg-bg">
                    <div
                      className="absolute top-0 h-3 rounded-sm bg-accent/70"
                      style={{
                        left: `${(row.low / maxPrice) * 100}%`,
                        width: `${((row.high - row.low) / maxPrice) * 100}%`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-snug text-muted">
              Cheapest advertised European units sit near €42–48k. The same groups sell units at €110–200k. That is the range to develop.
            </p>
          </section>

          <section className="rounded-card border border-border bg-surface p-4 sm:col-span-2 lg:col-span-1">
            <h3 className="font-display text-lg font-medium text-fg">Who supplies them</h3>
            <p className="mt-1 text-xs text-muted">The stack. Places to buy into if motorhome production grows.</p>
            <ul className="mt-4 space-y-3">
              {suppliers.map((row) => (
                <li key={row.name} className="border-l border-border pl-3">
                  <p className="text-sm text-fg">{row.name}</p>
                  <p className="text-xs font-medium tracking-wider text-accent uppercase">{row.role}</p>
                  <p className="mt-0.5 text-xs leading-snug text-muted">{row.note}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
