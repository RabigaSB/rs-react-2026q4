import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { App } from './App';
import { server } from './test/server';
import type { Units } from './types/weather';

const weatherEndpoint = 'https://api.open-meteo.com/v1/forecast';
const geocodingEndpoint = 'https://geocoding-api.open-meteo.com/v1/search';

async function selectAstana(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByRole('textbox', { name: 'Search city' }), 'Astana');
  await user.click(await screen.findByRole('button', { name: 'Astana, Kazakhstan' }));
}

async function searchAstana(user: ReturnType<typeof userEvent.setup>, units: Units) {
  await selectAstana(user);
  if (units !== 'metric') await user.selectOptions(screen.getByRole('combobox'), units);
  await user.click(screen.getByRole('button', { name: 'Search' }));
}

function mockRefreshWeather() {
  server.use(
    http.get(weatherEndpoint, ({ request }) => {
      const url = new URL(request.url);
      const temperature = url.searchParams.get('temperature_unit') === 'fahrenheit' ? 68 : 12;

      return HttpResponse.json({
        current: {
          temperature_2m: temperature,
          relative_humidity_2m: 40,
          weather_code: 0,
          wind_speed_10m: 10,
        },
      });
    }),
  );
}

describe('Saved-location flow', () => {
  it('searches, saves, refreshes, and removes a location', async () => {
    const user = userEvent.setup();
    mockRefreshWeather();

    render(<App />);
    await searchAstana(user, 'imperial');

    expect(await screen.findByText('Temperature: 68°F')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Add to saved locations' }));
    const location = screen.getByRole('article');
    expect(within(location).getByText('Temperature: 68°F')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Already saved' })).toBeDisabled();

    await user.click(within(location).getByRole('button', { name: 'Refresh' }));
    expect(await within(location).findByText('Temperature: 53.6°F')).toBeInTheDocument();

    await user.click(within(location).getByRole('button', { name: 'Remove' }));
    expect(screen.getByText('No saved locations yet.')).toBeInTheDocument();
  });
});

describe('Search feedback', () => {
  it('shows a validation message when submitted without choosing a suggestion', async () => {
    const user = userEvent.setup();

    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Please select a city.');
  });

  it('shows a human-readable search error when geocoding fails', async () => {
    const user = userEvent.setup();
    server.use(
      http.get(geocodingEndpoint, () =>
        HttpResponse.json({ message: 'Unavailable' }, { status: 503 }),
      ),
    );

    render(<App />);
    await user.type(screen.getByRole('textbox', { name: 'Search city' }), 'Astana');

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not search cities');
  });
});

describe('Weather request errors', () => {
  it('shows a human-readable weather error when the forecast request fails', async () => {
    const user = userEvent.setup();
    server.use(http.get(weatherEndpoint, () => HttpResponse.json({}, { status: 503 })));

    render(<App />);
    await searchAstana(user, 'metric');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      "We couldn't load weather data (HTTP 503). Please try again.",
    );
  });
});
