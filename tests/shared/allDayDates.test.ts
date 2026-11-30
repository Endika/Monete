import { describe, it, expect } from 'vitest'
import { inZone, ZONES } from '../helpers/timezone'
import { allDayDate, composeEventTimes, splitEventTimes } from '@/shared/utils/eventDateTime'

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

describe('allDayDate', () => {
  it.each([
    ['UTC midnight, as saved now', '2026-06-20T00:00:00.000Z'],
    ['an older party saved at midnight in Tokyo', '2026-06-19T15:00:00.000Z'],
    ['an older party saved at midnight in Los Angeles', '2026-06-20T07:00:00.000Z'],
  ])('reads %s as its own day', (_, iso) => {
    expect(allDayDate(iso)).toBe('2026-06-20')
  })
})

describe('composeEventTimes', () => {
  it('ends a timed party on its end date at the start time when no end time is given', () => {
    const times = composeEventTimes({
      startDate: '2026-06-20',
      startTime: '17:00',
      endDate: '2026-06-22',
      endTime: '',
    })
    expect(times.endsAt).toBe(new Date('2026-06-22T17:00').toISOString())
  })
})
