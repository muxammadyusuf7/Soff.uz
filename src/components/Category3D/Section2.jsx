import { Heart, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import imagesData from "../../data/cards-data2";

const Section2 = () => {
    return (
        <div className="flex justify-center">
            <div className="mt-[57px] flex flex-wrap justify-center gap-5 px-15 pb-30">
                {imagesData.map(({ id, image, price }) => {
                    return (
                        <div
                            key={id}
                            style={{ backgroundImage: `url(${image})`, backgroundSize: "101% 85%" }}
                            className="1 relative bg-no-repeat w-[453px] h-[329px] rounded-[6px] shadow-[0px_0px_10px_0px_#00000066]">
                            <Link to="/Deteil"><div className="absolute w-full h-[85%]"></div></Link>
                            <div className=" flex gap-2 pt-[6px] px-[13px]">
                                <p className="px-[9px] font-medium bg-white rounded-[28px] py-[2]">stl</p>
                                <p className="px-[9px] font-medium bg-white rounded-[28px] py-[2]">ztl</p>
                                <p className="px-[9px] font-medium bg-white rounded-[28px] py-[2]">obj</p>
                                <p className="px-[9px] font-medium bg-white rounded-[28px] py-[2]">blend</p>
                                <p className="px-[9px] font-medium bg-white ml-24 rounded-[28px] py-[2]">{price}</p>
                            </div>
                            <p className="absolute bottom-[10px] left-[13px] text-[22px] tracking-wide font-medium">Soldier character</p>
                            <div className="flex items-center gap-3 absolute bottom-2 right-3">

                                <Heart onClick={(e) => { e.currentTarget.classList.toggle("fill-[#00A44F]"); }} className="" color="#00A44F" strokeWidth={1.25} />

                                <div onClick={(e) => { e.currentTarget.classList.toggle("bg-[#00A44F]"); e.currentTarget.classList.toggle("active"); }}
                                    className="group  w-[33px] h-[33px] rounded-[50%] border-1 border-[#00A44F] flex items-center justify-center cursor-pointer">
                                    <ShoppingCart size={17} strokeWidth={1.50} className="text-[#00A44F] group-[.active]:text-white group-[.active]:color-white" />
                                </div>
                            </div>
                        </div>
                    )
                })}

            </div>
        </div>
    )
}

export default Section2
