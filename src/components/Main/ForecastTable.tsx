import { useState, useEffect } from 'react';
import SortIconButton from './SortIconButton';
import type { WeatherForecast, SortDirection, City } from './types';
import Message from "src/ui/Components/Message";
import formatDate from 'src/helpers/formatDate';
import styled from 'styled-components';

const Table = styled.table`
    width: 80%;
    margin: 2rem auto;
`;

const SortHeadOption = styled.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    margin: 0 0.5rem;
`;

type ForecastTableProps = {
    selectedCity: City;
}

const WEATHER_FORECAST_URL = "https://api.open-meteo.com/v1/forecast?daily=temperature_2m_min,temperature_2m_max,precipitation_sum";

const ForecastTable = ({ selectedCity }: ForecastTableProps) => {
    const [cityForecast, setCityForecast] = useState<{
        dailyUnits: Record<keyof WeatherForecast, string>;
        daily: WeatherForecast[];
    } | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [sortConfig, setSortConfig] = useState<Record<keyof WeatherForecast, SortDirection>>({
        precipitation_sum: 'desc',
        temperature_2m_max: 'desc',
        temperature_2m_min: 'desc',
        time: 'desc',
    });

    useEffect(() => {
        if (selectedCity.latitude === 0 && selectedCity.longitude === 0) return;
        const fetchCityForecast = async () => {
            setLoading(true);
            try {

                const response = await fetch(`${WEATHER_FORECAST_URL}&latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}`)
                const data = await response.json();
                const rows = data?.daily?.time.map((date: string, index: number) => ({
                    time: date,
                    temperature_2m_min: data.daily.temperature_2m_min[index],
                    temperature_2m_max: data.daily.temperature_2m_max[index],
                    precipitation_sum: data.daily.precipitation_sum[index],
                }));

                setCityForecast({
                    dailyUnits: data.daily_units,
                    daily: rows
                });
                setLoading(false);
            }
            catch (err) {
                setLoading(false);
                setError(`Failed to fetch weather forecast. Please try again. Error: ${(err as Error).message}`);
            }
        }

        fetchCityForecast();
    }, [selectedCity.latitude, selectedCity.longitude]);

    const handleSort = (key: keyof WeatherForecast) => {
        if (!cityForecast) return;
        const { daily, dailyUnits } = cityForecast;
        const currentDirection = sortConfig[key];
        const nextDirection = currentDirection === 'asc' ? 'desc' : 'asc';
        const sortedRows = [...daily].sort((a, b) => {
            if (key === 'time') {
                return nextDirection === 'asc'
                    ? a.time.localeCompare(b.time)
                    : b.time.localeCompare(a.time);
            } else {
                return nextDirection === 'asc'
                    ? (a[key] as number) - (b[key] as number)
                    : (b[key] as number) - (a[key] as number);
            }
        });

        setCityForecast({
            dailyUnits,
            daily: sortedRows
        });

        setSortConfig(prev => ({
            ...prev,
            [key]: nextDirection
        }));
    };

    if (loading) return <Message>Loading forecast...</Message>;

    if (error) return <Message $error>{error}</Message>;


    return (
        <>
            {cityForecast && (
                <Table>
                    <thead>
                        <tr>
                            <th>
                                <SortHeadOption>
                                    Date
                                    <SortIconButton direction={sortConfig['time']} onClick={() => handleSort('time')} />
                                </SortHeadOption>
                            </th>
                            <th>
                                <SortHeadOption>
                                    Max Temperature ({cityForecast.dailyUnits.temperature_2m_max ?? "°C"})
                                    <SortIconButton direction={sortConfig['temperature_2m_max']} onClick={() => handleSort('temperature_2m_max')} />
                                </SortHeadOption>
                            </th>
                            <th>
                                <SortHeadOption>
                                    Min Temperature ({cityForecast.dailyUnits.temperature_2m_min ?? "°C"})
                                    <SortIconButton direction={sortConfig['temperature_2m_min']} onClick={() => handleSort('temperature_2m_min')} />
                                </SortHeadOption>

                            </th>
                            <th>
                                <SortHeadOption>
                                    Precipitation({cityForecast.dailyUnits.precipitation_sum ?? "mm"})
                                    <SortIconButton direction={sortConfig['precipitation_sum']} onClick={() => handleSort('precipitation_sum')} />
                                </SortHeadOption>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {cityForecast.daily.map((day, index) => (
                            <tr key={index}>
                                <td>{formatDate(day.time)} {day.time}</td>
                                <td>{day.temperature_2m_max}</td>
                                <td>{day.temperature_2m_min}</td>
                                <td>{day.precipitation_sum}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>)
            }
        </>
    );
}

export default ForecastTable;
