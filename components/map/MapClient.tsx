"use client";

import dynamic from "next/dynamic";

const DynamicWeatherMap = dynamic(() => import("./WeatherMap"), { 
  ssr: false,
  loading: () => <div className="h-[600px] w-full bg-white/5 animate-pulse rounded-[32px] flex items-center justify-center text-white/20">Carregando Mapa...</div>
});

interface MapClientProps {
    lat: number;
    lon: number;
}

export default function MapClient({ lat, lon }: MapClientProps) {
    return <DynamicWeatherMap lat={lat} lon={lon} />;
}
