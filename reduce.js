import reduce from '../src/reduce.js'
import { jest } from '@jest/globals'

describe('reduce', () => {
  describe('arrays', () => {
    it('sums with an initial accumulator', () => {
      expect(reduce([1, 2], (sum, n) => sum + n, 0)).toBe(3)
    })

    it('uses the initial accumulator as the starting value', () => {
      expect(reduce([1, 2], (sum, n) => sum + n, 10)).toBe(13)
    })

    it('without accumulator, the first element is the initial value', () => {
      expect(reduce([1, 2, 3], (sum, n) => sum + n)).toBe(6)
    })

    it('without accumulator, the iteratee starts from the second element', () => {
      const iteratee = jest.fn((acc, n) => acc + n)
      reduce([1, 2, 3], iteratee)
      expect(iteratee).toHaveBeenCalledTimes(2)
      expect(iteratee).toHaveBeenNthCalledWith(1, 1, 2, 1, [1, 2, 3])
    })

    it('with accumulator, the iteratee is called for every element', () => {
      const iteratee = jest.fn((acc, n) => acc + n)
      reduce([1, 2, 3], iteratee, 0)
      expect(iteratee).toHaveBeenCalledTimes(3)
    })

    it('iteratee receives (accumulator, value, index, collection)', () => {
      const arr = ['a', 'b']
      const iteratee = jest.fn((acc) => acc)
      reduce(arr, iteratee, 'init')
      expect(iteratee).toHaveBeenNthCalledWith(1, 'init', 'a', 0, arr)
      expect(iteratee).toHaveBeenNthCalledWith(2, 'init', 'b', 1, arr)
    })

    it('processes elements left to right', () => {
      expect(reduce(['a', 'b', 'c'], (acc, c) => acc + c, '')).toBe('abc')
    })

    it('can build a different type than the elements', () => {
      expect(reduce([1, 2, 3], (acc, n) => ({ ...acc, [n]: n * 2 }), {}))
        .toEqual({ 1: 2, 2: 4, 3: 6 })
    })

    it('does not mutate the original array', () => {
      const arr = [1, 2, 3]
      reduce(arr, (sum, n) => sum + n, 0)
      expect(arr).toEqual([1, 2, 3])
    })

    it('an explicit undefined accumulator counts as given', () => {
      const iteratee = jest.fn((acc, n) => n)
      reduce([1, 2], iteratee, undefined)
      expect(iteratee).toHaveBeenCalledTimes(2)
      expect(iteratee).toHaveBeenNthCalledWith(1, undefined, 1, 0, [1, 2])
    })

    it('keeps falsy elements', () => {
      expect(reduce([0, null, ''], (acc, v) => acc + 1, 0)).toBe(3)
    })
  })

  describe('empty and single-element arrays', () => {
    it('empty array with accumulator returns the accumulator', () => {
      const iteratee = jest.fn()
      expect(reduce([], iteratee, 5)).toBe(5)
      expect(iteratee).not.toHaveBeenCalled()
    })

    it('empty array without accumulator returns undefined', () => {
      expect(reduce([], (a, b) => a + b)).toBeUndefined()
    })

    it('single element without accumulator returns it, iteratee not called', () => {
      const iteratee = jest.fn()
      expect(reduce([7], iteratee)).toBe(7)
      expect(iteratee).not.toHaveBeenCalled()
    })

    it('single element with accumulator calls the iteratee once', () => {
      expect(reduce([7], (acc, n) => acc + n, 1)).toBe(8)
    })
  })

  describe('objects', () => {
    it('groups keys by value', () => {
      const result = reduce({ a: 1, b: 2, c: 1 }, (acc, value, key) => {
        (acc[value] || (acc[value] = [])).push(key)
        return acc
      }, {})
      expect(result).toEqual({ 1: ['a', 'c'], 2: ['b'] })
    })

    it('iteratee receives (accumulator, value, key, collection)', () => {
      const obj = { a: 1 }
      const iteratee = jest.fn((acc) => acc)
      reduce(obj, iteratee, 0)
      expect(iteratee).toHaveBeenCalledWith(0, 1, 'a', obj)
    })

    it('without accumulator, the first value is the initial value', () => {
      expect(reduce({ a: 1, b: 2, c: 3 }, (sum, n) => sum + n)).toBe(6)
    })

    it('empty object returns the accumulator', () => {
      expect(reduce({}, (a, b) => a + b, 'x')).toBe('x')
    })

    it('empty object without accumulator returns undefined', () => {
      expect(reduce({}, (a, b) => a + b)).toBeUndefined()
    })

    it('ignores inherited properties', () => {
      const obj = Object.create({ inherited: 1 })
      obj.own = 2
      expect(reduce(obj, (sum, n) => sum + n, 0)).toBe(2)
    })

    it('array-like object is iterated by index', () => {
      expect(reduce({ 0: 'a', 1: 'b', length: 2 }, (acc, v) => acc + v, '')).toBe('ab')
    })
  })

  describe('other collections (actual behaviour)', () => {
    it('string is iterated by characters', () => {
      expect(reduce('abc', (acc, c) => acc + c.toUpperCase(), '')).toBe('ABC')
    })

    it('Map and Set are not iterated, the accumulator is returned', () => {
      expect(reduce(new Map([['a', 1]]), (sum, n) => sum + n, 0)).toBe(0)
      expect(reduce(new Set([1, 2]), (sum, n) => sum + n, 0)).toBe(0)
    })
  })

  describe('invalid input (actual behaviour)', () => {
    it('null and undefined return the accumulator', () => {
      expect(reduce(null, (a, b) => a + b, 0)).toBe(0)
      expect(reduce(undefined, (a, b) => a + b, 0)).toBe(0)
    })

    it('null and undefined without accumulator return undefined', () => {
      expect(reduce(null, (a, b) => a + b)).toBeUndefined()
    })

    it('number returns the accumulator', () => {
      expect(reduce(123, (a, b) => a + b, 0)).toBe(0)
    })

    it('iteratee that is not a function throws for a non-empty collection with accumulator', () => {
      expect(() => reduce([1, 2], null, 0)).toThrow(TypeError)
      expect(() => reduce([1, 2], 'abc', 0)).toThrow(TypeError)
      expect(() => reduce({ a: 1 }, undefined, 0)).toThrow(TypeError)
    })

    it('iteratee that is not a function does not throw when it is never called', () => {
      expect(() => reduce([], null, 0)).not.toThrow()
      expect(() => reduce([1], null)).not.toThrow()
    })

    it('errors thrown by the iteratee are propagated', () => {
      expect(() => reduce([1], () => { throw new Error('boom') }, 0)).toThrow('boom')
    })
  })
})