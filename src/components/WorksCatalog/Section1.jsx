import { ChevronDown, Heart, ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react";

const Section1 = () => {

    const [parentCategory, setParentCategory] = useState()
    const [getSlug, setgetSlug] = useState()
    const [subCategory, setsubCategory] = useState([])


    useEffect(() => {
        fetch("http://localhost:8000/api/v1/categories/ilmiy-ishlar")
            .then((responce) => responce.json())
            .then((result) => setParentCategory(result))
            .catch((err) => console.log(err));
    })



    function handleClick(slug) {
        fetch(`http://localhost:8000/api/v1/categories/${slug}/subcategories`)
            .then((responce) => responce.json())
            .then((result) => setsubCategory(result))
            .catch((err) => console.log(err));
    }


    return (
        <div className="flex justify-center">
            <div className="pt-[30px] ">
                <div className="flex justify-between">

                    <div className="flex py-[5px] gap-[10px] overflow-x-auto scrollbar-none w-[1350px]">

                        <div className="shrink-0   cursor-pointer hover:translate-y-[-2px] duration-75 w-[245px] mr-5 flex items-center justify-center gap-[18px] text-white 
                             h-[45px] rounded-[8px] bg-[#00A44F]"><img src="/public/WorksCatalog/windows_icon.png" alt="" /> Barcha Katalog <ChevronDown className="mt-1" color="white" />
                        </div>

                        {parentCategory?.children?.map((e, i) => {

                            return (
                                <div onClick={() => {
                                    handleClick(e.slug)
                                }} key={i} className=" shrink-0 cursor-pointer hover:translate-y-[-2px] duration-75 w-[196px] gap-3 font-medium flex items-center justify-center h-[46px] rounded-[6px] shadow-[0px_0px_4.17px_0px_#00000040] bg-white">
                                    <p>{e?.name?.slice(0, 20)}...</p>
                                </div>
                            )
                        })}





                    </div>
                </div>

                <div className=" flex justify-center gap-[37px] mt-[31px]">
                    {subCategory.map((e, i) => {
                        return (
                            <p key={i} className="p-0.5 cursor-pointer">{e.name}</p>
                        )
                    })}

                    <p className="text-[#00A44F] flex items-center gap-[5px] font-medium">(56) Barchasi <ChevronDown className="mt-1" size={18} color="#00A44F" /></p>
                </div>


            </div>
        </div>
    )
}

export default Section1
