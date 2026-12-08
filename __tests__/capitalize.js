import capitalize from '../src/capitalize.js'

describe('capitalize', () => {
  describe('IB: first character upper case, the rest lower case', () => {
    it('lower case string', () => {
      expect(capitalize('fred')).toBe('Fred')
    })

    it('upper case string', () => {
      expect(capitalize('FRED')).toBe('Fred')
    })

    it('mixed case string', () => {
      expect(capitalize('fReD')).toBe('Fred')
    })

    it('already capitalized string', () => {
      expect(capitalize('Fred')).toBe('Fred')
    })

    it('single character', () => {
      expect(capitalize('a')).toBe('A')
      expect(capitalize('A')).toBe('A')
    })

    it('multiple words: only the first character of the string is upper case', () => {
      expect(capitalize('hello WORLD')).toBe('Hello world')
    })
  })

  describe('edge cases', () => {
    it('empty string returns empty string', () => {
      expect(capitalize('')).toBe('')
    })

    it('default value is an empty string when called without arguments', () => {
      expect(capitalize()).toBe('')
    })

    it('string starting with a space keeps the space', () => {
      expect(capitalize(' fred')).toBe(' fred')
    })

    it('string starting with a digit or symbol', () => {
      expect(capitalize('1abc')).toBe('1abc')
      expect(capitalize('!ABC')).toBe('!abc')
    })

    it('non-ASCII characters', () => {
      expect(capitalize('élan')).toBe('Élan')
      expect(capitalize('ÉLAN')).toBe('Élan')
    })
  })

  describe('non-string input (actual behaviour, does not throw)', () => {
    it('null and undefined return empty string', () => {
      expect(capitalize(null)).toBe('')
      expect(capitalize(undefined)).toBe('')
    })

    it('number is converted to string', () => {
      expect(capitalize(123)).toBe('123')
    })

    it('boolean is converted to string', () => {
      expect(capitalize(true)).toBe('True')
    })

    it('array is converted to string', () => {
      expect(capitalize(['a', 'B'])).toBe('A,b')
    })

    it('-0 keeps its sign in the string form', () => {
      expect(capitalize(-0)).toBe('-0')
    })
  })
})