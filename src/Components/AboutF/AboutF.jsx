import React from 'react'
import aha from './../../assets/location 1.png';
import aha1 from './../../assets/telegram (2) 1.png';
import aha2 from './../../assets/mail (1) 1.png';
import aha3 from './../../assets/clock 1.png';
import insta from './../../assets/instagram (1) 1.png';
import insta2 from './../../assets/instagram (2) 1.png';
import insta3 from './../../assets/telegram (3) 1.png';
import insta4 from './../../assets/Rectangle 46.png';
import { useTranslation } from 'react-i18next'
const AboutF = () => {

    const { t, i18n } = useTranslation();

    const handleChangeLang = (e) => {
        i18n.changeLanguage(e.target.value)
    }   
    return (
        <div className=''>
            <div className='div1 ps-30 pt-20 flex justify-center gap-30 '>
                <div>
                    <h1 className='text-3xl text-white pt-3 transition-all duration-300 hover:text-[#45fc54] '>{t("kop13")}</h1>
                    <div className='flex gap-3 pt-6'>
                        <img src={aha} alt="" />
                        <h1 className='text-white transition-all duration-300 hover:text-[#45fc54] '>{t("kop14")}</h1>
                    </div>
                    <div className='flex gap-3 pt-6'>
                        <img src={aha1} alt="" />
                        <h1 className='text-white transition-all duration-300 hover:text-[#45fc54] '>+7 (495) 369-97-68</h1>
                    </div>
                    <div className='flex gap-3 pt-6'>
                        <img src={aha2} alt="" />
                        <h1 className='text-white transition-all duration-300 hover:text-[#45fc54] '>Info@ajetscharter.ru</h1>
                    </div>
                    <div className='flex gap-3 pt-6'>
                        <img src={aha3} alt="" />
                        <h1 className='text-white transition-all duration-300 hover:text-[#45fc54] '>{t("kop15")}</h1>
                    </div>
                    <div className='flex gap-10 pt-6'>
                        <img src={insta} alt="" />
                        <img src={insta2} alt="" />
                        <img src={insta3} alt="" />

                    </div>
                </div>
                <div>
                    <img src={insta4} alt="" />
                </div>
            </div>

        </div>
    )
}

export default AboutF