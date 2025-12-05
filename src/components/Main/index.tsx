import React, { useState, useRef } from 'react';
import { Combobox, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react'
import Message from "src/ui/Components/Message";
import ForecastTable from './ForecastTable';
import type { City } from './types';
import styled from 'styled-components';
import './main.css';

const SearchInputContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 2rem auto 0.5rem auto;
`;

const MainContainer = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  min-height: calc(100vh - 4.5rem);
`;


const Label = styled.label`
    margin-right: 1rem;
    font-size: 1.2rem;
    color: var(--primary-text-color);
`;

const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search'

const MessageComponent = styled(Message) <{ $error?: boolean }>`
  padding: 0 1rem;
  font-size: 0.95rem;
  color: ${props => (props.$error ? 'var(--error-text-color)' : 'var(--primary-text-color)')};
`;

const MessageBar = styled.div`
  width: min(920px, 95%);
  min-height: 1.8rem; /* reserve space so table won't jump */
  height: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0.5rem auto;
  transition: color 120ms ease, opacity 120ms ease;
  color: var(--primary-text-color);
`;

const Main = () => {
    const [cities, setCities] = useState<City[]>([]);
    const [selectedCity, setSelectedCity] = useState<City | null>({
        id: 0,
        name: '',
        latitude: 0,
        longitude: 0,
        timezone: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [inputValue, setInputValue] = useState('');

    const timeoutIdRef = useRef<NodeJS.Timeout | null>(null);
    const requestIdRef = useRef(0);

    const onChangeCity = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLoading(true);
        const city = e.target.value;
        if (!city) {
            setSelectedCity(null);
            setCities([]);
            setInputValue('');
            setLoading(false);
            return;
        }

        setInputValue(city);
        if (timeoutIdRef.current) {
            clearTimeout(timeoutIdRef.current);
        }

        timeoutIdRef.current = setTimeout(async () => {
            const token = ++requestIdRef.current;
            try {
                const response = await fetch(`${GEOCODE_URL}?name=${city}`)
                const data = await response.json();
                setLoading(false);
                if (token !== requestIdRef.current) return;
                if (data?.results) {
                    setCities(data.results);
                } else {
                    setCities([]);
                    setSelectedCity(null);
                }
            } catch (err) {
                setError(`Failed to fetch cities.Please try again.Errror: ${(err as Error).message} `);
                setLoading(false);
            }
        }, 500);
    }

    const handleSearchSelect = (selected: City | null) => {
        if (!selected) return;

        const city = cities.find(c => c.id === selected.id);
        if (city) {
            setSelectedCity(city);
        }
    }

    return (
        <MainContainer>
            <SearchInputContainer>
                <Label htmlFor='city-input'>City</Label>
                <Combobox value={selectedCity} onChange={handleSearchSelect}>
                    <ComboboxInput
                        id='city-input'
                        aria-label="city list"
                        displayValue={(city: City) => city?.name}
                        onChange={onChangeCity}
                        className="combobox-input"
                        placeholder="search..."
                    />
                    {cities.length > 0 && (
                        <ComboboxOptions anchor="bottom" className="combobox-options" portal={false}>
                            {cities.map((city) => (
                                <ComboboxOption key={city.id} value={city} className="combobox-option">
                                    {city.name} ({city.timezone})
                                </ComboboxOption>
                            ))}
                        </ComboboxOptions>)}
                </Combobox>
            </SearchInputContainer>

            <MessageBar aria-live="polite" role="status">
                {error ? (
                    <MessageComponent $error>{error}</MessageComponent>
                ) : loading ? (
                    <MessageComponent>Loading...</MessageComponent>
                ) : (!loading && inputValue && cities.length === 0) ? (
                    <MessageComponent $error>No city found</MessageComponent>
                ) : (
                    /* empty placeholder keeps the reserved space */
                    <MessageComponent aria-hidden />
                )}
            </MessageBar>

            {selectedCity && <ForecastTable selectedCity={selectedCity} />}
        </MainContainer >
    );
}

export default Main;
