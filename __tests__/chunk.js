import chunk from '../src/chunk.js'

describe('chunk', () => {
  describe('IB: splits array into groups of length size', () => {
    it('splits evenly', () => {
      expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']])
    })

    it('last chunk contains the remaining elements', () => {
      expect(chunk(['a', 'b', 'c', 'd'], 3)).toEqual([['a', 'b', 'c'], ['d']])
    })

    it('default size is 1', () => {
      expect(chunk(['a', 'b', 'c'])).toEqual([['a'], ['b'], ['c']])
    })

    it('size equal to array length returns one chunk', () => {
      expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]])
    })

    it('size larger than array length returns one chunk', () => {
      expect(chunk([1, 2, 3], 10)).toEqual([[1, 2, 3]])
    })

    it('does not mutate the original array', () => {
      const arr = [1, 2, 3, 4]
      chunk(arr, 2)
      expect(arr).toEqual([1, 2, 3, 4])
    })

    it('returns a new array', () => {
      const arr = [1, 2]
      expect(chunk(arr, 2)).not.toBe(arr)
    })
  })

  describe('edge cases', () => {
    it('empty array returns empty array', () => {
      expect(chunk([], 2)).toEqual([])
    })

    it('size 0 returns empty array', () => {
      expect(chunk([1, 2, 3], 0)).toEqual([])
    })

    it('negative size returns empty array', () => {
      expect(chunk([1, 2, 3], -2)).toEqual([])
    })

    it('decimal size is truncated to an integer', () => {
      expect(chunk([1, 2, 3, 4], 2.7)).toEqual([[1, 2], [3, 4]])
    })

    it('size below 1 after truncation returns empty array', () => {
      expect(chunk([1, 2, 3], 0.5)).toEqual([])
    })

    it('numeric string size is converted to a number', () => {
      expect(chunk([1, 2, 3, 4], '2')).toEqual([[1, 2], [3, 4]])
    })

    it('array-like object (string) is split into characters', () => {
      expect(chunk('abcd', 2)).toEqual([['a', 'b'], ['c', 'd']])
    })

    it('array with undefined and null elements keeps them', () => {
      expect(chunk([undefined, null, 0], 2)).toEqual([[undefined, null], [0]])
    })

    it('nested arrays are kept as elements', () => {
      expect(chunk([[1], [2], [3]], 2)).toEqual([[[1], [2]], [[3]]])
    })
  })

  describe('invalid input (actual behaviour, does not throw)', () => {
    it('null and undefined array return empty array', () => {
      expect(chunk(null, 2)).toEqual([])
      expect(chunk(undefined, 2)).toEqual([])
    })

    it('non-numeric size is converted to 0 and returns empty array', () => {
      expect(chunk([1, 2, 3], 'abc')).toEqual([])
      expect(chunk([1, 2, 3], NaN)).toEqual([])
    })

    it('Infinity size returns one chunk', () => {
      expect(chunk([1, 2, 3], Infinity)).toEqual([[1, 2, 3]])
    })

    it('number as array returns empty array (no length property)', () => {
      expect(chunk(123, 2)).toEqual([])
    })

    it('plain object without length returns empty array', () => {
      expect(chunk({ a: 1 }, 2)).toEqual([])
    })
  })
})