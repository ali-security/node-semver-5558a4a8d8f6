const t = require('tap')
const constants = require('../../internal/constants')

t.match(constants, {
  SEMVER_SPEC_VERSION: String,
  MAX_LENGTH: Number,
  MAX_SAFE_INTEGER: Number,
  MAX_SAFE_COMPONENT_LENGTH: Number,
  WHITESPACE_CHARACTERS: Array,
}, 'got some numbers exported')

t.test('whitespace characters match JavaScript \\s', t => {
  const expected = []
  for (let code = 0; code <= 0xffff; code++) {
    const char = String.fromCharCode(code)
    if (/\s/.test(char)) {
      expected.push(char)
    }
  }
  t.strictSame(constants.WHITESPACE_CHARACTERS, expected)
  t.end()
})
