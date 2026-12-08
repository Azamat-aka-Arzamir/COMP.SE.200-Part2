import toNumber from '../src/toNumber.js'

describe('toNumber', () => {
  describe('numbers (returned as is)', () => {
    it('integers and decimals', () => {
      expect(toNumber(3.2)).toBe(3.2)
      expect(toNumber(5)).toBe(5)
      expect(toNumber(-7)).toBe(-7)
    })

    it('zero keeps its sign', () => {
      expect(Object.is(toNumber(0), 0)).toBe(true)
      expect(Object.is(toNumber(-0), -0)).toBe(true)
    })

    it('Number.MIN_VALUE and MAX_VALUE', () => {
      expect(toNumber(Number.MIN_VALUE)).toBe(5e-324)
      expect(toNumber(Number.MAX_VALUE)).toBe(Number.MAX_VALUE)
    })

    it('Infinity and -Infinity', () => {
      expect(toNumber(Infinity)).toBe(Infinity)
      expect(toNumber(-Infinity)).toBe(-Infinity)
    })

    it('NaN stays NaN', () => {
      expect(toNumber(NaN)).toBeNaN()
    })
  })

  describe('strings', () => {
    it('decimal strings', () => {
      expect(toNumber('3.2')).toBe(3.2)
      expect(toNumber('42')).toBe(42)
      expect(toNumber('-5')).toBe(-5)
      expect(toNumber('+5')).toBe(5)
      expect(toNumber('1e3')).toBe(1000)
      expect(toNumber('.5')).toBe(0.5)
    })

    it('empty and whitespace-only strings are 0', () => {
      expect(toNumber('')).toBe(0)
      expect(toNumber('   ')).toBe(0)
    })

    it('leading and trailing whitespace is trimmed', () => {
      expect(toNumber('  12  ')).toBe(12)
      expect(toNumber('\n\t7\n')).toBe(7)
    })

    it('Infinity strings', () => {
      expect(toNumber('Infinity')).toBe(Infinity)
      expect(toNumber('-Infinity')).toBe(-Infinity)
    })

    it('non-numeric strings are NaN', () => {
      expect(toNumber('abc')).toBeNaN()
      expect(toNumber('12abc')).toBeNaN()
      expect(toNumber('1 2')).toBeNaN()
    })

    it('hexadecimal strings without sign are converted', () => {
      expect(toNumber('0xFF')).toBe(255)
      expect(toNumber('0x1f')).toBe(31)
    })

    it('signed hexadecimal strings are NaN', () => {
      expect(toNumber('-0xFF')).toBeNaN()
      expect(toNumber('+0xFF')).toBeNaN()
    })

    it('binary strings (case-insensitive prefix)', () => {
      expect(toNumber('0b101')).toBe(5)
      expect(toNumber('0B11')).toBe(3)
    })

    it('octal strings (case-insensitive prefix)', () => {
      expect(toNumber('0o17')).toBe(15)
      expect(toNumber('0O7')).toBe(7)
    })

    it('invalid binary and octal strings are NaN', () => {
      expect(toNumber('0b102')).toBeNaN()
      expect(toNumber('0o8')).toBeNaN()
    })

    it('signed binary and octal strings are NaN', () => {
      expect(toNumber('-0b11')).toBeNaN()
      expect(toNumber('-0o7')).toBeNaN()
    })

    it('whitespace around binary and octal strings is trimmed', () => {
      expect(toNumber(' 0b11 ')).toBe(3)
      expect(toNumber(' 0o7 ')).toBe(7)
    })
  })

  describe('other primitives', () => {
    it('booleans', () => {
      expect(toNumber(true)).toBe(1)
      expect(toNumber(false)).toBe(0)
    })

    it('null is 0', () => {
      expect(toNumber(null)).toBe(0)
    })

    it('undefined is NaN', () => {
      expect(toNumber(undefined)).toBeNaN()
      expect(toNumber()).toBeNaN()
    })

    it('symbol is NaN and does not throw', () => {
      expect(() => toNumber(Symbol('a'))).not.toThrow()
      expect(toNumber(Symbol('a'))).toBeNaN()
    })

    it('BigInt throws a TypeError (not handled by the implementation)', () => {
      expect(() => toNumber(10n)).toThrow(TypeError)
    })
  })

  describe('objects', () => {
    it('boxed primitives', () => {
      expect(toNumber(Object(3))).toBe(3)
      expect(toNumber(Object('5'))).toBe(5)
      expect(toNumber(Object(true))).toBe(1)
    })

    it('Date is converted to its timestamp', () => {
      expect(toNumber(new Date(1000))).toBe(1000)
    })

    it('object with valueOf returning a number', () => {
      expect(toNumber({ valueOf: () => 7 })).toBe(7)
    })

    it('object with valueOf returning a numeric string', () => {
      expect(toNumber({ valueOf: () => '0b11' })).toBe(3)
    })

    it('object whose valueOf returns an object uses that object\'s string form', () => {
      expect(toNumber({ valueOf: () => ({ toString: () => '12' }) })).toBe(12)
      expect(toNumber({ valueOf: () => ({}), toString: () => '12' })).toBeNaN()
    })

    it('object without a valueOf function uses its string form', () => {
      const obj = Object.create(null)
      obj.valueOf = 1
      obj.toString = () => '4'
      expect(toNumber(obj)).toBe(4)
    })

    it('plain object is NaN', () => {
      expect(toNumber({})).toBeNaN()
    })

    it('arrays use their string form', () => {
      expect(toNumber([])).toBe(0)
      expect(toNumber([5])).toBe(5)
      expect(toNumber([1, 2])).toBeNaN()
    })

    it('function is NaN', () => {
      expect(toNumber(() => { })).toBeNaN()
    })

    it('object whose valueOf returns 0 keeps the zero', () => {
      expect(toNumber({ valueOf: () => 0 })).toBe(0)
    })

    it('object whose valueOf returns -0 keeps its sign', () => {
      expect(Object.is(toNumber({ valueOf: () => -0 }), -0)).toBe(true)
    })
  })
})