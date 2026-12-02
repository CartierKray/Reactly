import { WeatherCard } from "@/components/bibliotheek/weather-card";

export default function WeatherCardDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8">
      <WeatherCard
        city="Rotterdam"
        temperature={7}
        condition="rainy"
        description="Lichte regen"
        high={9}
        low={4}
        hourly={[
          { time: "Nu", temperature: 7, condition: "rainy" },
          { time: "14u", temperature: 8, condition: "rainy" },
          { time: "15u", temperature: 8, condition: "cloudy" },
          { time: "16u", temperature: 7, condition: "cloudy" },
          { time: "17u", temperature: 6, condition: "sunny" },
        ]}
      />
      <WeatherCard
        className="hidden md:block"
        city="Málaga"
        temperature={19}
        condition="sunny"
        description="Zonnig"
        high={21}
        low={12}
        hourly={[
          { time: "Nu", temperature: 19, condition: "sunny" },
          { time: "14u", temperature: 20, condition: "sunny" },
          { time: "15u", temperature: 21, condition: "sunny" },
          { time: "16u", temperature: 20, condition: "cloudy" },
          { time: "17u", temperature: 18, condition: "sunny" },
        ]}
      />
    </div>
  );
}
