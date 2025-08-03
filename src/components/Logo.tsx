import LogoIcon from "./icons/LogoIcon"

export default function Logo() {
  return (
    <div className="flex items-center gap-3 mb-8">
      <LogoIcon />
      <h1 className="text-2xl font-bold text-white">CAR RENT</h1>
    </div>
  );
}