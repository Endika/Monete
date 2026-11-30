import { allDayDate } from '@/shared/utils/eventDateTime'

interface EventStart {
  startsAt: string
  allDay?: boolean
}

/** An all-day party shows its own day wherever the reader is; a timed one, their local time. */
export function formatEventDate(
  event: EventStart,
  locale: string,
  options: Intl.DateTimeFormatOptions,
): string {
  if (!event.allDay)
    return new Intl.DateTimeFormat(locale, options).format(new Date(event.startsAt))
  const day = new Date(allDayDate(event.startsAt))
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(day)
}

export function formatEventStart(event: EventStart, locale: string): string {
  return formatEventDate(event, locale, {
    dateStyle: 'full',
    timeStyle: event.allDay ? undefined : 'short',
  })
}
