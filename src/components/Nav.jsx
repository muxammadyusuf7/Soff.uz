import { ChevronDown } from "lucide-react"
import { Link } from "react-router-dom"

const Nav = () => {
    return (
        <nav className="  py-5 px-25 flex items-center justify-between bg-[#FFFFFFE5] ">
            <Link to={"/"}> <img width={130} src="/public/logo.png" alt="" /></Link>
            <div className="flex gap-10 items-center">
                <p>Sotuvchi bo'lish</p>
                <p>Qo'llanmalar</p>
                <div className="flex gap-1.2 items-center font-[500]">UZB <img className="ml-1" src="/public/UZB.png" /><ChevronDown /></div>
                <button to={'/WorksCatalog'} className=" text-white bg-[#00A44F] flex items-center justify-center w-[90px] h-[39px] rounded-[4px]
                [border:3px_solid_#00A44F] hover:bg-transparent duration-200 hover:text-[#00A44F]">kirish</button>
            </div>
        </nav>
    )
}

export default Nav
