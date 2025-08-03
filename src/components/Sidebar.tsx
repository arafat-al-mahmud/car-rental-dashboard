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

export default function Sidebar() {
  const defaultMenus = [
    {
      title: "Dashboard",
      icon: <DashboardIcon />,
      isActive: true,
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
    <div className="bg-gray-900 flex flex-col h-screen w-72 min-w-72 max-w-80 px-6 py-6">
      <Logo />

      <div className="flex-1 flex flex-col gap-2 mt-8 overflow-y-auto">
        <MenuGroup>
          {defaultMenus.map((menu, index) => (
            <MenuItem
              key={index}
              title={menu.title}
              icon={menu.icon}
              isActive={menu.isActive}
            />
          ))}
        </MenuGroup>

        <Separator />

        <MenuGroup title="Report">
          {reportingMenus.map((menu, index) => (
            <MenuItem key={index} title={menu.title} icon={menu.icon} />
          ))}
        </MenuGroup>
      </div>

      <Logout />
    </div>
  );
}
