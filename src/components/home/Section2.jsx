import { Link } from "react-router-dom"

const Section2 = () => {
    return (
        <div className='mt-10  px-[98px] mb-25'>
            <p className='text-4xl font-medium  mb-11.5'>Bizning Xizmatlar Katalogimiz!</p>
            <div className='flex gap-[33px]  '>

                <Link to="WorksCatalog" className="1 relative w-[401px] h-[268px] rounded-2xl  [background-image:linear-gradient(#0009,#0009),url('/public/home/s2_bg1.png')]  bg-cover bg-center">
                    <p className=' pt-[30px] pl-[26px] text-white text-3xl font-bold'>Ilmiy Ishlar</p>
                    <div className='absolute flex items-center justify-center left-[27px] bottom-[23px] w-[157px] h-[45px] bg-[#00A44F]
                     text-white font-medium rounded-[10px] hover:translate-y-[-2px] duration-200'>Ko'rib chiqish</div>
                </Link>

                <Link to="3DCatalog" className="2 relative w-[401px] h-[268px] rounded-2xl [background-image:linear-gradient(#0009,#0009),url('/public/home/s2_bg2.png')] bg-cover bg-center">
                    <p className=' pt-[30px] pl-[26px] text-white text-3xl w-[300px] font-bold'>3D moddellar va Interier dizaynlar</p>
                    <div className='absolute left-[27px] flex items-center justify-center bottom-[23px] w-[157px] h-[45px] bg-[#00A44F]
                     hover:translate-y-[-2px] duration-200  text-white font-medium rounded-[10px]'>Ko'rib chiqish</div>

                </Link>

                <Link to="DizaynSH" className="3 relative  w-[531px] h-[268px] rounded-2xl [background-image:linear-gradient(#0009,#0009),url('/public/home/s2_bg3.png')] bg-cover bg-center">
                    <p className=' pt-[30px] pl-[26px] text-white text-3xl font-bold'>Dizayn Shablonlari</p>
                    <button className='absolute left-[27px] bottom-[23px] w-[157px] h-[45px] bg-[#00A44F] 
                     hover:translate-y-[-2px] duration-200 text-white font-medium rounded-[10px]'>Ko'rib chiqish</button>
                </Link>
            </div>

            <div className='flex gap-[33px] mt-[33px]'>

                <Link to="VebS" className="5 relative  w-[531px] h-[268px] rounded-2xl [background-image:linear-gradient(#0009,#0009),url('/public/home/s2_bg4.jpg')] bg-cover bg-center">
                    <p className=' pt-[30px] pl-[26px] text-white text-3xl font-bold'>Veb Saytlar</p>
                    <button className='absolute left-[27px] bottom-[23px] w-[157px] h-[45px] bg-[#00A44F] 
                     hover:translate-y-[-2px] duration-200 text-white font-medium rounded-[10px]'>Ko'rib chiqish</button>
                </Link>

                <Link to="Shablon" className="6 relative w-[401px] h-[268px] rounded-2xl [background-image:linear-gradient(#0009,#0009),url('/public/home/s2_bg1.png')] bg-cover bg-center">
                    <p className=' pt-[30px] pl-[26px] text-white text-3xl font-bold'>Tayyor shablonlar</p>
                    <button className='absolute left-[27px] bottom-[23px] w-[157px] h-[45px] bg-[#00A44F] 
                     hover:translate-y-[-2px] duration-200 text-white font-medium rounded-[10px]'>Ko'rib chiqish</button>
                </Link>

                <Link to="Video_lesson" className="6 relative w-[401px] h-[268px] rounded-2xl [background-image:linear-gradient(#0009,#0009),url('/public/home/s2_bg5.png')] bg-cover bg-center">
                    <p className=' pt-[30px] pl-[26px] text-white text-3xl font-bold'>Video darsliklar</p>
                    <button className='absolute left-[27px] bottom-[23px] w-[157px] h-[45px] bg-[#00A44F] 
                     hover:translate-y-[-2px] duration-200 text-white font-medium rounded-[10px]'>Ko'rib chiqish</button>
                </Link>
            </div>
        </div>
    )
}

export default Section2
