import { describe, expect, test } from '@jest/globals';
import dayjs from 'dayjs';
import { BikramSambat } from '.';

describe('fromAD input validation', () => {
  test.each(['2024-02-30', '2023-02-29', '2024-04-31', '2024-01-32'])(
    'rejects %s before it can roll into another month',
    (input) => {
      expect(() => BikramSambat.fromAD(input)).toThrow('Invalid date day');
    }
  );

  test.each([new Date(NaN), dayjs(NaN)])(
    'reports invalid date objects before formatting them (%p)',
    (input) => {
      expect(() => BikramSambat.fromAD(input)).toThrow('Invalid AD date');
    }
  );

  test('accepts a valid leap day', () => {
    expect(() => BikramSambat.fromAD('2024-02-29')).not.toThrow();
  });
});
