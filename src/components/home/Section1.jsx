import { Search } from "lucide-react"

const Section1 = () => {
  return (
    <div className="flex items-center pt-[75px] px-[98px]">
      <div>
        <p className="w-[806px] text-6xl font-bold">Soff.uz – raqamli xizmatlar bozori!</p>
        <p className="w-[738px] mt-4 mb-[64px]">Lorem Ipsumis simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.</p>
        <form className="mb-[38px] pl-5 pr-[10px] w-[708px] h-[65px] rounded-[7.5px] shadow-[0_0_4.17px_0_#00000026] flex items-center" action="">
          <Search color="#A1A1A1E5" />
          <input className=" ml-5 outline-none text-[20px] placeholder:text-[18px] h-[60px] text-gray-500 w-[550px]" type="text" placeholder="Izlayotgan mahsulotingizni toping..." />
          <button className="w-[100px] h-[45px] bg-[#00A44F] text-white rounded-[5px] [border:3px_solid_#00A44F] hover:bg-transparent duration-200 hover:text-[#00A44F]">izlash</button>
        </form>
        <div className="flex gap-[5.5px] items-center">
          <p>Mashhur:</p>
          <button className="px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Kurs ishlari</button>
          <button className="ml-[10px] px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Diplom ishlari </button>
          <button className="ml-[10px] px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Taqdimotlar </button>
          <button className="ml-[10px] px-[10px] py-[5.85px] rounded-[6.5px] [border:0.58px_solid_#00A44F80] hover:bg-[#00A44F] duration-200 hover:text-white">Maqolalar </button>
        </div>
      </div>
      <img src="/public/home/Right1.png" alt="" />
    </div>
  )
}

export default Section1
