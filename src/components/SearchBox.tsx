import SearchIcon from "./icons/SearchIcon";

export default function SearchBox() {
  return (
    <div className="relative flex items-center">
      <input
        type="text"
        placeholder="Search here"
        className="w-80 pl-4 pr-10 rounded-lg  border-gray-100 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 text-gray-700 shadow-2xl"
      />
      <div className="absolute right-3">
        <SearchIcon />
      </div>
    </div>
  );
}