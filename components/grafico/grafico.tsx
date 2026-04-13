"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";
import { WeatherResponse } from "@/type/type";

interface WeatherChartProps {
    data: WeatherResponse;
}

export default function WeatherChart({ data }: WeatherChartProps) {
    const chartData = data.list.slice(0, 8).map(item => ({
        time: item.dt_txt.slice(11, 16),
        temp: Math.round(item.main.temp),
    }));

    return (
        <div style={{ width: "100%", height: 250 }} className="w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis 
                        dataKey="time" 
                        stroke="rgba(255,255,255,0.3)" 
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                        dy={10}
                    />
                    <YAxis 
                        stroke="rgba(255,255,255,0.3)" 
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                        unit="°"
                        dx={-10}
                    />
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: "rgba(15, 23, 42, 0.9)", 
                            backdropFilter: "blur(12px)",
                            borderRadius: "16px", 
                            border: "1px solid rgba(255,255,255,0.1)",
                            color: "#fff",
                            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
                        }}
                        itemStyle={{ color: "#fff", fontWeight: "bold" }}
                        cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="temp" 
                        stroke="#60a5fa" 
                        strokeWidth={4}
                        dot={{ fill: "#60a5fa", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 8, fill: "#fff", stroke: "#60a5fa", strokeWidth: 4 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}