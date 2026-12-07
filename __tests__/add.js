import add from '../src/add.js'

describe('add', () => {
  describe('IB: adds two numbers', () => {
    it('TC 0: a = 0, b = 0 returns 0', () => {
      expect(add(0, 0)).toBe(0)
    })
    it('TC 1: a > 0, b > 0 returns a + b', () => {
      expect(add(6, 4)).toBe(10)
    })
    it('TC 2: a > 0, b = 0 returns a', () => {
      expect(add(5, 0)).toBe(5)
    })
    it('TC 3: a = 0, b > 0 returns b', () => {
      expect(add(0, 5)).toBe(5)
    })
    it('TC 4: a < 0, b < 0 returns a + b', () => {
      expect(add(-6, -4)).toBe(-10)
    })
    it('TC 5: a < 0, b > 0 returns a + b', () => {
      expect(add(-6, 4)).toBe(-2)
    })
  })

  describe('error handling (actual behaviour)', () => {
    it('TC 6: number + string does not throw, concatenates', () => {
      expect(() => add(1, '2')).not.toThrow()
      expect(add(1, '2')).toBe('12')
    })
    it('TC 7: string + number does not throw, concatenates', () => {
      expect(() => add('1', 2)).not.toThrow()
      expect(add('1', 2)).toBe('12')
    })
    it('TC 8: -MAX + -MAX does not throw, returns -Infinity', () => {
      expect(add(-Number.MAX_VALUE, -Number.MAX_VALUE)).toBe(-Infinity)
    })
    it('TC 9: MAX + MAX does not throw, returns Infinity', () => {
      expect(add(Number.MAX_VALUE, Number.MAX_VALUE)).toBe(Infinity)
    })
    it('TC 11: +Infinity + +Infinity returns Infinity', () => {
      expect(add(Infinity, Infinity)).toBe(Infinity)
    })
    it('TC 12: -Infinity + -Infinity returns -Infinity', () => {
      expect(add(-Infinity, -Infinity)).toBe(-Infinity)
    })
    it('TC 13: -Infinity + +Infinity returns NaN', () => {
      expect(add(-Infinity, Infinity)).toBeNaN()
    })
  })
})