import { render, waitFor } from '@testing-library/react';
import ForecastTable from '../ForecastTable';
import type { City } from '../types';

describe('ForecastTable', () => {
    const selectedCity: City = {
        id: 1,
        name: 'Test City',
        latitude: 12.34,
        longitude: 56.78,
        timezone: 'UTC'
    };

    let mockFetch: jest.MockedFunction<typeof fetch>;

    beforeEach(() => {
        // mock fetch to return a minimal valid forecast payload
        mockFetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                daily_units: {
                    time: 'iso8601',
                    temperature_2m_min: '°C',
                    temperature_2m_max: '°C',
                    precipitation_sum: 'mm'
                },
                daily: {
                    time: ['2025-11-30', '2025-12-01'],
                    temperature_2m_min: [1, 2],
                    temperature_2m_max: [5, 6],
                    precipitation_sum: [0.0, 0.2]
                }
            })
        }) as unknown as jest.MockedFunction<typeof fetch>;
        global.fetch = mockFetch;
    });

    afterEach(() => {
        mockFetch.mockRestore?.();
        jest.resetAllMocks();
    });

    it('fetches forecast for provided city and renders table', async () => {
        const { getByText, queryByText, getByRole, getAllByRole } = render(
            <ForecastTable selectedCity={selectedCity} />
        );

        // initial loading indicator
        expect(getByText(/Loading forecast.../i)).toBeInTheDocument();

        await waitFor(() => {
            // loading should disappear after fetch completes
            expect(queryByText(/Loading forecast.../i)).not.toBeInTheDocument();
        });

        // fetch should be called with lat/lon
        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining(`latitude=${selectedCity.latitude}`)
        );
        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining(`longitude=${selectedCity.longitude}`)
        );

        // a table should be rendered and contain rows (header + data rows)
        const table = getByRole('table');
        expect(table).toBeInTheDocument();

        const rows = getAllByRole('row');
        expect(rows.length).toBeGreaterThan(1);
    });
});