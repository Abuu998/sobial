import { render, screen } from "@testing-library/react"
import { AppAside } from "../app-aside"

describe("<AppAside />", () => {
  it("it should render correctly", () => {
    render(<AppAside>Aside</AppAside>)

    expect(screen.getByText(/aside/i)).toBeInTheDocument()
  })
})
