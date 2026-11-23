import { ArrowRight } from "lucide-react"
import cardsService from "../../data/cards-data"
const Section3 = () => {


    return (
        <div className="px-25 mb-[105px]">
            <p className="text-3xl font-medium mb-[47px]">Bizning IT servislarimiz</p>
            <div className="grid max-w-[1400px] grid-cols-3 gap-[25px]">
                {cardsService.map(({ title, image, Icon }) => (
                    <div
                        key={image}
                        className="relative h-[300px] overflow-auto rounded-[16px] bg-white"
                    >
                        <img className="h-[220px] w-full" src={image} alt="" />

                        <div className="ml-[23px] mt-[29px] flex items-center justify-between pr-[17px]">
                            <p className="text-[20px] font-bold">{title}</p>
                            <ArrowRight color="#00A44F" />
                        </div>

                        <div className="absolute bottom-[63px] left-[35px] flex h-[37px] w-[37px] items-center justify-center rounded-[11px] border-2 border-[#00A44F] bg-[#00A44F] text-white ">
                            <Icon size={22} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Section3
