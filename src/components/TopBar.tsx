import NotificationIcon from "./icons/NotificationIcon";
import SearchBox from "./SearchBox";

export default function TopBar() {
  return (
    <div className="flex gap-8 justify-between items-center p-4 ">
      <NotificationIcon />
      <SearchBox />
    </div>
  );
}