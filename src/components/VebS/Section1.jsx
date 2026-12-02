import { ChevronDown } from "lucide-react"
import { useEffect, useState } from "react"


const Section1 = () => {

    const [date, Setdate] = useState()
    const [subscategory, Setsubscategory] = useState()

    useEffect(() => {
        fetch("http://localhost:8000/api/v1/categories/web-dasturlash ")
            .then((response) => response.json())
            .then((result) => Setdate(result))
            .catch((err) => console.log(err))
    }, [])

    function getslug(slug) {
        fetch(`http://localhost:8000/api/v1/categories/${slug}/subcategories`)
            .then((response) => response.json())
            .then((result) => Setsubscategory(result))
            .catch((err) => console.log(err))
    }

    return (
        <div>
            <div className="flex pt-[30px] px-25 bg-[#F5F6F7]">
                <div>
                    <div className="flex gap-[10px] py-2 px-2 overflow-x-auto scrollbar-none w-[1320px]">

                        <div className="shrink-0 w-[245px]  cursor-pointer hover:translate-y-[-2px] duration-75 mr-5 flex items-center justify-center gap-[18px] text-white 
            h-[45px] rounded-[8px] bg-[#00A44F]"><img src="/public/WorksCatalog/windows_icon.png" alt="" /> Barcha Katalog <ChevronDown className="mt-1" color="white" /></div>
                        {date?.children.map((e, i) => {
                            return (
                                <div key={i} onClick={() => { getslug(e.slug) }} className=" shrink-0 cursor-pointer hover:translate-y-[-2px] duration-75 w-[192px] relative font-medium flex items-center justify-center  pl-3 text-[15px]  h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
                                    <p>{e?.name?.slice(0, 22)} ...</p>
                                </div>
                            )
                        })}




                    </div>

                    <div className="flex  gap-[47px] mt-[31px] overflow-x-auto justify-center scrollbar-none w-[1400px]">
                        {subscategory?.map((e, i) => {
                            return (
                                <p key={i} className=" shrink-0">{e.name}</p>

                            )
                        })
                        }

                        <p className="text-[#00A44F] shrink-0 flex items-center gap-[5px] font-medium">(56) Barchasi <ChevronDown className="mt-1" size={18} color="#00A44F" /></p>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Section1
