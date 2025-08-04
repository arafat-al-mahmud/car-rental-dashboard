import { stats } from "../data/stats";
import HireCancelCard from "./HireCancelCard";
import StatCard from "./StatCard";



export default function TodayStatisticsSection() {
    const currentDate = new Date().toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      const currentTime = new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    return (
        <div className="bg-amber-50
                p-6
                flex flex-col
                gap-6
                min-w-[320px]
                h-fit
                ">
            {/* Header */}
            <div>
                <h2 className="text-xl font-medium  text-gray-700">
                    Today's Statistics
                </h2>
                <p className="text-sm text-gray-500">
                    {currentDate}, {currentTime}
                </p>
            </div>

            {/* Statistics */}
            <div className="flex flex-col gap-4">
                {stats.map((stat) => (
                    <StatCard key={stat.title}
                        title={stat.title}
                        amount={stat.amount}
                        percentage={stat.percentage}
                        comparison={stat.comparison}
                        lastWeek={stat.lastWeek}
                        positive={stat.positive}
                    />
                ))}
            </div>

            {/** Hired vs Cancel */}
            <HireCancelCard />
        </div>
    );
}