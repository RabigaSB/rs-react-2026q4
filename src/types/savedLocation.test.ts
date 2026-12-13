import { describe, expect, it } from 'vitest';
import { isSavedLocationArray } from './savedLocation';
import type { SavedLocation } from './savedLocation';

const validLocation: SavedLocation = {
  id: 'location-1',
  name: 'Astana',
  latitude: 51.1694,
  longitude: 71.4491,
  units: 'metric',
  status: 'idle',
};

describe('isSavedLocationArray', () => {
  it('accepts valid saved locations and rejects invalid stored shapes', () => {
    expect(isSavedLocationArray([validLocation])).toBe(true);
    expect(isSavedLocationArray(null)).toBe(false);
    expect(isSavedLocationArray([{ ...validLocation, status: 'unknown' }])).toBe(false);
    expect(
      isSavedLocationArray([
        {
          ...validLocation,
          weather: { tempC: 'warm', code: 0, fetchedAt: 1 },
        },
      ]),
    ).toBe(false);
  });
});
