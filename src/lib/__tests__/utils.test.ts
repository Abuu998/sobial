import { generateId, generateRandomColor, getNameInitials } from '../utils'

describe('generateId()', () => {
  it('should return a string', () => {
    expect(generateId()).toBeTruthy()
  })
})

describe('generateRandomColor()', () => {
  it('should return a string with length 7', () => {
    expect(generateRandomColor()).toHaveLength(7)
  })

  it('should start with a "#"', () => {
    expect(generateRandomColor().charAt(0)).toBe('#')
  })
})

describe('getNameInitials()', () => {
  it('should return a string with length 1 given only one name', () => {
    expect(getNameInitials('Aboubakar')).toHaveLength(1)
  })

  it('should return a string with length 2 given 1st and last names', () => {
    expect(getNameInitials('Nduwimana Aboubakar')).toHaveLength(2)
  })

  it('should return a string with length 3 given 1st, middle and last names', () => {
    expect(getNameInitials('Nduwimana Aboubakar Ramadhan')).toHaveLength(3)
  })

  it('should return a string with first initial for all Names', () => {
    expect(getNameInitials('Nduwimana Aboubakar Ramadhan')).toBe('NAR')
  })

  it('should return a string with two first initials given a two-name name', () => {
    expect(getNameInitials('Nduwimana Aboubakar')).toBe('NA')
  })

  it('should return a string with one and first initial giver one Name', () => {
    expect(getNameInitials('Aboubakar')).toBe('A')
  })
})
