export interface DateTimeFields {
  startDate: string // YYYY-MM-DD
  startTime: string // HH:mm or ''
  endDate: string // YYYY-MM-DD or ''
  endTime: string // HH:mm or ''
}

export interface ComposedTimes {
  startsAt: string
  endsAt: string | null
  allDay: boolean
}

const HALF_DAY_MS = 12 * 60 * 60 * 1000

function toIso(date: string, time: string): string {
  return new Date(`${date}T${time}`).toISOString()
}

function utcMidnight(date: string): string {
  return `${date}T00:00:00.000Z`
}

/**
 * The day of an all-day party, the same in every timezone. It is stored at UTC midnight;
 * parties saved before that hold the host's local midnight, which is within 12 h of it.
 */
export function allDayDate(iso: string): string {
  return new Date(Date.parse(iso) + HALF_DAY_MS).toISOString().slice(0, 10)
}

export function composeEventTimes(f: DateTimeFields): ComposedTimes {
  if (!f.startTime) {
    const endsAt = f.endDate ? utcMidnight(f.endDate) : null
    return { startsAt: utcMidnight(f.startDate), endsAt, allDay: true }
  }
  let endsAt: string | null = null
  if (f.endTime) endsAt = toIso(f.endDate || f.startDate, f.endTime)
  else if (f.endDate) endsAt = toIso(f.endDate, f.startTime)
  return { startsAt: toIso(f.startDate, f.startTime), endsAt, allDay: false }
}

export function endsBeforeStart(f: DateTimeFields): boolean {
  if (!f.startDate) return false
  const { startsAt, endsAt } = composeEventTimes(f)
  return (endsAt ?? startsAt) < startsAt
}

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

function localDate(iso: string): string {
  const d = new Date(iso)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function localTime(iso: string): string {
  const d = new Date(iso)
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function splitEventTimes(c: ComposedTimes): DateTimeFields {
  const dateOf = c.allDay ? allDayDate : localDate
  const startDate = dateOf(c.startsAt)
  const startTime = c.allDay ? '' : localTime(c.startsAt)
  const endDateRaw = c.endsAt ? dateOf(c.endsAt) : ''
  const endTime = c.endsAt && !c.allDay ? localTime(c.endsAt) : ''
  return { startDate, startTime, endDate: endDateRaw === startDate ? '' : endDateRaw, endTime }
}
