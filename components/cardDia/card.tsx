import { getWeather } from "@/api/api";
import { Droplets, Calendar } from "lucide-react";

interface CardDiaProps {
    lat?: number;
    lon?: number;
}

export default async function CardDia({ lat, lon }: CardDiaProps) {
    const data = await getWeather(lat, lon);

    // Agrupando os dados por dia para calcular a máxima e mínima reais
    const dailyData: Record<string, any> = {};

    data.list.forEach((item) => {
        const date = item.dt_txt.split(" ")[0];
        if (!dailyData[date]) {
            dailyData[date] = {
                items: [],
                temp_max: -Infinity,
                temp_min: Infinity,
                pop_max: 0,
                noon_icon: "",
                noon_desc: ""
            };
        }

        dailyData[date].items.push(item);
        if (item.main.temp_max > dailyData[date].temp_max) dailyData[date].temp_max = item.main.temp_max;
        if (item.main.temp_min < dailyData[date].temp_min) dailyData[date].temp_min = item.main.temp_min;
        if (item.pop > dailyData[date].pop_max) dailyData[date].pop_max = item.pop;

        // Pegamos o ícone das 12:00 ou o mais próximo disponível
        if (item.dt_txt.includes("12:00:00") || !dailyData[date].noon_icon) {
            dailyData[date].noon_icon = item.weather[0].icon;
            dailyData[date].noon_desc = item.weather[0].description;
        }
    });

    // Pegamos os próximos 5 dias (ignorando o dia atual se já passou do meio-dia)
    const days = Object.keys(dailyData).slice(1, 6);

    return (
        <section className="flex px-4 md:px-10 lg:px-[100px] mb-8 md:mb-[100px] justify-center">
            <div className="max-w-[1400px] w-full px-2 md:px-[10px]">
                <div className="bg-white/5 backdrop-blur-2xl rounded-[24px] md:rounded-[32px] p-6 md:p-8 border border-white/10 shadow-2xl relative overflow-hidden group">
                    {/* Decorative gradient */}
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-700" />

                    <div className="flex items-center gap-3 mb-6 md:mb-8 relative z-10">
                        <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                            <Calendar size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">Previsão para os Próximos Dias</h2>
                            <p className="text-white/30 text-[10px] md:text-xs italic">Cálculo de máxima e mínima reais</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 relative z-10">
                        {days.map((dateStr, i) => {
                            const dayInfo = dailyData[dateStr];
                            const date = new Date(dateStr);
                            const dayName = date.toLocaleDateString("pt-BR", { weekday: "short" });
                            const isRainy = dayInfo.pop_max > 0.3;

                            return (
                                <div
                                    key={i}
                                    className="relative group/card bg-white/5 hover:bg-white/10 sm:hover:translate-y-[-4px] transition-all duration-500 rounded-2xl md:rounded-3xl p-4 md:p-6 border border-white/10 flex flex-col items-center text-center overflow-hidden"
                                >
                                    <div className={`absolute inset-0 opacity-0 group-hover/card:opacity-10 transition-opacity duration-500 ${isRainy ? 'bg-blue-500' : 'bg-orange-500'}`} />

                                    <span className="text-[10px] md:text-sm font-black uppercase tracking-widest text-white/40 mb-3 md:mb-4 capitalize">
                                        {i === 0 ? "Amanhã" : dayName}
                                    </span>

                                    <img
                                        src={`https://openweathermap.org/img/wn/${dayInfo.noon_icon}@2x.png`}
                                        alt={dayInfo.noon_desc}
                                        className="w-16 h-16 md:w-20 md:h-20 mb-1 md:mb-2 drop-shadow-2xl group-hover/card:scale-110 transition-transform duration-500"
                                    />

                                    <div className="space-y-0.5 md:space-y-1 mb-4 md:mb-6">
                                        <div className="flex items-center justify-center gap-2 text-white font-bold text-xl md:text-2xl">
                                            <span>{Math.round(dayInfo.temp_max)}°</span>
                                            <span className="text-white/30 text-base md:text-lg font-medium">{Math.round(dayInfo.temp_min)}°</span>
                                        </div>
                                        <p className="text-[10px] md:text-xs font-medium text-white/50 capitalize truncate w-full group-hover/card:text-white/80 transition-colors px-1">
                                            {dayInfo.noon_desc}
                                        </p>
                                    </div>

                                    {/* Probabilidade de Chuva */}
                                    <div className={`mt-auto flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full border transition-all duration-300 ${dayInfo.pop_max > 0 ? 'bg-blue-500/20 border-blue-400/30 text-blue-400' : 'bg-white/5 border-white/10 text-white/30'}`}>
                                        <Droplets size={14} className={dayInfo.pop_max > 0.5 ? "animate-bounce" : ""} />
                                        <span className="text-[10px] md:text-xs font-black">{Math.round(dayInfo.pop_max * 100)}%</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}