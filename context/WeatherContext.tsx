"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type WeatherCondition = "Clear" | "Rain" | "Clouds" | "Snow" | "Thunderstorm" | "Drizzle" | string;

interface WeatherState {
    condition: WeatherCondition;
    isNight: boolean;
}

interface WeatherContextType {
    weather: WeatherState;
    setWeather: (state: WeatherState) => void;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export function WeatherProvider({ children }: { children: ReactNode }) {
    const [weather, setWeather] = useState<WeatherState>({
        condition: "Clear",
        isNight: false,
    });

    return (
        <WeatherContext.Provider value={{ weather, setWeather }}>
            {children}
        </WeatherContext.Provider>
    );
}

export function useWeather() {
    const context = useContext(WeatherContext);
    if (!context) {
        throw new Error("useWeather must be used within a WeatherProvider");
    }
    return context;
}
