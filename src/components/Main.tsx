import TodayStatisticsSection from "./TodayStatisticsSection";
import TopBar from "./TopBar";

export default function Main() {
  return (
    <main className="flex bg-white">
      <TodayStatisticsSection />
      <TopBar />
    </main>
  );
}
