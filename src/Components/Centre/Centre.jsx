import React, { useRef } from 'react'
import eror from './../../assets/Mask group (7).png';
import eror2 from './../../assets/plane 13.png';
import eror1 from './../../assets/[01].png';
import eror11 from './../../assets/[02].png';
import eror12 from './../../assets/Mask group (8).png';
import eror111 from './../../assets/[03].png';
import { useTranslation } from 'react-i18next'
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';

const Centre = () => {

    const toast = useRef(null);

    const showSuccess = () => {
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Jonatildi', life: 3000 });
    }

     const { t, i18n } = useTranslation();
    
      const handleChangeLang = (e) => {
        i18n.changeLanguage(e.target.value)
      }
    
    return (
        <div className='yes ps-28 pt-10'>
            <h1 className='text-white text-3xl'>{t("kop16")}</h1>
            <div className='pt-5 flex justify-between pe-30'>
                <div className='w-90 rounded-lg h-50 bg-[#BED1DF]'>
                    <div className='flex relative'>
                        <img className='ps-5 pt-8' src={eror} alt="" />
                        <div className='pt-8 ps-5'>
                            <img className=' h-4 ' src={eror1} alt="" />
                        </div>
                    </div>
                    <h1 className='ps-18 absolute top-445 text-black '>{t("kop17")}</h1>
                    <div className='flex justify-center '>
                        <p className='text-black pt-5 w-80 '>{t("kop18")}</p>
                    </div>
                </div>

                <div className='w-90 rounded-lg h-50 bg-[#0D2C50]'>
                    <div className='flex relative'>
                        <img className='ps-5 pt-8' src={eror2} alt="" />
                        <div className='pt-8 ps-5'>
                            <img className=' h-4 ' src={eror11} alt="" />
                        </div>
                    </div>
                    <h1 className='ps-18 absolute top-445 text-white w-80'>{t("kop19")}</h1>
                    <div className='flex justify-center '>
                        <p className='text-white pt-8 w-80 '>{t("kop20")}</p>
                    </div>
                </div>

                <div className='w-90 rounded-lg h-50 bg-[#BED1DF]'>
                    <div className='flex relative'>
                        <img className='ps-5 pt-8' src={eror12} alt="" />
                        <div className='pt-8 ps-5'>
                            <img className=' h-4 ' src={eror111} alt="" />
                        </div>
                    </div>
                    <h1 className='ps-18 absolute top-445 text-black w-80'>{t("kop21")}</h1>
                    <div className='flex justify-center '>
                        <p className='text-black pt-7 w-80 '>{t("kop22")}</p>
                    </div>
                </div>
            </div>
            <Toast className='bg-green-500 text-white ps-5 rounded-lg gap-10 pe-5 pt-1' ref={toast} />
            <div className='flex justify-center pe-30 pt-10'>
                <Button className='bg-[#AD9C69] w-40 h-10 rounded-lg transition-all duration-300 hover:text-[#45fc54]  text-white' label="Отправить заявку" severity="Отправить заявку" onClick={showSuccess} />
            </div>
        </div>
    )
}

export default Centre