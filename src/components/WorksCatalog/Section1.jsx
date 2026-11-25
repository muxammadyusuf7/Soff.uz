import { ChevronDown, Heart, ShoppingCart } from "lucide-react"
import { Link } from "react-router-dom"

const Section1 = () => {
    return (
        <div className="flex justify-center">
            <div className="pt-[30px] px-25">
                <div className="flex justify-between">
                    <div className="flex gap-[10px] overflow-x-auto scrollbar-none w-[1350px]">
                        <div className="shrink-0 w-[245px] mr-5 flex items-center justify-center gap-[18px] text-white 
                     h-[45px] rounded-[8px] bg-[#00A44F]"><img src="/public/WorksCatalog/windows_icon.png" alt="" /> Barcha Katalog <ChevronDown className="mt-1" color="white" /></div>

                        <div className=" shrink-0 w-[196px] gap-3 font-medium flex items-center justify-center h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
                            <p>Audio materiallar</p>
                            <img width={25} src="/public/WorksCatalog/Audio_icon.png" alt="" />
                        </div>

                        <div className=" shrink-0 w-[196px] gap-3 font-medium flex items-center justify-center h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
                            <p>Biznes rejalar</p>
                            <img width={25} src="/public/WorksCatalog/busines_icon.png" alt="" />
                        </div>

                        <div className=" shrink-0 w-[196px] gap-3 font-medium flex items-center justify-center h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
                            <p>Video materiallar</p>
                            <img width={25} src="/public/WorksCatalog/vedio_icon.png" alt="" />
                        </div>

                        <div className=" shrink-0 w-[196px] gap-3 font-medium flex items-center justify-center h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
                            <p>Taqdimotlar</p>
                            <img width={25} src="/public/WorksCatalog/teach_icon.jpg" alt="" />
                        </div>

                        <div className=" shrink-0 w-[196px] gap-3 font-medium flex items-center justify-center h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
                            <p>Tayyor shablon</p>
                            <img width={25} src="/public/WorksCatalog/zip_icon.jpg" alt="" />
                        </div>

                        <div className=" shrink-0 w-[196px] gap-3 font-medium flex items-center justify-center h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
                            <p>Diplom ishlari</p>
                            <img width={25} src="/public/WorksCatalog/diplom_icon.jpg" alt="" />
                        </div>
                    </div>
                </div>

                <div className="flex justify-center gap-[37px] mt-[31px]">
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
        </div>
    )
}

export default Section1
