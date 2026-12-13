import { renderHook, waitFor } from '@testing-library/react';
import type { Dispatch } from 'react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it, vi } from 'vitest';
import type { SavedLocation, SavedLocationsAction } from '../types/savedLocation';
import { server } from '../test/server';
import { useSavedLocationRequests } from './useSavedLocationRequests';

const weatherEndpoint = 'https://api.open-meteo.com/v1/forecast';
const loadingLocation: SavedLocation = {
  id: 'location-1',
  name: 'Astana',
  latitude: 51.1694,
  longitude: 71.4491,
  units: 'metric',
  status: 'loading',
};

describe('useSavedLocationRequests completed requests', () => {
  it('dispatches success and failure actions for completed requests', async () => {
    const dispatch = vi.fn<Dispatch<SavedLocationsAction>>();
    const { rerender } = renderHook(
      ({ locations }) => useSavedLocationRequests(locations, dispatch),
      { initialProps: { locations: [loadingLocation] } },
    );

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(expect.objectContaining({ type: 'FETCH_SUCCESS' }));
    });

    dispatch.mockClear();
    server.use(http.get(weatherEndpoint, () => HttpResponse.json({}, { status: 500 })));
    rerender({
      locations: [{ ...loadingLocation, id: 'location-2' }],
    });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'FETCH_ERROR',
          payload: expect.objectContaining({
            error: "We couldn't load weather data (HTTP 500). Please try again.",
          }),
        }),
      );
    });
  });
});

describe('useSavedLocationRequests cancellation', () => {
  it('does not dispatch results after a location is removed', async () => {
    const requestStarted = vi.fn();
    const lateResponseReady = vi.fn();
    server.use(
      http.get(weatherEndpoint, async () => {
        requestStarted();
        await new Promise<void>((resolve) => {
          setTimeout(resolve, 500);
        });
        lateResponseReady();
        return HttpResponse.json({
          current: {
            temperature_2m: 20,
            relative_humidity_2m: 40,
            weather_code: 0,
            wind_speed_10m: 10,
          },
        });
      }),
    );
    const dispatch = vi.fn<Dispatch<SavedLocationsAction>>();
    const { rerender } = renderHook(
      ({ locations }) => useSavedLocationRequests(locations, dispatch),
      { initialProps: { locations: [loadingLocation] } },
    );

    await waitFor(() => expect(requestStarted).toHaveBeenCalled());
    rerender({ locations: [] });
    await waitFor(() => expect(lateResponseReady).toHaveBeenCalled());

    expect(dispatch).not.toHaveBeenCalled();
  });
});

describe('useSavedLocationRequests network errors', () => {
  it('dispatches friendly wording when a refresh cannot reach the service', async () => {
    server.use(http.get(weatherEndpoint, () => HttpResponse.error()));
    const dispatch = vi.fn<Dispatch<SavedLocationsAction>>();

    renderHook(() => useSavedLocationRequests([loadingLocation], dispatch));

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'FETCH_ERROR',
          payload: expect.objectContaining({
            error: 'Could not connect to the service. Check your connection and try again.',
          }),
        }),
      );
    });
  });
});
