import NotificationIcon from "./icons/NotificationIcon";
import SearchBox from "./SearchBox";

export default function TopBar() {
  return (
    <div className="flex gap-8 justify-end items-center">
      <NotificationIcon />
      <SearchBox />
    </div>
  );
}