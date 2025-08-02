import BookingIcon from "./icons/BookingIcon";
import DashboardIcon from "./icons/DashboardIcon";
import DriverIcon from "./icons/DriverIcon";
import NotificationIcon from "./icons/NotificationIcon";
import PaymentDetailsIcon from "./icons/PaymentDetailsIcon";
import ReportIcon from "./icons/ReportIcon";
import SettingsIcon from "./icons/SettingsIcon";
import TransactionsIcon from "./icons/TransactionsIcon";
import Logo from "./Logo";
import Logout from "./Logout";
import MenuGroup from "./MenuGroup";
import { MenuItem } from "./MenuItem";
import Separator from "./Separator";

const resolveMenuItem = ({
  title,
  icon,
}: {
  title: string;
  icon: React.ReactNode;
}) => {
  const isActive = title === "Dashboard";
  const backgroundColor = isActive ? "bg-blue-700" : "bg-black";
  const activeIconColor = isActive ? "white" : "black";

  return (
    <MenuItem
      title={title}
      icon={icon}
      isActive={isActive}
      backgroundColor={backgroundColor}
      activeIconColor={activeIconColor}
    />
  );
};

export default function Sidebar() {
  const defaultMenus = [
    {
      title: "Dashboard",
      icon: <DashboardIcon />,
    },
    {
      title: "Drivers",
      icon: <DriverIcon />,
    },
    {
      title: "Bookings",
      icon: <BookingIcon />,
    },
    {
      title: "Notifications",
      icon: <NotificationIcon />,
    },
    {
      title: "Settings",
      icon: <SettingsIcon />,
    },
  ];

  const reportingMenus = [
    {
      title: "Payment Details",
      icon: <PaymentDetailsIcon />,
    },
    {
      title: "Transactions",
      icon: <TransactionsIcon />,
    },
    {
      title: "Car Report",
      icon: <ReportIcon />,
    },
  ];

  return (
    <>
      <div className="bg-black flex flex-col justify-between min-h-dvh w-1/6 px-8 py-[24px]">
        <Logo />

        <MenuGroup>
          {defaultMenus.map((dm) => resolveMenuItem({title: dm.title, icon: dm.icon}))}
        </MenuGroup>

        <Separator />

        <MenuGroup title="Report">
          {reportingMenus.map((dm) => resolveMenuItem({title: dm.title, icon: dm.icon}))}
        </MenuGroup>

        <Logout />
      </div>
    </>
  );
}
