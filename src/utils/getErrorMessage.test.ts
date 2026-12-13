import { describe, expect, it } from 'vitest';
import { getErrorMessage } from './getErrorMessage';

describe('getErrorMessage', () => {
  it('replaces browser fetch errors with shared, actionable wording', () => {
    expect(getErrorMessage(new TypeError('Failed to fetch'))).toBe(
      'Could not connect to the service. Check your connection and try again.',
    );
  });

  it('preserves application messages such as HTTP status details', () => {
    expect(
      getErrorMessage(new Error("We couldn't load weather data (HTTP 503). Please try again.")),
    ).toBe("We couldn't load weather data (HTTP 503). Please try again.");
  });

  it('uses a friendly fallback for non-Error rejections', () => {
    expect(getErrorMessage('unexpected rejection')).toBe('Something went wrong. Please try again.');
  });
});
