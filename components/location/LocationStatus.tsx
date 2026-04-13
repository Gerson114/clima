"use client";

import { useGeolocation } from "@/hooks/useGeolocation";
import { MapPin, RefreshCw, Navigation } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface LocationStatusProps {
  cityName?: string;
}

export default function LocationStatus({ cityName }: LocationStatusProps) {
  const { coords, error, loading, started, getLocation } = useGeolocation();
  const router = useRouter();

  useEffect(() => {
    if (coords) {
      router.push(`/?lat=${coords.latitude}&lon=${coords.longitude}`);
    }
  }, [coords, router]);

  if (!started) {
    return (
      <button 
        onClick={getLocation}
        className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold transition-all duration-300 shadow-lg shadow-blue-500/20 active:scale-95"
      >
        <MapPin size={20} />
        <span>Ver clima da minha região</span>
      </button>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 text-white">
        <RefreshCw size={20} className="animate-spin text-blue-400" />
        <span className="font-medium">Buscando...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col gap-2">
        <div className="text-white/40 text-xs italic bg-white/5 p-3 rounded-xl border border-white/10 max-w-[250px]">
          Não foi possível obter sua localização. Usando localização padrão.
        </div>
        <button 
          onClick={getLocation}
          className="text-blue-400 text-xs font-bold flex items-center gap-1 hover:underline ml-1"
        >
          <Navigation size={12} />
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-white flex gap-6 shadow-xl">
      <div className="flex flex-col">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-1">Status</span>
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-bold capitalize">{cityName || 'Conectado'}</span>
        </div>
      </div>
      <div className="flex gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 block mb-1">Lat</span>
          <span className="font-mono text-sm">{coords?.latitude.toFixed(2)}°</span>
        </div>
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 block mb-1">Lon</span>
          <span className="font-mono text-sm">{coords?.longitude.toFixed(2)}°</span>
        </div>
      </div>
    </div>
  );
}
