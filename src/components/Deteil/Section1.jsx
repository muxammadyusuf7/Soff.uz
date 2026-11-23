import { ChevronLeft, ChevronRight, CircleExclamationPoint, Share2 } from "lucide-react"

const Section1 = () => {
  return (
    <div className="pt-10 px-25 bg-[#F5F6F7]">
      <p className="text-[#312F30] text-3xl font-medium">Soldier character with animation templates  </p>
      <p className="mt-1 text-[16px] mb-[27px]">Taqdimot Pedagogika </p>
      <div className="card">
        <div className="CH1 relative w-[786px] flex flex-col items-center  h-[555px] rounded-[12px] shadow-[0px_0px_3.33px_0px_#0000000D] pt-10">
          <img className="h-[378px] w-[653px]" src="/public/Category3D/s2_img1.png" alt="" />
          <ChevronRight className="absolute right-5 top-54" />
          <ChevronLeft className="absolute left-5 top-54" />

          <div className="flex gap-[15px] w-[653px] mt-6 h-[44px] items-center overflow-x-auto scrollbar-none">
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
          <div className="flex items-center gap-1 bottom-[16px] left-16 absolute text-[#312F30]"><CircleExclamationPoint />Mualliflik huquqi buzilgan holatda<span className="text-[#00A44F] font-bold">shikoyat qiling!</span></div>
        </div>
        <div className="CH2 w-[548px] pt-10 pl-[64px] h-[458px] rounded-[12px] shadow-[0px_0px_3.33px_0px_#0000000D]">
          <p className="flex items-center gap-[146px] text-[#312F30] text-3xl font-bold">1 444 500 so'm <Share2 color="#00A44F" /></p>
        </div>
      </div>
    </div>
  )
}

export default Section1
