import { BriefcaseBusiness, Check, ChevronLeft, ChevronRight, CircleExclamationPoint, Download, Heart, Play, Rocket, Share2, ShoppingCart } from "lucide-react"

const Section1 = () => {
  return (
    <div className="pt-10 px-25 bg-[#F5F6F7]">
      <p className="text-[#312F30] text-3xl font-medium">Soldier character with animation templates  </p>
      <p className="mt-1 text-[16px] mb-[27px]">Taqdimot Pedagogika </p>
      <div className="card flex gap-17">

        <div className="CH1 relative w-[600px] flex flex-col items-center  h-[556px] rounded-[12px] shadow-[0px_0px_3.33px_0px_#0000000D] pt-10">
          <img className="rounded-[5px] h-[350px] w-[470px]" src="/public/Category3D/s2_img1.png" alt="" />
          <ChevronRight className="absolute right-5 top-54" />
          <ChevronLeft className="absolute left-5 top-54" />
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
          <div className="flex items-center gap-1 bottom-[25px] left-12 absolute text-[#312F30]"><CircleExclamationPoint />Mualliflik huquqi buzilgan holatda<span className="text-[#00A44F] font-bold">shikoyat qiling!</span></div>
        </div>

        <div className="flex flex-col relative">

          <div className="absolute w-[53px] h-[53px] bottom-10 right-[-45px] flex items-center justify-center rounded-[50%] bg-[#057E3F] ">
            <div className=" w-[45px] h-[45px] rounded-[50%] flex items-center justify-center bg-white">
              <div className=" w-[40px] h-[40px] rounded-[50%] flex items-center justify-center bg-[#00A44F]">
                <Play color="white" fill="white" size={22} />
              </div>
            </div>
          </div>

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

          <div className="mt-4 flex gap-[7px] flex-wrap w-[548px]">
            <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Taqdimotlar</button>
            <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Musiqalar</button>
            <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Diplom ishlari</button>
            <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Biznes rejalar</button>
            <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Testlar</button>
            <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Biznes rejalar</button>
            <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Taqdimotlar</button>
            <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Testlar</button>
            <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Diplom ishlari</button>
            <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Musiqalar</button>
          </div>
        </div>
      </div>

      <div className="card2 flex gap-16">
        <div className="CH1 w-[600px] h-[420px] rounded-[12px] shadow-[0px_0px_3.33px_0px_#0000000D] mt-10 pt-7 px-14">
          <p className="text-2xl font-medium">Mahsulot tavsifi</p>
          <p className="mt-5">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
            when an unknown printer took a galley of type and scrambled it to make a type specimen <br /> book. <br /> <br />
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem er took a galley of type and scrambled it to make a type specimen book. br <br /> <br />
            Lorem the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        </div>
        <div className="CH2 w-[550px] h-[353px] mt-10 rounded-[12px] shadow-[0px_0px_3.33px_0px_#0000000D] pt-10 pl-15">
          <div className="profil flex gap-6 items-center mb-7">
            <img src="/public/Deteils/profil.png" alt="" />
            <div className=" flex flex-col gap-0.5">
              <p className="text-2xl font-medium">Shavkat Mirziyoyev</p>
              <img width={100} src="/public/Deteils/stars.png" />
            </div>
          </div>

          <div className="flex gap-[10px] text-[18px] items-center mb-[22px]">
            <div className="w-[25px] h-[25px] rounded-[50%] flex items-center justify-center bg-[#00A44F]"><Check size={18} color="white" /></div>
            Jami mahsulotlar soni:  87 ta
          </div>

          <div className="flex gap-[10px] text-[18px] items-center mb-[22px]">
            <div className="w-[25px] h-[25px] rounded-[50%] flex items-center justify-center bg-[#00A44F]"><BriefcaseBusiness size={15} color="white" /></div>
            Sotilgan mahsulotlar soni:  625 ta
          </div>

          <div className="w-[422px] cursor-pointer mt-10 flex gap-4 items-center justify-center text-white text-[18px] h-[58px] rounded-[9px] bg-[#A020F0]">
            Buyurtma berish <Rocket />
          </div>

        </div>
      </div>

      <p className="mt-[78px] text-2xl pb-[55px]">O’xshash mahsulotlar</p>

      <div className="card3">

      </div>
    </div>
  )
}

export default Section1