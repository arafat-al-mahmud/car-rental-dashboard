import CalendarIcon from "./icons/CalendarIcon";
import CarIcon from "./icons/CarIcon";
import ClockIcon from "./icons/ClockIcon";
import SelectorArrow from "./icons/SelectorArrow";

export default function CarAvailabilitySection() {

  return (
    <div className="bg-white rounded-lg border border-gray-100 p-6 shadow-sm">
      <h1 className="text-xl font-semibold text-gray-700 mb-4">Car Availability</h1>
      
      <div className="flex items-center gap-6">
        {/** Car Number input field */}
        <div className="relative flex-1">
            <div className="absolute left-3 top-1/4">
                <CarIcon />
            </div>

            <input
               type='text'
               placeholder="Car number"
               className="w-full pl-12 pr-8 py-3 border border-gray-200 rounded-lg bg-white text-gray-700  placeholder-gray-400 focus:outline-none focus:border-blue-500 "
            />
            <div className="absolute right-3 top-1/4">
                <SelectorArrow />
            </div>
        </div>

        <div className="flex">
            {/** Date input field */}
            <div className="relative flex-1">
                <div className="absolute left-3 top-1/4">
                    <CalendarIcon />
                </div>

                <input
                    type='text'
                    value="Nov 20, 2022"
                    readOnly
                    className="w-full border border-gray-200 py-3 pl-12 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-blue-500"
                />
            </div>

            {/** Time Input field */}
            <div className="relative flex-1">
                <div className="absolute left-3 top-1/4">
                    <ClockIcon />
                </div>
                <input
                    type='text'
                    value='10 AM'
                    readOnly
                    className="bg-white text-gray-700 border border-gray-200 round-lg py-3 pl-12 focus:outline-none focus:border-blue-500"
                />
                <div className="absolute right-3 top-1/4">
                    <SelectorArrow />
                </div>
            </div>
        </div>

        {/** Check Button */}
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded">
            Check
        </button>
      </div>
    </div>
  );
}