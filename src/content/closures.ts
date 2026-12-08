/* One-off closures (holidays, private events). Add a line here when the venue is closed
   on a date it would normally be open. Dates are Atlanta dates, written YYYY-MM-DD.

   - `reason` is shown to visitors (keep it short: "Christmas Day", "Private event").
   - Past dates are ignored automatically, so old entries do no harm; tidy them up whenever.
   - Each date is also published to Google as "special hours" (structured data), but still
     set the same special hours in Google Business Profile — that is what Google Maps shows. */

export type Closure = { date: string; reason: string }

export const CLOSURES: Closure[] = [
  { date: '2026-12-09', reason: 'Private event' },
  { date: '2026-12-24', reason: 'Christmas Eve' },
  { date: '2026-12-25', reason: 'Christmas Day' },
]
