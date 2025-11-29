export type City = {
  id: number;
  name: string;
  timezone: string;
  latitude: number;
  longitude: number;
};

export type WeatherForecast = {
  precipitation_sum: number;
  temperature_2m_max: number;
  temperature_2m_min: number;
  time: string;
};

export type SortDirection = "asc" | "desc";
