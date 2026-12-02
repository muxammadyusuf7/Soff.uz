import { Fullscreen, Heart, ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react";


const Section2 = () => {

    const [data, setdata] = useState()

    useEffect(() => {
        fetch("http://localhost:8000/api/v1/categories/ilmiy-ishlar/listings?limit=20")
            .then((response) => response.json())
            .then((result) => setdata(result))
            .catch((err) => console.log(err))
    }, [])

    return (
        <div className="flex justify-center">
            <div className="cards w-full flex flex-wrap justify-center gap-4 mt-[55px] pb-[140px] px-25 gap-y-[34px]">
                {data?.items.map((e, i) => {
                    return (
                        <div
                            key={i}
                            className="card flex flex-col px-[22px] pt-[10px] w-[251px] h-[319px] rounded-[12px] bg-white relative">
                            <Heart onClick={(e) => { e.currentTarget.classList.toggle("fill-[#00A44F]"); }} className=" top-[22px] right-[26px] absolute" color="#00A44F" fill="white" strokeWidth={2.25} />
                            <div className="w-full flex items-center justify-center h-[60%]">
                                <img src={e?.image_url} alt="mahsulot rasmi" />
                            </div>
                            <p className="" >{e.short_description.slice(0, 75)}</p>
                            <p className=" mt-3 font-bold ">{e.price} 000 som</p>
                            <div
                                onClick={(e) => {
                                    e.currentTarget.classList.toggle("bg-[#00A44F]");
                                    e.currentTarget.classList.toggle("active");
                                }}
                                className="group bottom-[11px] right-[20px] absolute w-[33px] h-[33px] rounded-[50%] border-2 border-[#00A44F] flex items-center justify-center cursor-pointer">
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
