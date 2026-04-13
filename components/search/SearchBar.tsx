"use client";

import { useState, useEffect, useRef } from "react";
import { Search, MapPin, X, Loader2, Globe } from "lucide-react";
import { searchCities } from "@/api/api";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length >= 3) {
        setLoading(true);
        const data = await searchCities(query);
        setResults(data);
        setSelectedIndex(data.length > 0 ? 0 : -1);
        setLoading(false);
        setIsOpen(true);
      } else {
        setResults([]);
        setIsOpen(false);
        setSelectedIndex(-1);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (city: any) => {
    router.push(`/?lat=${city.lat}&lon=${city.lon}`);
    setIsOpen(false);
    setQuery("");
    setSelectedIndex(-1);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev));
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault();
      handleSelect(results[selectedIndex]);
    } else if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div className="relative w-full max-w-md group" ref={dropdownRef}>
      <div className="relative flex items-center">
        <div className="absolute left-4 text-white/40 group-focus-within:text-blue-400 transition-colors z-20">
          {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= 3 && setIsOpen(true)}
          placeholder="Buscar cidade, estado ou país..."
          className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl py-3 pl-12 pr-10 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/15 transition-all text-sm shadow-lg"
        />
        {query && (
          <button 
            onClick={() => { setQuery(""); inputRef.current?.focus(); }}
            className="absolute right-4 text-white/30 hover:text-white transition-colors z-20"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden z-[100] shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="p-2 border-b border-white/5 bg-white/5">
             <span className="text-[10px] font-black uppercase tracking-widest text-white/30 px-3">Resultados encontrados</span>
          </div>
          <ul className="max-h-[350px] overflow-y-auto">
            {results.map((city, i) => (
              <li key={i}>
                <button
                  onMouseEnter={() => setSelectedIndex(i)}
                  onClick={() => handleSelect(city)}
                  className={`w-full text-left px-5 py-4 flex items-center gap-4 transition-all duration-200 group/item border-l-4 ${
                    selectedIndex === i 
                      ? 'bg-blue-600/20 border-blue-500 pl-6' 
                      : 'bg-transparent border-transparent'
                  }`}
                >
                  <div className={`p-2 rounded-xl transition-all duration-300 ${
                    selectedIndex === i ? 'bg-blue-500 text-white scale-110' : 'bg-white/5 text-white/40'
                  }`}>
                    <Globe size={18} />
                  </div>
                  <div className="flex flex-col flex-1">
                    <div className="flex justify-between items-center">
                        <span className="text-white font-bold text-base">
                        {city.name}
                        </span>
                        <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-black text-white/60">
                            {city.country}
                        </span>
                    </div>
                    {city.state && (
                        <span className="text-xs text-white/40 font-medium">
                            {city.state}
                        </span>
                    )}
                  </div>
                </button>
              </li>
            ))}
          </ul>
          {results.length > 0 && (
              <div className="p-3 bg-white/5 border-t border-white/5 text-center">
                  <span className="text-[10px] text-white/20 italic">Use as setas ↑↓ e Enter para navegar</span>
              </div>
          )}
        </div>
      )}
    </div>
  );
}
