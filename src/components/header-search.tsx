import { SearchIcon } from 'lucide-react'
import { InputGroup, InputGroupAddon, InputGroupInput } from './ui/input-group'

export function SearchArea() {
  return (
    <div className="sm:w-3xs md:w-lg">
      <InputGroup>
        <InputGroupInput placeholder="Search friend, post or video" />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
