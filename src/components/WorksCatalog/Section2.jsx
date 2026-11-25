import { Heart, ShoppingCart } from "lucide-react"
import productsData from "../../data/cards-data1";


const Section2 = () => {
    return (
        <div className="flex justify-center">
            <div className="cards flex flex-wrap justify-center gap-4 mt-[55px] pb-[140px] px-25 gap-y-[34px] max-w-auto">
                {productsData.map(({ id, image, title, price }) => {
                    return (
                        <div
                            key={id}
                            className="card flex flex-col px-[22px] pt-[10px] w-[251px] h-[319px] rounded-[12px] bg-white relative">
                            <Heart onClick={(e) => { e.currentTarget.classList.toggle("fill-[#00A44F]"); }} className=" top-[22px] right-[26px] absolute" color="#00A44F" strokeWidth={2.25} />
                            <div className="w-full flex items-center justify-center h-[60%]">
                                <img className="self-center" width={132} src={image} alt="" />
                            </div>
                            <p className="absolute bottom-[71px]" >{title}</p>
                            <p className=" absolute bottom-[25px] font-bold mt-[23px] ">{price}</p>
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
                    )
                })}


            </div>
        </div>
    )
}

export default Section2
