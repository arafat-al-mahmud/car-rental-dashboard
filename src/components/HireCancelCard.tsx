import { hiredStats } from "../data/stats"
import clsx from "clsx"

export default function HireCancelCard () {
    const items = [
        {
            title: "Total Hired",
            percentage: hiredStats.total_hired.value,
            dotColor: "bg-blue-500",
            isUpward: hiredStats.total_hired.trend === "upward"
        },
        {
            title: "Total Canceled",
            percentage: hiredStats.total_canceled.value,
            dotColor: "bg-green-500",
            isUpward: hiredStats.total_canceled.trend === "upward"
        },
        {
            title: "Total Pending",
            percentage: hiredStats.total_pending.value,
            dotColor: "bg-red-500",
            isUpward: hiredStats.total_pending.trend === "upward"
        }
    ]


    return (
        <div className="bg-white flex flex-col p-6 rounded-2xl gap-2 shadow">
            {/** Title */}
            <div className="flex justify-between items-center">
                <span className="text-medium font-medium text-gray-700">Hire vs Cancel</span>
                <span className="text-sm text-gray-500 px-2 py-1 bg-gray-100 rounded">Today</span>
            </div>

            {/** Items */}
            <div className="space-y-4">
            {
                items.map((item, index) => {
                    return (<div key={index}
                        className="flex justify-between items-center"
                    >
                        {/** Left: Dot + Label */}
                        <div className="flex items-center gap-3">
                            <div className={`w-5 h-5 rounded-full ${item.dotColor}`}></div>
                            <span className="text-medium text-gray-600">{item.title}</span>
                        </div>

                        {/** Right: Percentage + Trend */}
                        <div className="flex items-center gap-2">
                            <span>{item.percentage}</span>
                            <span className={clsx("text-sm", item.isUpward ? "text-green-400" : "text-red-400")}>
                                {item.isUpward ? "↑" : "↓"}
                            </span>
                        </div>
                    </div>)
                })
            }
            </div>
        </div>
    )
}