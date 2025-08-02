import LogoutIcon from "./icons/LogoutIcon"

export default function Logout() {
    return (
        <div className="bg-white/20 cursor-pointer font-sans flex gap-1 items-center bg-grey justify-center text-white py-2 px-3 rounded-sm  bottom-4 w-full">
            <LogoutIcon /><button className="cursor-pointer">Logout</button>
        </div>
    )
}