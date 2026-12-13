import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('https://geocoding-api.open-meteo.com/v1/search', () =>
    HttpResponse.json({
      results: [
        {
          name: 'Astana',
          country: 'Kazakhstan',
          latitude: 51.1694,
          longitude: 71.4491,
        },
      ],
    }),
  ),
  http.get('https://api.open-meteo.com/v1/forecast', ({ request }) => {
    const url = new URL(request.url);
    const temperature = url.searchParams.get('temperature_unit') === 'fahrenheit' ? 68 : 20;

    return HttpResponse.json({
      current: {
        temperature_2m: temperature,
        relative_humidity_2m: 40,
        weather_code: 0,
        wind_speed_10m: 10,
      },
    });
  }),
];
