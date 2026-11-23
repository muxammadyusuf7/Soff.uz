import { Heart, ShoppingCart } from "lucide-react"


const Section2 = () => {
    return (
        <div className="cards flex gap-4 mt-[55px] pb-[140px] px-25">

            <div className="card flex flex-col px-[22px] pt-[10px] w-[266px] h-[319px] rounded-[12px] bg-white relative">
                <Heart onClick={(e) => { e.currentTarget.classList.toggle("fill-[#00A44F]"); }} className=" top-[22px] right-[26px] absolute" color="#00A44F" strokeWidth={2.25} />
                <img className="self-center" width={132} src="/public/WorksCatalog/s1_product1.jpg" alt="" />
                <p className="absolute bottom-[71px]" >Sun'iy intellekt va neyron <br />tarmoqlari</p>
                <p className=" absolute bottom-[25px] font-bold mt-[23px] ">5 900 so'm</p>
                <div
                    onClick={(e) => {
                        e.currentTarget.classList.toggle("bg-[#00A44F]");
                        e.currentTarget.classList.toggle("active");
                    }}
                    className="group bottom-[18px] right-[20px] absolute w-[33px] h-[33px] rounded-[50%] border-2 border-[#00A44F] flex items-center justify-center cursor-pointer">
                    <ShoppingCart
                        size={17}
                        className="text-[#00A44F] group-[.active]:text-white group-[.active]:color-white"
                    />
                </div>
            </div>


            <div className="card flex flex-col px-[22px] pt-[10px] w-[266px] h-[319px] rounded-[12px] bg-white relative">
                <Heart onClick={(e) => { e.currentTarget.classList.toggle("fill-[#00A44F]"); }} className=" top-[22px] right-[26px] absolute" color="#00A44F" strokeWidth={2.25} />
                <img className="self-center mt-12" width={132} src="/public/WorksCatalog/s1_product2.jpg" alt="" />
                <p className="absolute bottom-[95px]">Taqdimot</p>
                <p className="font-bold absolute bottom-[22px]">Bepul</p>
                <div
                    onClick={(e) => {
                        e.currentTarget.classList.toggle("bg-[#00A44F]");
                        e.currentTarget.classList.toggle("active");
                    }}
                    className="group bottom-[18px] right-[20px] absolute w-[33px] h-[33px] rounded-[50%] border-2 border-[#00A44F] flex items-center justify-center cursor-pointer">
                    <ShoppingCart
                        size={17}
                        className="text-[#00A44F] group-[.active]:text-white group-[.active]:color-white"
                    />
                </div>
            </div>

            <div className="card flex flex-col px-[22px] pt-[10px] w-[266px] h-[319px] rounded-[12px] bg-white relative">
                <Heart onClick={(e) => { e.currentTarget.classList.toggle("fill-[#00A44F]"); }} className=" top-[22px] right-[26px] absolute" color="#00A44F" strokeWidth={2.25} />
                <img className="self-center mt-[58px]" width={132} src="/public/WorksCatalog/s1_product3.jpg" alt="" />
                <p className="absolute bottom-[71px]">Sun’iy intellekt va neyron tarmoqlari</p>
                <p className="font-bold  absolute bottom-[25px] ">10 000 so’m</p>
                <div
                    onClick={(e) => {
                        e.currentTarget.classList.toggle("bg-[#00A44F]");
                        e.currentTarget.classList.toggle("active");
                    }}
                    className="group bottom-[18px] right-[20px] absolute w-[33px] h-[33px] rounded-[50%] border-2 border-[#00A44F] flex items-center justify-center cursor-pointer">
                    <ShoppingCart
                        size={17}
                        className="text-[#00A44F] group-[.active]:text-white group-[.active]:color-white"
                    />
                </div>
            </div>


            <div className="card flex flex-col px-[22px] pt-[10px] w-[266px] h-[319px] rounded-[12px] bg-white relative">
                <Heart onClick={(e) => { e.currentTarget.classList.toggle("fill-[#00A44F]"); }} className=" top-[22px] right-[26px] absolute" color="#00A44F" strokeWidth={2.25} />
                <img className="self-center" width={132} src="/public/WorksCatalog/s1_product4.jpg" alt="" />
                <p className="absolute bottom-[71px]">Sun’iy intellekt va neyron tarmoqlari</p>
                <p className="font-bold  absolute bottom-[25px] ">5 900 so’m</p>
                <div
                    onClick={(e) => {
                        e.currentTarget.classList.toggle("bg-[#00A44F]");
                        e.currentTarget.classList.toggle("active");
                    }}
                    className="group bottom-[18px] right-[20px] absolute w-[33px] h-[33px] rounded-[50%] border-2 border-[#00A44F] flex items-center justify-center cursor-pointer">
                    <ShoppingCart
                        size={17}
                        className="text-[#00A44F] group-[.active]:text-white group-[.active]:color-white"
                    />
                </div>
            </div>


            <div className="card flex flex-col px-[22px] pt-[10px] w-[266px] h-[319px] rounded-[12px] bg-white relative">
                <Heart onClick={(e) => { e.currentTarget.classList.toggle("fill-[#00A44F]"); }} className=" top-[22px] right-[26px] absolute" color="#00A44F" strokeWidth={2.25} />
                <img className="self-center" width={132} src="/public/WorksCatalog/s1_product1.jpg" alt="" />
                <p className="absolute bottom-[71px] text-[16px]">Lorem Ipsum is simply dummy text of the printing  typeset...</p>
                <p className="font-bold  absolute bottom-[25px] ">Bepul</p>
                <div
                    onClick={(e) => {
                        e.currentTarget.classList.toggle("bg-[#00A44F]");
                        e.currentTarget.classList.toggle("active");
                    }}
                    className="group bottom-[18px] right-[20px] absolute w-[33px] h-[33px] rounded-[50%] border-2 border-[#00A44F] flex items-center justify-center cursor-pointer">
                    <ShoppingCart
                        size={17}
                        className="text-[#00A44F] group-[.active]:text-white group-[.active]:color-white"
                    />
                </div>
            </div>



        </div>
    )
}

export default Section2
