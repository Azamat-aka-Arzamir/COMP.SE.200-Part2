import words from '../src/words.js'

describe('words', () => {
  describe('IB: splits a string into words (no pattern)', () => {
    it('example from the docs', () => {
      expect(words('fred, barney, & pebbles')).toEqual(['fred', 'barney', 'pebbles'])
    })

    it('plain ASCII words separated by spaces', () => {
      expect(words('hello world')).toEqual(['hello', 'world'])
    })

    it('single word', () => {
      expect(words('hello')).toEqual(['hello'])
    })

    it('multiple and surrounding spaces are ignored', () => {
      expect(words('  hello    world  ')).toEqual(['hello', 'world'])
    })

    it('punctuation is dropped', () => {
      expect(words('hello, world!')).toEqual(['hello', 'world'])
    })

    it('hyphens and underscores separate words', () => {
      expect(words('hello-world')).toEqual(['hello', 'world'])
      expect(words('hello_world')).toEqual(['hello', 'world'])
    })

    it('camelCase is split', () => {
      expect(words('camelCase')).toEqual(['camel', 'Case'])
    })

    it('PascalCase is split', () => {
      expect(words('PascalCaseString')).toEqual(['Pascal', 'Case', 'String'])
    })

    it('acronyms followed by a word are split', () => {
      expect(words('XMLHttpRequest')).toEqual(['XML', 'Http', 'Request'])
    })

    it('numbers and letters are split', () => {
      expect(words('12ft')).toEqual(['12', 'ft'])
    })

    it('numbers are returned as words', () => {
      expect(words('one 2 three')).toEqual(['one', '2', 'three'])
    })
  })

  describe('edge cases (no pattern)', () => {
    it('empty string returns an empty array', () => {
      expect(words('')).toEqual([])
    })

    it('whitespace-only string returns an empty array', () => {
      expect(words('   ')).toEqual([])
    })

    it('string with only symbols returns an empty array', () => {
      expect(words('!@#$%^&*()')).toEqual([])
      expect(words(', . ;')).toEqual([])
    })

    it('always returns an array', () => {
      expect(Array.isArray(words(''))).toBe(true)
      expect(Array.isArray(words('abc'))).toBe(true)
      expect(Array.isArray(words('###'))).toBe(true)
    })
  })

  describe('with a pattern', () => {
    it('example from the docs', () => {
      expect(words('fred, barney, & pebbles', /[^, ]+/g))
        .toEqual(['fred', 'barney', '&', 'pebbles'])
    })

    it('global pattern returns all matches', () => {
      expect(words('a1 b22 c333', /\d+/g)).toEqual(['1', '22', '333'])
    })

    it('pattern with no match returns an empty array', () => {
      expect(words('abc', /\d+/g)).toEqual([])
      expect(words('abc', /\d+/)).toEqual([])
    })

    it('non-global pattern returns only the first match', () => {
      expect(Array.from(words('a1 b2', /\d/))).toEqual(['1'])
    })

    it('non-global pattern with capture groups includes the groups', () => {
      expect(Array.from(words('ab', /(a)(b)/))).toEqual(['ab', 'a', 'b'])
    })

    it('string pattern is converted to a RegExp (first match only)', () => {
      expect(Array.from(words('foo foo', 'o+'))).toEqual(['oo'])
    })

    it('pattern is used even when the default word split would differ', () => {
      expect(words('camelCase', /[a-z]+/g)).toEqual(['camel', 'ase'])
    })

    it('empty string with a pattern returns an empty array', () => {
      expect(words('', /\w+/g)).toEqual([])
    })

    it('invalid string pattern throws a SyntaxError', () => {
      expect(() => words('abc', '(')).toThrow(SyntaxError)
    })
  })

  describe('DEFECT: invalid string input throws (JSDoc says default is "")', () => {
    it('undefined string throws a TypeError', () => {
      expect(() => words(undefined)).toThrow(TypeError)
      expect(() => words()).toThrow(TypeError)
    })

    it('null string throws a TypeError', () => {
      expect(() => words(null)).toThrow(TypeError)
    })

    it('number throws a TypeError', () => {
      expect(() => words(123)).toThrow(TypeError)
    })

    it('undefined string with a pattern throws a TypeError', () => {
      expect(() => words(undefined, /\w+/g)).toThrow(TypeError)
    })
  })
})