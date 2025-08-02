import  clsx from "clsx";
import DashIcon from "./icons/DashIcon";

export function MenuItem({
  title,
  icon,
  backgroundColor,
  activeIconColor,
}: {
  title: string;
  icon: React.ReactNode;
  isActive?: boolean;
  backgroundColor: string;
  activeIconColor: string;
}) {
  return (
    <>
      <div className={clsx("flex gap-2 text-white cursor-pointer items-center rounded-sm pr-4 py-2", backgroundColor)}>
        <DashIcon fill={activeIconColor} /> {icon} <p>{title}</p>
      </div>
    </>
  );
}
