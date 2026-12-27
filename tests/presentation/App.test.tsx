import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '@/App'
import '@/presentation/i18n/config'

describe('App routing', () => {
  beforeEach(() => window.history.pushState({}, '', '/'))

  it('shows the home create form with no party param', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: /create/i })).toBeInTheDocument()
  })
})
