import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DateTimeFields } from '@/presentation/components/features/event/DateTimeFields'
import '@/presentation/i18n/config'

describe('DateTimeFields', () => {
  it('emits the start date when the date is set', async () => {
    const onChange = vi.fn()
    render(
      <DateTimeFields
        value={{ startDate: '', startTime: '', endDate: '', endTime: '' }}
        onChange={onChange}
      />,
    )
    await userEvent.type(screen.getByLabelText(/date/i), '2026-06-20')
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ startDate: '2026-06-20' }))
  })

  it('warns only while the end falls before the start', () => {
    const value = { startDate: '2026-06-20', startTime: '17:00', endDate: '', endTime: '16:00' }
    const { rerender } = render(<DateTimeFields value={value} onChange={vi.fn()} />)
    expect(screen.getByRole('alert')).toHaveTextContent(/end before it starts/i)
    rerender(<DateTimeFields value={{ ...value, endTime: '19:00' }} onChange={vi.fn()} />)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
