import { cars } from "../data/cars";
import FilterIcon from "./icons/FilterIcon";
import alexNomanAvatar from "../assets/avatars/alex-noman.png";
import razibRahmanAvatar from "../assets/avatars/razib-rahman.png";
import lukeNortonAvatar from "../assets/avatars/luke-norton.png";
import pendingIcon from '../assets/icons/pending.png'
import inRouteIcon from '../assets/icons/in-route.png'
import completedIcon from '../assets/icons/completed.png'

export default function LiveCarStatusSection() {
    const avatarMap = {
        'alex-noman': alexNomanAvatar,
        'razib-rahman': razibRahmanAvatar,
        'luke-norton': lukeNortonAvatar
    };

    const statusIconMap = {
        'pending': pendingIcon,
        'in-route': inRouteIcon,
        'completed': completedIcon
    }

    const statusTextMap = {
        'pending': 'Pending',
        'in-route': 'In route',
        'completed': 'Completed'
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            {/** Header */}
            <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold text-gray-700">Live Car Status</h2>
                <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                    <FilterIcon />
                    <span className="text-sm font-medium">Filter</span>
                </button>
            </div>

            {/** Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    {/** Table Header */}
                    <thead>
                        <tr className="border-b border-gray-200">
                            <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">No.</th>
                            <th className="text-left px-4 py-3  text-sm font-medium text-gray-500">Car no.</th>
                            <th className="text-left px-4 py-3  text-sm font-medium text-gray-500">Driver</th>
                            <th className="text-left px-4 py-3  text-sm font-medium text-gray-500">Status</th>
                            <th className="text-left px-4 py-3  text-sm font-medium text-gray-500">Earning</th>
                            <th className="text-right px-4 py-3  text-sm font-medium text-gray-500"></th>
                        </tr>
                    </thead>

                    {/** Table Body */}
                    <tbody>
                        {cars.map((car) => {
                            return (
                                <tr key={car.id} className="border-b border-gray-200">
                                    <td className="py-4 px-4 text-sm text-gray-600 font-normal">
                                        {String(car.id).padStart(2, '0')}
                                    </td>
                                    <td className="py-4 px-4">
                                        <span className="inline-block bg-gray-100 px-4 py-1 rounded text-sm text-gray-700">
                                            {car.carNo}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={avatarMap[car.driver.avatar as keyof typeof avatarMap]}
                                                alt={car.driver.name}
                                                className="w-8 h-8"
                                            />
                                            <span className="text-sm text-gray-700 font-medium">
                                                {car.driver.name}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4">
                                        <div className="flex items-center gap-2">
                                            <img
                                                src={statusIconMap[car.status as keyof typeof statusIconMap]}
                                                className="w-4 h-4"
                                            />
                                            <span className="text-sm text-gray-500 font-normal">{statusTextMap[car.status as keyof typeof statusTextMap]}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-sm text-gray-500 font-normal">
                                        {car.earning}
                                    </td>
                                    <td className="text-right py-4">
                                        <button className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-md font-normal">
                                            Details
                                        </button>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}