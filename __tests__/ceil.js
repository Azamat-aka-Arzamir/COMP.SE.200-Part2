import ceil from '../src/ceil.js'

describe('ceil', () => {
  describe('IB: rounds up to precision', () => {
    it('TC 1: integer a, b undefined returns a', () => {
      expect(ceil(5)).toBe(5)
      expect(ceil(-3)).toBe(-3)
    })

    it('TC 2: positive non-integer a, b undefined returns next integer up', () => {
      expect(ceil(4.006)).toBe(5)
    })

    it('TC 3: negative non-integer a, b undefined returns the greater integer', () => {
      expect(ceil(-4.5)).toBe(-4)
    })

    it('TC 4: b = 0 returns next integer up', () => {
      expect(ceil(4.2, 0)).toBe(5)
    })

    it('TC 5: b > 0 rounds up to b decimal places', () => {
      expect(ceil(6.004, 2)).toBe(6.01)
      expect(ceil(4.006, 2)).toBe(4.01)
    })

    it('TC 6: b < 0 rounds up to a multiple of 10^|b|', () => {
      expect(ceil(6040, -2)).toBe(6100)
    })
  })

  describe('edge cases', () => {
    it('TC 9: b > 15 does not truncate to 15 decimals, value is preserved', () => {
      expect(ceil(1.234, 20)).toBe(1.234)
    })

    it('TC 10: b larger than the number of digits', () => {
      expect(ceil(123.456, 10)).toBe(123.456)
      expect(ceil(123, -5)).toBe(100000)
    })
  })

  describe('error handling (actual behaviour)', () => {
    it('TC 7: a is a string does not throw, returns NaN', () => {
      expect(() => ceil('abc', 2)).not.toThrow()
      expect(ceil('abc', 2)).toBeNaN()
      expect(ceil('abc')).toBeNaN()
    })

    it('TC 8: b is a string does not throw, precision is ignored', () => {
      expect(() => ceil(4.2, 'abc')).not.toThrow()
      expect(ceil(4.2, 'abc')).toBe(5)
    })

    it('TC 11: -MAX_VALUE, -MAX_VALUE does not throw', () => {
      expect(() => ceil(-Number.MAX_VALUE, -Number.MAX_VALUE)).not.toThrow()
    })

    it('TC 12: MAX_VALUE, MAX_VALUE does not throw', () => {
      expect(() => ceil(Number.MAX_VALUE, Number.MAX_VALUE)).not.toThrow()
    })

    it('TC 13: +Infinity, +Infinity does not throw, result is not finite', () => {
      expect(() => ceil(Infinity, Infinity)).not.toThrow()
      expect(Number.isFinite(ceil(Infinity, Infinity))).toBe(false)
    })

    it('TC 14: -Infinity, -Infinity does not throw, result is not finite', () => {
      expect(() => ceil(-Infinity, -Infinity)).not.toThrow()
      expect(Number.isFinite(ceil(-Infinity, -Infinity))).toBe(false)
    })

    it('TC 15: -Infinity, +Infinity does not throw, result is not finite', () => {
      expect(() => ceil(-Infinity, Infinity)).not.toThrow()
      expect(Number.isFinite(ceil(-Infinity, Infinity))).toBe(false)
    })
  })
})