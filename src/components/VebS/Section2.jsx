import { Heart, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";


const Section2 = () => {

    const [data, setdata] = useState()

    useEffect(() => {
        fetch("http://localhost:8000/api/v1/categories/web-dasturlash/listings?skip=0&limit=20")
            .then((response) => response.json())
            .then((result) => setdata(result))
            .catch((err) => console.log(err))
    }, [])

    return (
        <div className="px-25 pt-12 flex gap-5 flex-wrap pb-25 bg-[#F5F6F7]">
            {data?.items.map((e, i) => {
                return (

                    <div
                        key={i}
                        className="box w-[315px] h-[400px] relative rounded-[10px] bg-white">
                        <img className="w-full h-[69%] rounded-[10px] object-cover"  src={e?.image_url} alt="maxsulot rasmi" />
                        <p className="text-[18px] px-4 mt-[11px]">{e?.short_description.slice(0, 60)}...</p>
                        <div className=" flex items-center text-2xl font-bold mt-[13px] justify-between px-[17px]">{e?.price} 000 som
                            <div onClick={(e) => { e.currentTarget.classList.toggle("bg-[#00A44F]"); e.currentTarget.classList.toggle("active"); }}
                                className="group  w-[33px] h-[33px] rounded-[50%] border-1 border-[#00A44F] flex items-center justify-center cursor-pointer">
                                <ShoppingCart size={17} strokeWidth={1.50} className="text-[#00A44F] group-[.active]:text-white group-[.active]:color-white" />
                            </div>
                        </div>
                        <div className="absolute top-3 right-[10px] w-[37px] h-[37px] rounded-4xl bg-white flex items-center justify-center">
                            <Heart onClick={(e) => { e.currentTarget.classList.toggle("fill-[#00A44F]"); }} color="#00A44F" strokeWidth={1.25} />

                        </div>
                    </div>
                )
            })}


        </div>
    )
}

export default Section2
