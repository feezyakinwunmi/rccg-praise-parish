import { services } from "../data/schedule";
import { titleCase } from "../lib/titleCase";

// =============================================================================
// TICKER
// -----------------------------------------------------------------------------
// The navy strip under the home page hero that scrolls the weekly services.
//
// Each item reads like "Sunday's Early Risers Service 7:30 am":
//   - the day gets an apostrophe-s ("Sunday's", "Tuesday's")
//   - every word of the service name starts with a capital letter
// =============================================================================

interface TickerItem {
  id: string;
  /** e.g. "Sunday's" */
  day: string;
  /** e.g. "Early Risers Service" */
  title: string;
  /** Start time. Optional, because some gatherings have no time listed yet. */
  time?: string;
}

// -----------------------------------------------------------------------------
// Items built from the order of service in app/data/schedule.ts, so a time
// changed there also changes here.
// -----------------------------------------------------------------------------
const scheduleItems: TickerItem[] = services.map((s) => ({
  id: s.id,
  day: `${s.day}’s`, // ’ is the curly apostrophe: Sunday’s
  title: titleCase(s.title),
  time: s.start,
}));

// -----------------------------------------------------------------------------
// Extra items that only appear in the ticker.
// Saturday's Faith Fit has no time yet: add `time: "7:00 am"` (for example)
// below once the parish confirms it, and it will show in yellow like the rest.
// -----------------------------------------------------------------------------
const extraItems: TickerItem[] = [
  { id: "faith-fit", day: "Saturday’s", title: "Faith Fit" },
];

const items: TickerItem[] = [...scheduleItems, ...extraItems];

/** One full pass of the ticker. Rendered twice so the loop looks seamless. */
function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-3 whitespace-nowrap px-6 text-[15px]">
          <span className="text-white/50">{item.day}</span>
          <span className="font-medium text-white">{item.title}</span>
          {item.time && <span className="tabular-nums text-sun">{item.time}</span>}
          <span aria-hidden="true" className="ml-6 h-1.5 w-1.5 rotate-45 bg-plum-soft/50" />
        </li>
      ))}
    </ul>
  );
}

export default function Ticker() {
  return (
    <section aria-label="Weekly service times" className="overflow-hidden bg-navy py-5">
      <div className="marquee flex w-max">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
