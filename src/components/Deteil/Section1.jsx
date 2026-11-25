import { ChevronLeft, ChevronRight, CircleExclamationPoint, Download, Heart, Share2, ShoppingCart } from "lucide-react"

const Section1 = () => {
  return (
    <div className="pt-10 px-25 bg-[#F5F6F7]">
      <p className="text-[#312F30] text-3xl font-medium">Soldier character with animation templates  </p>
      <p className="mt-1 text-[16px] mb-[27px]">Taqdimot Pedagogika </p>
      <div className="card flex gap-17">
        <div className="CH1 relative w-[600px] flex flex-col items-center  h-[530px] rounded-[12px] shadow-[0px_0px_3.33px_0px_#0000000D] pt-10">
          <img className="rounded-[5px] h-[350px] w-[470px]" src="/public/Category3D/s2_img1.png" alt="" />
          <ChevronRight className="absolute right-3 top-54" />
          <ChevronLeft className="absolute left-3 top-54" />
          <div className="flex gap-[15px] w-[470px] mt-6 h-[44px] items-center overflow-x-auto scrollbar-none">
            <img className="w-[75px] h-[44px]" src="/public/Category3D/s2_img1.png" alt="" />
            <img className="w-[75px] h-[44px]" src="/public/Category3D/s2_img1.png" alt="" />
            <img className="w-[75px] h-[44px]" src="/public/Category3D/s2_img1.png" alt="" />
            <img className="w-[75px] h-[44px]" src="/public/Category3D/s2_img1.png" alt="" />
            <img className="w-[75px] h-[44px]" src="/public/Category3D/s2_img1.png" alt="" />
            <img className="w-[75px] h-[44px]" src="/public/Category3D/s2_img1.png" alt="" />
            <img className="w-[75px] h-[44px]" src="/public/Category3D/s2_img1.png" alt="" />
            <img className="w-[75px] h-[44px]" src="/public/Category3D/s2_img1.png" alt="" />
            <img className="w-[75px] h-[44px]" src="/public/Category3D/s2_img1.png" alt="" />
            <img className="w-[75px] h-[44px]" src="/public/Category3D/s2_img1.png" alt="" />
          </div>
          <div className="flex items-center gap-1 bottom-[16px] left-12 absolute text-[#312F30]"><CircleExclamationPoint />Mualliflik huquqi buzilgan holatda<span className="text-[#00A44F] font-bold">shikoyat qiling!</span></div>
        </div>

        <div className="flex flex-col`">
          <div className="CH2 w-[548px] pt-10 px-[64px] h-[458px] rounded-[12px] shadow-[0px_0px_3.33px_0px_#0000000D]">
            <p className="flex items-center justify-between text-[#312F30] text-3xl font-bold">1 444 500 so'm <Share2 color="#00A44F" /></p>
            <p className="mt-15 text-[#312F30] text-[18px] flex justify-between ">Mahsulotni sotilgan soni: <span className="font-medium">235 ta</span> </p>
            <div className=" mb-16 mt-4 text-[18px] flex justify-between items-center text-[#312F30]">Fayl turi:
              <div className="flex gap-[5px]">
                <div className="w-[49px] h-[25px] bg-[#312F30] flex items-center text-[16px] justify-center text-white rounded-2xl">stl</div>
                <div className="w-[49px] h-[25px] bg-[#312F30] flex items-center text-[16px] justify-center text-white rounded-2xl">obj</div>
                <div className="w-[49px] h-[25px] bg-[#312F30] flex items-center text-[16px] justify-center text-white rounded-2xl">3D</div>
                <div className="w-[66px] h-[25px] bg-[#312F30] flex items-center text-[16px] justify-center text-white rounded-2xl">blend</div>

              </div>
            </div>

            <div className="flex mb-4 items-center gap-3">
              <div className="cursor-pointer w-[350px] h-[60px] rounded-[9px] flex items-center justify-center [border:_1.67px_solid_#00A44F]">
                <p className="text-[#00A44F] flex gap-4 items-end text-[18px]">Savatga qo'shish  <ShoppingCart size={22} strokeWidth={2} className="text-[#00A44F] group-[.active]:text-white group-[.active]:color-white" /></p>
              </div>
              <div className="cursor-pointer flex items-center justify-center [border:_1.48px_solid_#00A44F] w-[60px] h-[60px] rounded-[9px]">
                <Heart className="" color="#00A44F" strokeWidth={1.5} />
              </div>
            </div>

            <div className="w-[422px] cursor-pointer flex gap-4 items-center justify-center text-white text-[18px] h-[58px] rounded-[9px] bg-[#00A44F]">
              Hoziroq xarid qilishm <Download />
            </div>
          </div>

          <div className="">
            <div className="w-[106px] h-[34px]  rounded-[8px] border 
          flex items-center justify-center border-solid border-[#00A44F] text-[#312F30] font-[400] text-[14px]">Taqdimotlar</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section1
