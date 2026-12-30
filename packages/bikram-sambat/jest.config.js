// The 1920 offset change is invisible when the tests run in UTC.
process.env.TZ = 'Asia/Kathmandu';

/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { isolatedModules: true, useESM: true }],
  },
};
