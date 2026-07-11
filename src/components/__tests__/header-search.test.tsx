import { render, screen } from '@testing-library/react'
import { SearchArea } from '../header-search'
import userEvent from '@testing-library/user-event'

describe('<SearchArea />', () => {
  it('should render an input element', () => {
    render(<SearchArea />)

    expect(
      screen.getByPlaceholderText(/Search friend, post or video/i),
    ).toBeInTheDocument()
  })

  it('should have an empty state', () => {
    render(<SearchArea />)

    expect(
      screen.getByPlaceholderText(/Search friend, post or video/i),
    ).not.toHaveValue()
  })

  it('should update value after typing', async () => {
    const user = userEvent.setup()
    render(<SearchArea />)

    const input = screen.getByPlaceholderText(/Search friend, post or video/i)
    await user.type(input, 'something')

    expect(input).toHaveValue('something')
  })
})
