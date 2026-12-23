import { Check, Minus } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

/** Everyday problems every sector shares, and what changes once they're solved. */
const BEFORE_AFTER = [
  {
    before: "Orders, bookings and stock tracked across notebooks and spreadsheets.",
    after: "One live system where every sale, booking and item updates itself.",
  },
  {
    before: "Customer messages lost between WhatsApp, calls and social DMs.",
    after: "Every enquiry captured and followed up, even after hours.",
  },
  {
    before: "Hours every week typing up reports, invoices and reminders.",
    after: "Reports, invoices and reminders that go out automatically.",
  },
  {
    before: "No clear picture of what's actually making you money.",
    after: "A real-time dashboard of sales, costs and top performers.",
  },
  {
    before: "Growing means hiring more people for the same paperwork.",
    after: "Automation that handles repeat work, so your team can focus on growth.",
  },
];

/** Kept in line with the FAQ answers in lib/company.ts. */
const PROMISES = [
  { title: "Free discovery call", text: "Talk through your idea with no cost and no commitment." },
  { title: "Fixed-scope proposal", text: "A transparent quote with no surprises later." },
  { title: "You stay in control", text: "Easy admin panels, team training and full documentation." },
  { title: "Support after launch", text: "Maintenance, upgrades and priority help as you grow." },
];

/** Industries page: the same problems, before and after a system built for you. */
export default function BeforeAfter() {
  return (
    <section className="border-t border-line bg-panel/50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          title="Less busywork. More business."
          description="Whatever your industry, the same problems hold businesses back. Here's what changes when your systems fit the way you work."
        />

        <table className="mt-14 w-full border-collapse text-left">
          <caption className="sr-only">Common problems today, and how they look with an ORELIX system</caption>
          <thead className="hidden md:table-header-group">
            <tr className="border-b border-line">
              <th scope="col" className="w-1/2 pb-4 pr-10 text-sm font-semibold text-steel">
                Today
              </th>
              <th scope="col" className="w-1/2 pb-4 text-sm font-semibold text-flare">
                With ORELIX
              </th>
            </tr>
          </thead>
          <tbody>
            {BEFORE_AFTER.map(({ before, after }) => (
              <tr key={after} className="flex flex-col gap-3 border-b border-line py-6 md:table-row md:py-0">
                <td className="block text-[15px] leading-relaxed text-steel md:table-cell md:w-1/2 md:py-7 md:pr-10 md:align-top">
                  <div className="flex gap-3.5">
                    <Minus className="mt-1 h-4 w-4 shrink-0 text-steel/60" aria-hidden="true" />
                    <span>
                      <span className="sr-only">Today: </span>
                      {before}
                    </span>
                  </div>
                </td>
                <td className="block text-[15px] leading-relaxed text-chrome md:table-cell md:w-1/2 md:py-7 md:align-top">
                  <div className="flex gap-3.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-flare" aria-hidden="true" />
                    <span>
                      <span className="sr-only">With ORELIX: </span>
                      {after}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="font-wide mt-24 text-xl font-semibold text-chrome">Every project comes with</h3>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map(({ title, text }) => (
            <li key={title} className="bg-void p-7">
              <p className="text-[15px] font-semibold text-chrome">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-steel">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
