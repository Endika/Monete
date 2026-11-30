import { describe, it, expect } from 'vitest'
import { formatEventDate, formatEventStart } from '@/presentation/utils/formatEventStart'
import { composeEventTimes } from '@/shared/utils/eventDateTime'
import { inZone, ZONES } from '../helpers/timezone'

const SATURDAY = /^Saturday,? 20 June 2026$/

describe('formatEventStart', () => {
  it('shows the local time of a timed event', () => {
    const startsAt = new Date(2026, 5, 20, 17, 0).toISOString()
    expect(formatEventStart({ startsAt, allDay: false }, 'en-GB')).toMatch(
      /^Saturday,? 20 June 2026 at 17:00$/,
    )
  })

  it.each(ZONES.flatMap((host) => ZONES.map((reader) => [host, reader])))(
    'shows the same day of an all-day party to a host in %s and a reader in %s',
    (host, reader) => {
      const saved = inZone(host!, () =>
        composeEventTimes({ startDate: '2026-06-20', startTime: '', endDate: '', endTime: '' }),
      )
      const legacy = inZone(host!, () => new Date(2026, 5, 20).toISOString())
      inZone(reader!, () => {
        expect(formatEventStart(saved, 'en-GB')).toMatch(SATURDAY)
        expect(formatEventStart({ startsAt: legacy, allDay: true }, 'en-GB')).toMatch(SATURDAY)
      })
    },
  )

  it('shows an older all-day party saved at midnight in Tokyo on its own day', () => {
    const legacy = { startsAt: '2026-06-19T15:00:00.000Z', allDay: true }
    expect(formatEventStart(legacy, 'en-GB')).toMatch(SATURDAY)
  })

  it('formats only the day in the style asked for', () => {
    const event = { startsAt: '2026-06-20T00:00:00.000Z', allDay: true }
    expect(formatEventDate(event, 'en-GB', { dateStyle: 'medium' })).toBe('20 Jun 2026')
  })
})
