import filter from '../src/filter.js'
import { jest } from '@jest/globals'

describe('filter', () => {
  describe('IB: returns elements for which predicate is truthy', () => {
    it('filters objects by property', () => {
      const users = [
        { user: 'barney', active: true },
        { user: 'fred', active: false }
      ]
      expect(filter(users, ({ active }) => active)).toEqual([users[0]])
    })

    it('filters numbers', () => {
      expect(filter([1, 2, 3, 4], (n) => n % 2 === 0)).toEqual([2, 4])
    })

    it('keeps the original order', () => {
      expect(filter([3, 1, 2], () => true)).toEqual([3, 1, 2])
    })

    it('all elements match', () => {
      expect(filter([1, 2, 3], () => true)).toEqual([1, 2, 3])
    })

    it('only the last element matches', () => {
      expect(filter([1, 2, 3], (n) => n > 2)).toEqual([3])
    })

    it('only truthy predicate results count', () => {
      expect(filter([0, 1, '', 2, null, 'a'], Boolean)).toEqual([1, 2, 'a'])
      expect(filter([1, 2, 3], (n) => (n === 2 ? 'yes' : 0))).toEqual([2])
    })

    it('returns matched objects by reference', () => {
      const obj = { a: 1 }
      expect(filter([obj], () => true)[0]).toBe(obj)
    })
  })

  describe('predicate invocation', () => {
    it('is invoked with (value, index, array)', () => {
      const arr = ['a', 'b']
      const predicate = jest.fn(() => true)
      filter(arr, predicate)
      expect(predicate).toHaveBeenNthCalledWith(1, 'a', 0, arr)
      expect(predicate).toHaveBeenNthCalledWith(2, 'b', 1, arr)
    })

    it('is invoked once per element', () => {
      const predicate = jest.fn(() => false)
      filter([1, 2, 3], predicate)
      expect(predicate).toHaveBeenCalledTimes(3)
    })

    it('is not invoked for an empty array', () => {
      const predicate = jest.fn()
      filter([], predicate)
      expect(predicate).not.toHaveBeenCalled()
    })
  })

  describe('immutability', () => {
    it('does not mutate the original array', () => {
      const arr = [1, 2, 3, 4]
      filter(arr, (n) => n > 2)
      expect(arr).toEqual([1, 2, 3, 4])
    })

    it('returns a new array', () => {
      const arr = [1, 2]
      expect(filter(arr, () => true)).not.toBe(arr)
    })
  })

  describe('array-like and invalid input (actual behaviour)', () => {
    it('string is treated as an array of characters', () => {
      expect(filter('abc', (c) => c !== 'b')).toEqual(['a', 'c'])
    })

    it('predicate that is not a function throws for a non-empty array', () => {
      expect(() => filter([1, 2], null)).toThrow(TypeError)
      expect(() => filter([1, 2], 'abc')).toThrow(TypeError)
      expect(() => filter([1, 2])).toThrow(TypeError)
    })

    it('predicate that is not a function does not throw for an empty array', () => {
      expect(() => filter([], null)).not.toThrow()
    })
  })

  describe('DEFECT: no matches / empty input returns [[]] instead of []', () => {
    it('no element matches returns [[]]', () => {
      expect(filter([1, 2, 3], () => false)).toEqual([[]])
    })

    it('empty array returns [[]]', () => {
      expect(filter([], () => true)).toEqual([[]])
    })

    it('null and undefined array return [[]]', () => {
      expect(filter(null, () => true)).toEqual([[]])
      expect(filter(undefined, () => true)).toEqual([[]])
    })

    it('object or number without length returns [[]]', () => {
      expect(filter({ a: 1 }, () => true)).toEqual([[]])
      expect(filter(123, () => true)).toEqual([[]])
    })
  })
})