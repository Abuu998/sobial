import { describe, it, expect } from 'vitest'
import { screen, render } from '@testing-library/react'
import Footer from '../Footer'

describe('<Footer />', () => {
  it('should render app name correctly', () => {
    render(<Footer />)

    expect(screen.getByText(/Sobial/i)).toBeInTheDocument()
  })
})
