import LogoutIcon from "./icons/LogoutIcon";

export default function Logout() {
  return (
    <div className="sticky bottom-0 bg-gray-900 pt-4">
      <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-lg transition-all duration-200">
        <LogoutIcon />
        <span className="font-medium text-sm">Logout</span>
      </button>
    </div>
  );
}
