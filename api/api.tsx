import { WeatherResponse } from "@/type/type";

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

export async function getWeather(lat?: number, lon?: number): Promise<WeatherResponse> {
    const url = lat && lon 
        ? `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`
        : `https://api.openweathermap.org/data/2.5/forecast?q=London&appid=${API_KEY}&units=metric&lang=pt_br`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("API call failed");
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Fetch error:", error);
        return { list: [], city: {} } as any;
    }
}

export async function searchCities(query: string) {
    if (!query || query.length < 3) return [];
    
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Geocoding failed");
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Geocoding error:", error);
        return [];
    }
}