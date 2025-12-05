import { useState, useEffect } from 'react';
import { WiRain, WiThermometer, WiThermometerExterior } from 'react-icons/wi';
import SortIconButton from './SortIconButton';
import type { WeatherForecast, SortDirection, City } from './types';
import Message from "src/ui/Components/Message";
import formatDate from 'src/helpers/formatDate';
import styled from 'styled-components';

const TableWrapper = styled.div`
  width: min(980px, 95%);
  margin: 0.5rem auto 2rem;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 12px 40px var(--box-shadow-color);
  border: 1px solid var(--input-border-color);
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
  color: var(--primary-text-color);
  table-layout: fixed;
`;

const THead = styled.thead`
  background: rgb(199 198 198 / 60%);
  position: sticky;
  top: 0;
  z-index: 2;
  border-bottom: 1px solid var(--header-border-color, rgba(0,0,0,0.06));
  color: var(--primary-text-color);
  backdrop-filter: blur(6px);
`;

const Th = styled.th`
  text-align: left;
  padding: 0.9rem 1rem;
  font-weight: 600;
  color: var(--primary-text-color);
  user-select: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;


const IconValue = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem; /* space between icon and value */
  font-size: 0.95rem;
`;


const SortHeadOption = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0;
  cursor: pointer;
  color: var(--primary-text-color);
  opacity: 0.95;
`;

const TBody = styled.tbody`
  tr {
    transition: background 160ms ease, transform 120ms ease;
  }

  /* remove zebra fill; keep rows visually separated only on hover */
  tr:nth-child(even) {
    background: transparent;
  }

  tr:hover {
    background: var(--hover-bg-color);
    transform: translateY(-2px);
  }
`;

const Td = styled.td`
  padding: 0.85rem 1rem;
  vertical-align: middle;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const DateCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.18rem;
  align-items: flex-start;
`;

const DatePrimary = styled.span`
  font-weight: 700;
  font-size: 0.98rem;
  color: var(--primary-text-color);
  line-height: 1;
`;

const DateSecondary = styled.span`
  font-size: 0.78rem;
  color: var(--secondary-text-color);
  opacity: 0.9;
`;

type ForecastTableProps = {
    selectedCity: City;
}

const WEATHER_FORECAST_URL = "https://api.open-meteo.com/v1/forecast?daily=temperature_2m_min,temperature_2m_max,precipitation_sum";

const ForecastTable = ({ selectedCity }: ForecastTableProps) => {
    const [cityForecast, setCityForecast] = useState<{
        dailyUnits: Record<keyof WeatherForecast, string | number>;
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
                    ? (a[key]) - (b[key])
                    : (b[key]) - (a[key]);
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

    if (error) return <Message $error aria-live="polite">{error}</Message>;


    return (
        <>
            {cityForecast && (
                <TableWrapper>
                    <Table>
                        <THead>
                            <tr>
                                <Th>
                                    <SortHeadOption>
                                        Date
                                        <SortIconButton direction={sortConfig['time']} onClick={() => handleSort('time')} />
                                    </SortHeadOption>
                                </Th>
                                <Th>
                                    <SortHeadOption>
                                        Max Temperature
                                        <SortIconButton direction={sortConfig['temperature_2m_max']} onClick={() => handleSort('temperature_2m_max')} />
                                    </SortHeadOption>
                                </Th>
                                <Th>
                                    <SortHeadOption>
                                        Min Temperature
                                        <SortIconButton direction={sortConfig['temperature_2m_min']} onClick={() => handleSort('temperature_2m_min')} />
                                    </SortHeadOption>

                                </Th>
                                <Th>
                                    <SortHeadOption>
                                        Precipitation({cityForecast.dailyUnits.precipitation_sum ?? "mm"})
                                        <SortIconButton direction={sortConfig['precipitation_sum']} onClick={() => handleSort('precipitation_sum')} />
                                    </SortHeadOption>
                                </Th>
                            </tr>
                        </THead>
                        <TBody>
                            {cityForecast.daily.map((day, index) => (
                                <tr key={index}>
                                    <Td>
                                        <DateCell>
                                            <DatePrimary>{formatDate(day.time)}</DatePrimary>
                                            <DateSecondary>{day.time}</DateSecondary>
                                        </DateCell>
                                    </Td>
                                    <Td>
                                        <IconValue>
                                            <WiThermometer /> {day.temperature_2m_max} {cityForecast.dailyUnits.temperature_2m_max ?? "°C"}
                                        </IconValue>
                                    </Td>
                                    <Td>
                                        <IconValue>
                                            <WiThermometerExterior /> {day.temperature_2m_min} {cityForecast.dailyUnits.temperature_2m_min ?? "°C"}
                                        </IconValue>
                                    </Td>
                                    <Td>
                                        <IconValue>
                                            <WiRain /> {day.precipitation_sum} {cityForecast.dailyUnits.precipitation_sum ?? "mm"}
                                        </IconValue>
                                    </Td>
                                </tr>
                            ))}
                        </TBody>
                    </Table>
                </TableWrapper>)
            }
        </>
    );
}

export default ForecastTable;
