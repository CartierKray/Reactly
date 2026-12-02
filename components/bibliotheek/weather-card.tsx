import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Weather Card
 *
 * Een weerkaart met een levend icoon: de zon draait langzaam, wolken
 * drijven en regen valt. Met temperatuur, plaats, omschrijving en een rij
 * met de komende uren. Puur CSS, ook als servercomponent.
 */

export type Weer = "sunny" | "cloudy" | "rainy";

export interface WeatherCardProps extends React.HTMLAttributes<HTMLDivElement> {
  city: string;
  temperature: number;
  condition: Weer;
  description?: string;
  high?: number;
  low?: number;
  hourly?: { time: string; temperature: number; condition: Weer }[];
}

const ACHTERGROND: Record<Weer, string> = {
  sunny: "linear-gradient(160deg, #38bdf8, #2563eb)",
  cloudy: "linear-gradient(160deg, #94a3b8, #475569)",
  rainy: "linear-gradient(160deg, #64748b, #1e293b)",
};

function Zon({ klein }: { klein?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={klein ? "size-6" : "size-20"} aria-hidden>
      <g className="origin-center motion-safe:animate-spin [transform-box:fill-box]" style={{ animationDuration: "18s" }}>
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1="32" y1="4" x2="32" y2="12" stroke="#fde68a" strokeWidth="3.5" strokeLinecap="round" transform={`rotate(${i * 45} 32 32)`} />
        ))}
      </g>
      <circle cx="32" cy="32" r="13" fill="#fcd34d" />
    </svg>
  );
}

function Wolk({ klein, regen }: { klein?: boolean; regen?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("overflow-visible", klein ? "size-6" : "size-20")} aria-hidden>
      {regen &&
        [20, 32, 44].map((x, i) => (
          <line key={x} x1={x} y1="44" x2={x - 3} y2="52" stroke="#bae6fd" strokeWidth="2.5" strokeLinecap="round" className="motion-safe:animate-weather-rain" style={{ animationDelay: `${i * 0.25}s` }} />
        ))}
      <g className="motion-safe:animate-weather-drift">
        <path d="M18 42a10 10 0 0 1 1-20 14 14 0 0 1 26 4 8 8 0 0 1 1 16z" fill="#f8fafc" />
      </g>
    </svg>
  );
}

const Icoon = ({ weer, klein }: { weer: Weer; klein?: boolean }) => (weer === "sunny" ? <Zon klein={klein} /> : <Wolk klein={klein} regen={weer === "rainy"} />);

export function WeatherCard({ city, temperature, condition, description, high, low, hourly = [], className, style, ...props }: WeatherCardProps) {
  return (
    <div className={cn("w-full max-w-xs overflow-hidden rounded-3xl p-5 text-white shadow-xl", className)} style={{ background: ACHTERGROND[condition], ...style }} {...props}>
      <div className="flex items-start justify-between">
        <div>
          <p className="flex items-center gap-1 text-sm font-medium text-white/85">
            <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden>
              <path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
            </svg>
            {city}
          </p>
          <p className="mt-1 text-6xl font-light tracking-tighter">{Math.round(temperature)}°</p>
        </div>
        <Icoon weer={condition} />
      </div>
      <div className="mt-1 flex items-baseline justify-between text-sm">
        <p className="font-medium">{description}</p>
        {high !== undefined && low !== undefined && (
          <p className="text-white/75">
            H {high}° · L {low}°
          </p>
        )}
      </div>
      {hourly.length > 0 && (
        <ul className="mt-5 grid grid-cols-5 gap-1 rounded-2xl bg-white/10 p-3 text-center backdrop-blur">
          {hourly.slice(0, 5).map((u) => (
            <li key={u.time} className="flex flex-col items-center gap-1.5 text-xs">
              <span className="text-white/75">{u.time}</span>
              <Icoon weer={u.condition} klein />
              <span className="font-semibold">{u.temperature}°</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
