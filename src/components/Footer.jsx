import { Link } from "react-router-dom"

const Footer = () => {
    return (
        <div className="bg-white h-[385px] flex justify-center">
            <div>
                <div className=" pt-[47px] flex pl-15 h-[340px] border-b-[0.83px] border-b-[#00A44F]">
                    <div className="1">
                    <Link to="/"><img width={190} src="/public/logo.png" alt="" /></Link>
                        <p className="text-2xl font-bold mt-[35px]">Raqamli  xizmatlar bozori</p>
                    </div>

                    <ul className="ml-[110px] flex flex-col gap-4 text-[#312F30]">
                        <li className="text-[#312F30] font-bold text-[18px]">Kompaniya</li>
                        <li>Biz haqimizda</li>
                        <li>Soff Study</li>
                        <li>Soff CRM</li>
                        <li>Soff HUB</li>
                        <li>Soff Birja</li>
                    </ul>

                    <ul className="ml-[100px] flex flex-col gap-4 text-[#312F30]">
                        <li className="text-[#312F30] font-bold text-[18px]">Xizmatlar katalogi</li>
                        <a href="WorksCatalog">Ilmiy ishlar</a>
                        <a href="3DCatalog">3D modellar</a>
                        <a href="DizaynSH">Dizayn shablonlari</a>
                        <a href="VebS">Veb saytlar</a>
                        <a href="Video_lesson">Video</a>
                    </ul>

                    <ul className="ml-[80px] flex flex-col gap-4 text-[#312F30]">
                        <li className="text-[#312F30] font-bold text-[18px]">Ijtimoiy tarmoqlarimiz</li>
                        <a href="https://www.youtube.com/@soffuz" className="flex gap-[10px]"><img src="/public/home/s6_icon1.png" />@soffuz</a>
                        <a href="https://telegram.me/soff_uz" className="flex gap-[10px]"><img src="/public/home/s6_icon2.png" />t.me/soff_uz</a>
                        <a href="https://www.instagram.com/soff_uz_/" className="flex gap-[10px]"><img src="/public/home/s6_icon3.png" />soffuz_</a>
                        <a href="https://soff.uz/product/informatika-va-at-github" className="flex gap-[10px]"><img src="/public/home/s6_icon4.png" />Soff Hub</a>
                    </ul>


                    <ul className="w-[200px] ml-[80px] flex flex-col gap-4 text-[#312F30]">
                        <li className="text-[#312F30] font-bold text-[18px]">Biz bilan bog'lanish</li>
                        <li className="flex gap-[10px]"><img src="/public/home/s6_icon5.png" />+998 (91) 008 67 89</li>
                        <li className="flex gap-[10px]"><img src="/public/home/s6_icon6.png" />@soffuz_support</li>
                        <li className="flex gap-[10px]"><img src="/public/home/s6_icon7.png" />soffuz@gmail.com</li>
                    </ul>
                </div>
                <div className=" w-full h-[44px] flex items-center pl-25">
                    <p>© Soff.uz 2025</p>
                    <p className="ml-70">Eng ko’p beriladiga savollar</p>
                    <p className="ml-25">Maxfiylik siyosati</p>
                    <p className="ml-21">Oferta</p>
                    <p className="ml-20 flex items-center"><img src="/public/home/MapPin.png" alt="" />8/1 Bunyodkor Avenue, Toshkent shahri</p>
                </div>
            </div>
        </div>
    )
}

export default Footer
