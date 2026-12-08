export default {
  coverageProvider: 'v8',
  coverageReporters: ['lcov', 'text'],
  collectCoverageFrom: [
    'src/add.js',
    'src/ceil.js',
    'src/capitalize.js',
    'src/chunk.js',
    'src/defaultTo.js',
    'src/filter.js',
    'src/isEmpty.js',
    'src/reduce.js',
    'src/toNumber.js',
    'src/words.js'
  ]
}