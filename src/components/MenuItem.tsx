import clsx from "clsx";

export function MenuItem({
  title,
  icon,
  isActive = false,
}: {
  title: string;
  icon: React.ReactNode;
  isActive?: boolean;
}) {
  return (
    <div
      className={clsx(
        "flex items-center gap-3 px-4 py-3 cursor-pointer transition-all duration-200 rounded-lg",
        "hover:bg-gray-800/50",
        isActive
          ? "bg-blue-600 text-white  pl-8 pr-4"
          : "text-gray-300 hover:text-white"
      )}
    >
      <div
        className={clsx(
          "flex-shrink-0",
          isActive ? "text-white" : "text-gray-400"
        )}
      >
        {icon}
      </div>
      <span className="font-medium text-sm">{title}</span>
    </div>
  );
}
