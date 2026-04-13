"use client";

import { useEffect } from "react";
import { useWeather } from "@/context/WeatherContext";

interface WeatherUpdaterProps {
  condition: string;
  isNight: boolean;
}

export default function WeatherUpdater({ condition, isNight }: WeatherUpdaterProps) {
  const { setWeather } = useWeather();

  useEffect(() => {
    setWeather({ condition, isNight });
  }, [condition, isNight, setWeather]);

  return null; // Este componente não renderiza nada, apenas sincroniza o estado
}
