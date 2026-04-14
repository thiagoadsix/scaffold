import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../../app'

describe('App Component', () => {
  it('should render the initial phrase on mount', () => {
    render(<App />)
    const heading = screen.getByText(
      'Build modern apps with Electron and React!'
    )
    expect(heading).toBeDefined()
  })

  it('should change the phrase when the button is clicked', () => {
    render(<App />)
    const button = screen.getByTestId('change-phrase')
    button.click()
    const heading = screen.getByText('Create high-quality desktop apps fast.')
    expect(heading).toBeDefined()
  })
})
