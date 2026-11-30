import { describe, it, expect } from 'vitest'
import { inZone, ZONES } from '../helpers/timezone'
import { composeEventTimes, splitEventTimes } from '@/shared/utils/eventDateTime'

describe('all-day dates across timezones', () => {
  const fields = { startDate: '2026-06-20', startTime: '', endDate: '2026-06-22', endTime: '' }

  it.each(ZONES.flatMap((host) => ZONES.map((editor) => [host, editor])))(
    'a party saved in %s opens with the same days in %s',
    (host, editor) => {
      const saved = inZone(host!, () => composeEventTimes(fields))
      const legacy = inZone(host!, () => ({
        startsAt: new Date(2026, 5, 20).toISOString(),
        endsAt: new Date(2026, 5, 22).toISOString(),
        allDay: true,
      }))
      inZone(editor!, () => {
        expect(splitEventTimes(saved)).toEqual(fields)
        expect(splitEventTimes(legacy)).toEqual(fields)
      })
    },
  )
})
