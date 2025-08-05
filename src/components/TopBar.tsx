import NotificationAlertIcon from "./icons/NotificationAlertIcon";
import SearchBox from "./SearchBox";

export default function TopBar() {
  return (
    <div className="flex gap-8 justify-end items-center">
      <NotificationAlertIcon />
      <SearchBox />
    </div>
  );
}
