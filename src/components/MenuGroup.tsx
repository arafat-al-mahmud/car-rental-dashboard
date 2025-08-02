export default function MenuGroup({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      {title && <p className="text-gray-400 px-4 py-2">{title}</p>}
      {children}
    </>
  );
}
