import LogoIcon from "./icons/LogoIcon"

export default function Logo () {
    return (
        <>
            <div className="text-white font-bold flex gap-2 w-full items-center py-[24px]">
                <LogoIcon/><h3 className="text-3xl">CAR RENT</h3>
            </div>
        </>
    )
}