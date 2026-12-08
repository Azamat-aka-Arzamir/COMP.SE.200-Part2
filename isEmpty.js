import isEmpty from '../src/isEmpty.js'

describe('isEmpty', () => {
  describe('null and undefined', () => {
    it('null is empty', () => {
      expect(isEmpty(null)).toBe(true)
    })

    it('undefined is empty', () => {
      expect(isEmpty(undefined)).toBe(true)
      expect(isEmpty()).toBe(true)
    })
  })

  describe('primitives (always empty)', () => {
    it('booleans', () => {
      expect(isEmpty(true)).toBe(true)
      expect(isEmpty(false)).toBe(true)
    })

    it('numbers', () => {
      expect(isEmpty(1)).toBe(true)
      expect(isEmpty(0)).toBe(true)
      expect(isEmpty(NaN)).toBe(true)
      expect(isEmpty(Infinity)).toBe(true)
    })

    it('symbol', () => {
      expect(isEmpty(Symbol('a'))).toBe(true)
    })
  })

  describe('arrays', () => {
    it('empty array is empty', () => {
      expect(isEmpty([])).toBe(true)
    })

    it('non-empty array is not empty', () => {
      expect(isEmpty([1, 2, 3])).toBe(false)
    })

    it('array with undefined element is not empty', () => {
      expect(isEmpty([undefined])).toBe(false)
    })

    it('array with only a custom property is empty (length is 0)', () => {
      const arr = []
      arr.a = 1
      expect(isEmpty(arr)).toBe(true)
    })
  })

  describe('strings', () => {
    it('empty string is empty', () => {
      expect(isEmpty('')).toBe(true)
    })

    it('non-empty string is not empty', () => {
      expect(isEmpty('abc')).toBe(false)
      expect(isEmpty(' ')).toBe(false)
    })
  })

  describe('arguments objects', () => {
    it('no arguments is empty', () => {
      expect(isEmpty((function () { return arguments })())).toBe(true)
    })

    it('with arguments is not empty', () => {
      expect(isEmpty((function () { return arguments })(1, 2))).toBe(false)
    })
  })

  describe('typed arrays and buffers', () => {
    it('empty typed array is empty', () => {
      expect(isEmpty(new Uint8Array(0))).toBe(true)
    })

    it('non-empty typed array is not empty', () => {
      expect(isEmpty(new Uint8Array(2))).toBe(false)
    })

    it('empty Buffer is empty', () => {
      expect(isEmpty(Buffer.alloc(0))).toBe(true)
    })

    it('non-empty Buffer is not empty', () => {
      expect(isEmpty(Buffer.from('abc'))).toBe(false)
    })
  })

  describe('maps and sets', () => {
    it('empty Map is empty', () => {
      expect(isEmpty(new Map())).toBe(true)
    })

    it('non-empty Map is not empty', () => {
      expect(isEmpty(new Map([['a', 1]]))).toBe(false)
    })

    it('empty Set is empty', () => {
      expect(isEmpty(new Set())).toBe(true)
    })

    it('non-empty Set is not empty', () => {
      expect(isEmpty(new Set([1]))).toBe(false)
    })
  })

  describe('plain objects', () => {
    it('empty object is empty', () => {
      expect(isEmpty({})).toBe(true)
    })

    it('object with own property is not empty', () => {
      expect(isEmpty({ a: 1 })).toBe(false)
    })

    it('object with undefined value is not empty', () => {
      expect(isEmpty({ a: undefined })).toBe(false)
    })

    it('object created with Object.create(null) and no keys is empty', () => {
      expect(isEmpty(Object.create(null))).toBe(true)
    })

    it('object with only inherited properties is empty', () => {
      const proto = { a: 1 }
      expect(isEmpty(Object.create(proto))).toBe(true)
    })

    it('object with only non-enumerable properties is empty', () => {
      const obj = {}
      Object.defineProperty(obj, 'a', { value: 1, enumerable: false })
      expect(isEmpty(obj)).toBe(true)
    })

    it('object with a length property of 0 is treated as array-like only if it has splice', () => {
      expect(isEmpty({ length: 0 })).toBe(false)
    })

    it('object with a splice function and length 0 is empty', () => {
      expect(isEmpty({ length: 0, splice () {} })).toBe(true)
    })

    it('object with a splice function and length > 0 is not empty', () => {
      expect(isEmpty({ length: 2, splice () {} })).toBe(false)
    })
  })

  describe('prototype objects', () => {
    it('function prototype with no own keys is empty', () => {
      function Foo () {}
      expect(isEmpty(Foo.prototype)).toBe(true)
    })

    it('prototype object with an own enumerable key is not empty', () => {
      function Foo () {}
      Foo.prototype.a = 1
      expect(isEmpty(Foo.prototype)).toBe(false)
    })
  })

  describe('other objects', () => {
    it('function is empty', () => {
      expect(isEmpty(() => {})).toBe(true)
    })

    it('Date is empty', () => {
      expect(isEmpty(new Date())).toBe(true)
    })

    it('RegExp is empty', () => {
      expect(isEmpty(/abc/)).toBe(true)
    })

    it('boxed primitives are empty', () => {
      expect(isEmpty(Object(1))).toBe(true)
    })

    it('class instance with an own property is not empty', () => {
      class Foo { constructor () { this.a = 1 } }
      expect(isEmpty(new Foo())).toBe(false)
    })
  })
})