import { ChevronDown } from "lucide-react"

const Section1 = () => {
  return (
    <div className="flex justify-center px-25">
      <div>
        <div className="flex gap-[10px] overflow-x-auto scrollbar-none w-[1400px]">
          <div className="shrink-0 w-[245px] mr-5 flex items-center justify-center gap-[18px] text-white 
        h-[45px] rounded-[8px] bg-[#00A44F]"><img src="/public/WorksCatalog/windows_icon.png" alt="" /> Barcha Katalog <ChevronDown className="mt-1" color="white" /></div>

          <div onClick={e => { e.currentTarget.classList.toggle("bg-[#00A44F]") }} className="shrink-0 w-[192px] relative font-medium flex items-center pl-3 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
            <p>Audio materiallar</p>
            <img className="absolute right-0 rounded-r-[6px] h-full w-[55px]" src="/public/Category3D/s1_img1.png" alt="" />
          </div>

          <div className="shrink-0 w-[162px] relative font-medium flex items-center overflow-hidden pl-3 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
            <p>Animals</p>
            <img className="absolute right-0 rounded-r-[6px] h-full bottom-10n w-[40%]" src="/public/Category3D/s1_img2.png" alt="" />
          </div>

          <div className="shrink-0 w-[192px] relative font-medium flex items-center pl-9 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
            <p>Character</p>
            <img className="absolute right-0 rounded-r-[6px] h-full w-[55px]" src="/public/Category3D/s1_img3.png" alt="" />
          </div>

          <div className="shrink-0 w-[192px] relative font-medium flex items-center pl-7 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
            <p>Art model</p>
            <img className="absolute right-0 rounded-r-[6px] h-full " src="/public/Category3D/s1_img4.png" alt="" />
          </div>

          <div className="shrink-0 w-[192px] relative font-medium flex items-center pl-8 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
            <p>Nature</p>
            <img className="absolute right-0 rounded-r-[6px] h-full " src="/public/Category3D/s1_img5.png" alt="" />
          </div>

          <div className="shrink-0 w-[192px] relative font-medium flex items-center pl-5 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
            <p>Animation</p>
            <img className="absolute right-0 rounded-r-[6px] h-full " src="/public/Category3D/s1_img6.png" alt="" />
          </div>

        </div>

        <div className="flex  gap-[47px] mt-[31px] overflow-x-auto scrollbar-none w-[1400px]">
          <p className=" shrink-0">Marketing</p>
          <p className=" shrink-0">Texnik tizimlarni boshqarish</p>
          <p className=" shrink-0">Moliya</p>
          <p className=" shrink-0">Buxgalteriya</p>
          <p className=" shrink-0">Xorijiy investitsiyalar</p>
          <p className=" shrink-0">Koreys tili</p>
          <p className=" shrink-0">Logistika</p>
          <p className=" shrink-0">Kompyuter grafika</p>
          <p className=" shrink-0">Bank ishi</p>
          <p className="text-[#00A44F] shrink-0 flex items-center gap-[5px] font-medium">(56) Barchasi <ChevronDown className="mt-1" size={18} color="#00A44F" /></p>
        </div>
      </div>
    </div>
  )
}

export default Section1


// ditsenon