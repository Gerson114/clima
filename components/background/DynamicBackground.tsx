"use client";

import Image from "next/image";
import { useWeather } from "@/context/WeatherContext";
import dayImg from "@/public/beautiful-skyscape-daytime.jpg";
import nightImg from "@/public/night-sky.png";
import { useEffect, useState } from "react";

export default function DynamicBackground() {
    const { weather } = useWeather();
    const [rainDrops, setRainDrops] = useState<number[]>([]);

    const isRainy = weather.condition === "Rain" || weather.condition === "Drizzle" || weather.condition === "Thunderstorm";

    useEffect(() => {
        if (isRainy) {
            // Gerar posições aleatórias para as gotas de chuva
            setRainDrops(Array.from({ length: 50 }, () => Math.random() * 100));
        } else {
            setRainDrops([]);
        }
    }, [isRainy]);

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none transition-all duration-1000">
            {/* Background Image */}
            <Image
                src={weather.isNight ? nightImg : dayImg}
                alt="background"
                fill
                style={{
                    objectFit: "cover",
                    filter: `blur(8px) brightness(${isRainy ? 0.4 : weather.isNight ? 0.7 : 1})`,
                    transform: "scale(1.05)",
                    transition: "filter 1s ease-in-out, src 1s ease-in-out"
                }}
                priority
            />

            {/* Rain Effect */}
            {isRainy && (
                <div className="absolute inset-0 z-10 glass-rain">
                    {rainDrops.map((left, i) => (
                        <div 
                            key={i} 
                            className="rain-drop" 
                            style={{ 
                                left: `${left}%`,
                                animationDuration: `${0.5 + Math.random() * 0.5}s`,
                                animationDelay: `${Math.random() * 2}s`
                            }} 
                        />
                    ))}
                </div>
            )}

            {/* Fog/Mood Overlay for Rain */}
            {isRainy && (
                <div className="absolute inset-0 bg-blue-900/20 backdrop-blur-[2px] transition-opacity duration-1000" />
            )}
        </div>
    );
}
