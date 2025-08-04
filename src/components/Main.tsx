import CarAvailabilitySection from "./CarAvailabilitySection";
import LiveCarStatusSection from "./LiveCarStatus";
import TodayStatisticsSection from "./TodayStatisticsSection";
import TopBar from "./TopBar";

export default function Main() {
  return (
    <main className="flex-1 bg-gray-50">
      <div className="flex gap-6">
        {/** Left side - Today's statistics */}

        <TodayStatisticsSection />

        {/** Content Area */}
        <div className="flex-1 flex flex-col gap-6 p-6">
          <TopBar />
          <CarAvailabilitySection />
          <LiveCarStatusSection />
        </div>
      </div>
    </main>
  );
}
