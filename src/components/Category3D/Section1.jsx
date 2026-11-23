import { ChevronDown, Fullscreen } from "lucide-react"
import { Link } from "react-router-dom"

const Section1 = () => {
  return (
    <div>
      <div className="flex gap-[10px] justify-center">
        <div className="w-[245px] mr-5 flex items-center justify-center gap-[18px] text-white 
                 h-[45px] rounded-[8px] bg-[#00A44F]"><img src="/public/WorksCatalog/windows_icon.png" alt="" /> Barcha Katalog <ChevronDown className="mt-1" color="white" /></div>

        <Link to="" onClick={e => { e.currentTarget.classList.toggle("bg-[#00A44F]")}} className="w-[192px] relative font-medium flex items-center pl-3 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
          <p>Audio materiallar</p>
          <img className="absolute right-0 rounded-r-[6px] h-full w-[55px]" src="/public/Category3D/s1_img1.png" alt="" />
        </Link>

        <div className="w-[162px] relative font-medium flex items-center overflow-hidden pl-3 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
          <p>Animals</p>
          <img className="absolute right-0 rounded-r-[6px] h-full bottom-10n w-[40%]" src="/public/Category3D/s1_img2.png" alt="" />
        </div>

        <div className="w-[192px] relative font-medium flex items-center pl-9 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
          <p>Character</p>
          <img className="absolute right-0 rounded-r-[6px] h-full w-[55px]" src="/public/Category3D/s1_img3.png" alt="" />
        </div>

        <div className="w-[192px] relative font-medium flex items-center pl-7 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
          <p>Art model</p>
          <img className="absolute right-0 rounded-r-[6px] h-full " src="/public/Category3D/s1_img4.png" alt="" />
        </div>

        <div className="w-[192px] relative font-medium flex items-center pl-8 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
          <p>Nature</p>
          <img className="absolute right-0 rounded-r-[6px] h-full " src="/public/Category3D/s1_img5.png" alt="" />
        </div>

        <div className="w-[192px] relative font-medium flex items-center pl-5 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
          <p>Animation</p>
          <img className="absolute right-0 rounded-r-[6px] h-full " src="/public/Category3D/s1_img6.png" alt="" />
        </div>

      </div>

      <div className="flex justify-center gap-[47px] mt-[31px]">
        <p>Marketing</p>
        <p>Texnik tizimlarni boshqarish</p>
        <p>Moliya</p>
        <p>Buxgalteriya</p>
        <p>Xorijiy investitsiyalar</p>
        <p>Koreys tili</p>
        <p>Logistika</p>
        <p>Kompyuter grafika</p>
        <p>Bank ishi</p>
        <p className="text-[#00A44F] flex items-center gap-[5px] font-medium">(56) Barchasi <ChevronDown className="mt-1" size={18} color="#00A44F" /></p>
      </div>
    </div>
  )
}

export default Section1


// ditsenon