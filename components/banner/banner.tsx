import { getWeather } from "@/api/api";
import WeatherChart from "../grafico/grafico";
import { 
    Wind, 
    Droplets, 
    Gauge, 
    Eye, 
    Thermometer,
    CloudIcon,
    MapPin
} from "lucide-react";
import LocationStatus from "../location/LocationStatus";
import WeatherUpdater from "../weather/WeatherUpdater";

interface BannerProps {
    lat?: number;
    lon?: number;
}

export default async function Banner({ lat, lon }: BannerProps) {
    const data = await getWeather(lat, lon);
    
    if (!data || !data.list || data.list.length === 0) {
        return <div className="text-white p-20 text-center">Erro ao carregar dados do tempo. Por favor, tente novamente.</div>;
    }

    const current = data.list[0];

    // Lógica para detectar se é dia ou noite com base na cidade
    const now = Math.floor(Date.now() / 1000);
    const isNight = now > data.city.sunset || now < data.city.sunrise;

    return (
        <section className="flex px-4 md:px-10 lg:px-[100px] mt-8 md:mt-[50px] justify-center mb-10">
            <WeatherUpdater 
                condition={current.weather[0].main} 
                isNight={isNight} 
            />

            <div className="max-w-[1400px] w-full px-2 md:px-[10px] space-y-6 md:space-y-8">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-6">
                    <div className="space-y-1 md:space-y-2">
                        <div className="flex items-center gap-2 md:gap-3 text-white/60">
                            <MapPin size={16} />
                            <span className="text-sm md:text-xl font-medium uppercase tracking-widest">{data.city.country}</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter">
                            {data.city.name}
                        </h1>
                    </div>
                    <div className="w-full md:w-auto">
                        <LocationStatus cityName={data.city.name} />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Stats Card */}
                    <div className="lg:col-span-1 bg-white/10 backdrop-blur-xl rounded-[24px] md:rounded-[32px] p-6 md:p-8 border border-white/20 flex flex-col justify-between text-white shadow-2xl">
                        <div>
                            <div className="flex justify-between items-start">
                                <span className="text-base md:text-lg font-medium text-white/60 uppercase tracking-wider">Hoje</span>
                                <span className={isNight ? "bg-indigo-500 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase" : "bg-blue-500 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase"}>
                                    {isNight ? "Noite" : "Ao vivo"}
                                </span>
                            </div>
                            <div className="mt-4 md:mt-8 flex items-center justify-between md:justify-start gap-4">
                                <h2 className="text-6xl md:text-8xl font-bold">{Math.round(current.main.temp)}°</h2>
                                <img 
                                    src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@4x.png`} 
                                    alt={current.weather[0].description}
                                    className="w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                                />
                            </div>
                            <p className="text-xl md:text-2xl font-medium capitalize text-white/80 mt-1 md:mt-2">{current.weather[0].description}</p>
                        </div>

                        <div className="mt-8 md:mt-10 pt-6 md:pt-8 border-t border-white/10 grid grid-cols-2 gap-4 md:gap-6">
                            <div className="flex items-center gap-2 md:gap-3">
                                <div className="p-2 bg-white/5 rounded-lg text-blue-400">
                                    <Thermometer size={18} />
                                </div>
                                <div>
                                    <span className="text-[10px] text-white/40 block uppercase">Sensação</span>
                                    <span className="font-bold text-base md:text-lg">{Math.round(current.main.feels_like)}°</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 md:gap-3">
                                <div className="p-2 bg-white/5 rounded-lg text-blue-400">
                                    <CloudIcon size={18} />
                                </div>
                                <div>
                                    <span className="text-[10px] text-white/40 block uppercase">Nuvens</span>
                                    <span className="font-bold text-base md:text-lg">{current.clouds.all}%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Chart & Metrics Section */}
                    <div className="lg:col-span-2 space-y-6 md:space-y-8">
                        {/* Metrics Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                            <MetricCard 
                                icon={<Wind size={20} />} 
                                label="Vento" 
                                value={`${current.wind.speed} km/h`} 
                                subValue={`${current.wind.deg}°`}
                            />
                            <MetricCard 
                                icon={<Droplets size={20} />} 
                                label="Umidade" 
                                value={`${current.main.humidity}%`} 
                            />
                            <MetricCard 
                                icon={<Gauge size={20} />} 
                                label="Pressão" 
                                value={`${current.main.pressure}`} 
                                subValue="hPa"
                            />
                            <MetricCard 
                                icon={<Eye size={20} />} 
                                label="Visibilidade" 
                                value={`${current.visibility / 1000} km`} 
                            />
                        </div>

                        {/* Chart Wrapper */}
                        <div className="bg-white/5 backdrop-blur-md rounded-[24px] md:rounded-[32px] p-4 md:p-6 border border-white/10 overflow-hidden">
                            <div className="flex justify-between items-center mb-4 md:mb-6 px-2 md:px-4">
                                <h3 className="text-white font-bold text-lg md:text-xl">Previsão 24h</h3>
                                <div className="flex gap-2">
                                    <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-blue-400 animate-pulse" />
                                    <span className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Temperatura</span>
                                </div>
                            </div>
                            <WeatherChart data={data} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function MetricCard({ icon, label, value, subValue }: { icon: React.ReactNode, label: string, value: string, subValue?: string }) {
    return (
        <div className="bg-white/5 backdrop-blur-sm p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/10 text-white flex flex-col justify-between hover:bg-white/10 transition-all duration-300">
            <div className="p-1.5 md:p-2 bg-blue-500/10 rounded-xl w-fit text-blue-400 mb-3 md:mb-4 border border-blue-400/20">
                {icon}
            </div>
            <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-white/30 block mb-0.5 md:mb-1">{label}</span>
                <div className="flex items-baseline gap-1">
                    <span className="text-lg md:text-xl font-bold">{value}</span>
                    {subValue && <span className="text-[10px] text-white/40">{subValue}</span>}
                </div>
            </div>
        </div>
    );
}