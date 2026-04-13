"use client";

import { MapContainer, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import { useState, useEffect } from "react";
import { Cloud, Droplets, Wind, Thermometer } from "lucide-react";

interface WeatherMapProps {
  lat: number;
  lon: number;
}

// Componente para atualizar a visão do mapa quando as coordenadas mudam
function MapUpdater({ lat, lon }: { lat: number; lon: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lon], 7);
  }, [lat, lon, map]);
  return null;
}

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

export default function WeatherMap({ lat, lon }: WeatherMapProps) {
  const [activeLayer, setActiveLayer] = useState<string>("clouds_new");

  return (
    <section className="flex px-4 md:px-10 lg:px-[100px] mb-8 md:mb-[100px] justify-center">
      <div className="max-w-[1400px] w-full px-2 md:px-[10px]">
        <div className="bg-white/5 backdrop-blur-2xl rounded-[24px] md:rounded-[32px] p-4 md:p-8 border border-white/10 shadow-2xl relative overflow-hidden h-[500px] md:h-[600px] flex flex-col">

          <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-6 relative z-20">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400 font-bold">
                <Cloud size={24} />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">Mapa Meteorológico</h2>
                <p className="text-white/40 text-[10px] md:text-xs italic">Visualização global em tempo real</p>
              </div>
            </div>

            {/* Layer Controls - Scrollable on mobile if needed or wrapped */}
            <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-md w-full sm:w-auto overflow-x-auto no-scrollbar">
              <LayerButton
                active={activeLayer === "clouds_new"}
                onClick={() => setActiveLayer("clouds_new")}
                icon={<Cloud size={16} />}
                label="Nuvens"
              />
              <LayerButton
                active={activeLayer === "precipitation_new"}
                onClick={() => setActiveLayer("precipitation_new")}
                icon={<Droplets size={16} />}
                label="Chuva"
              />
              <LayerButton
                active={activeLayer === "wind_new"}
                onClick={() => setActiveLayer("wind_new")}
                icon={<Wind size={16} />}
                label="Vento"
              />
              <LayerButton
                active={activeLayer === "temp_new"}
                onClick={() => setActiveLayer("temp_new")}
                icon={<Thermometer size={16} />}
                label="Temp"
              />
            </div>
          </div>

          <div className="flex-1 rounded-[20px] md:rounded-[24px] overflow-hidden border border-white/10 relative z-10 shadow-inner">
            <MapContainer
              center={[lat, lon]}
              zoom={7}
              scrollWheelZoom={false}
              style={{ height: "100%", width: "100%", background: "#0f172a" }}
            >
              <MapUpdater lat={lat} lon={lon} />

              {/* Base Map Layer (Dark Theme) */}
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />

              {/* Weather Layer from OpenWeatherMap */}
              <TileLayer
                key={activeLayer}
                url={`https://tile.openweathermap.org/map/${activeLayer}/{z}/{x}/{y}.png?appid=${API_KEY}`}
                opacity={0.7}
              />
            </MapContainer>
          </div>

          <div className="mt-4 flex flex-wrap justify-end gap-4 md:gap-6 text-[8px] md:text-[10px] text-white/30 uppercase tracking-widest font-black">
            <span className="flex items-center gap-1 shrink-0"><div className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-blue-500" /> Cobertura em tempo real</span>
            <span className="flex items-center gap-1 shrink-0"><div className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-blue-500/50" /> Atualização via Satélite</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function LayerButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-xl text-[10px] md:text-xs font-bold transition-all duration-300 shrink-0 ${active ? 'bg-blue-500 text-white shadow-lg' : 'text-white/40 hover:text-white/80'
        }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
