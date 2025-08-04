type StatCardProps = {
  title: string;
  amount: string;
  percentage: number;
  comparison: string;
  lastWeek: string;
  positive: boolean;
};

export default function StatCard({
  title,
  amount,
  percentage,
  comparison,
  lastWeek,
  positive,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl flex flex-col p-6 shadow gap-3">
      {/** Title */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-base font-medium text-gray-700">{title}</span>
        <span className="text-sm bg-gray-100 text-gray-500 px-2 py-1 rounded">Today</span>
      </div>

      {/** Separator */}
      <div className="border-b border-gray-300 mb-3"></div>

      <div className="flex justify-between items-center">
        {/** Amount */}
        <div className="text-3xl font-bold text-gray-900">{amount}</div>

        {/* Change */}
        <div className="flex items-center gap-2 mb-1">
            <span className={`flex items-center text-sm font-semibold ${positive ? "text-green-600" : "text-red-600"}`}>
            {/* Arrow Icon */}
            <svg
                className={`w-4 h-4 mr-1 ${positive ? "" : "rotate-180"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
            >
                <path
                fillRule="evenodd"
                d="M5.293 12.707a1 1 0 011.414 0L10 9.414l3.293 3.293a1 1 0 001.414-1.414l-4-4a1 1 0 00-1.414 0l-4 4a1 1 0 001.414 1.414z"
                clipRule="evenodd"
                />
            </svg>
            {Math.abs(percentage)}%
            </span>
        </div>
      </div>

       {/** Comparison */}
       <div className="text-sm text-gray-500">{comparison}</div>
       <div className="text-medium text-gray-900">{lastWeek}</div>
    </div>
  );
}
