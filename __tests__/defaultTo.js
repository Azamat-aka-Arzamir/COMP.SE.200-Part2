import defaultTo from '../src/defaultTo.js'

describe('defaultTo', () => {
  describe('IB: returns value, or defaultValue for null/undefined', () => {
    it('returns value when it is defined', () => {
      expect(defaultTo(1, 10)).toBe(1)
    })

    it('returns defaultValue when value is undefined', () => {
      expect(defaultTo(undefined, 10)).toBe(10)
    })

    it('returns defaultValue when value is null', () => {
      expect(defaultTo(null, 10)).toBe(10)
    })

    it('returns defaultValue when value is omitted', () => {
      expect(defaultTo(undefined, 'x')).toBe('x')
    })
  })

  describe('falsy values are kept (only null/undefined are replaced)', () => {
    it('0', () => {
      expect(defaultTo(0, 10)).toBe(0)
    })

    it('empty string', () => {
      expect(defaultTo('', 10)).toBe('')
    })

    it('false', () => {
      expect(defaultTo(false, 10)).toBe(false)
    })

    it('-0 keeps its sign', () => {
      expect(Object.is(defaultTo(-0, 10), -0)).toBe(true)
    })
  })

  describe('value types', () => {
    it('returns objects and arrays by reference', () => {
      const obj = { a: 1 }
      const arr = [1, 2]
      expect(defaultTo(obj, {})).toBe(obj)
      expect(defaultTo(arr, [])).toBe(arr)
    })

    it('returns a function value unchanged', () => {
      const fn = () => {}
      expect(defaultTo(fn, 10)).toBe(fn)
    })

    it('returns Infinity unchanged', () => {
      expect(defaultTo(Infinity, 10)).toBe(Infinity)
    })
  })

  describe('defaultValue', () => {
    it('can be any type', () => {
      expect(defaultTo(null, 'text')).toBe('text')
      expect(defaultTo(null, [1])).toEqual([1])
      expect(defaultTo(null, { a: 1 })).toEqual({ a: 1 })
    })

    it('can itself be null or undefined', () => {
      expect(defaultTo(null, undefined)).toBeUndefined()
      expect(defaultTo(undefined, null)).toBeNull()
    })

    it('is not used when value is defined', () => {
      expect(defaultTo(5)).toBe(5)
    })

    it('returns undefined when value is null and defaultValue is omitted', () => {
      expect(defaultTo(null)).toBeUndefined()
    })
  })

  describe('NaN (actual behaviour)', () => {
    it('NaN is returned as is, the default is NOT applied', () => {
      expect(defaultTo(NaN, 10)).toBeNaN()
    })
  })
})