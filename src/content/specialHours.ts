/* Holiday hours and one-off closures. Dates are Atlanta dates, written YYYY-MM-DD.
   Everything here overrides the regular weekly HOURS in src/chrome.tsx, and past dates
   are ignored automatically (tidy them up whenever).

   - HOLIDAY_HOURS: a date range with different opening hours (both dates included).
     `open` / `close` are 24-hour clock hours (11 = 11 AM, 23 = 11 PM).
   - CLOSURES: single dates the venue is closed. A closure wins over holiday hours.
   - `name` / `reason` are shown to visitors; keep them short.

   These are also published to Google as "special hours" (structured data), but still set
   the same special hours in Google Business Profile — that is what Google Maps shows. */

export type HolidayHours = { from: string; to: string; open: number; close: number; name: string }
export type Closure = { date: string; reason: string }

export const HOLIDAY_HOURS: HolidayHours[] = [
  { from: '2026-12-14', to: '2027-01-04', open: 11, close: 23, name: 'Holiday hours' },
]

export const CLOSURES: Closure[] = [
  { date: '2026-12-09', reason: 'Private event' },
  { date: '2026-12-24', reason: 'Christmas Eve' },
  { date: '2026-12-25', reason: 'Christmas Day' },
]
