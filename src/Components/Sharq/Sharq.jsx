import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import nima from './../../assets/Mask group (9).png';
import nima1 from './../../assets/Mask group (10).png';
import nima2 from './../../assets/Mask group (11).png';
import nima3 from './../../assets/Mask group (14).png';
import nima4 from './../../assets/Mask group (12).png';
import nima5 from './../../assets/Mask group (13).png';
const Sharq = () => {

    const toast = useRef(null);

    const showSuccess = () => {
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Jonatildi', life: 3000 });
    }

     const { t, i18n } = useTranslation();
    
      const handleChangeLang = (e) => {
        i18n.changeLanguage(e.target.value)
      }
    return (
        <div className='dade flex justify-between pe-20 ps-20 pt-20  '>
            <div>
                <h1 className='text-black text-3xl'>{t("kop23")}</h1>
                <p className='w-150 pt-5 text-black'>{t("kop24")}</p>
                <p className='text-[#AD9C69] pt-3'>+ {t("kop25")}</p>
                <Toast className='bg-green-500 text-white ps-5 rounded-lg gap-10 pe-5 pt-1' ref={toast} />
                <div className=' pe-30 pt-10'>
                    <Button className='bg-[#AD9C69] w-40 h-10 rounded-lg transition-all duration-300 hover:text-[#45fc54]  text-white' label="Отправить заявку" severity="Отправить заявку" onClick={showSuccess} />
                </div>
            </div>
            <div className='flex gap-10 pt-5'>
                <div className=''>
                    <div className='flex gap-3 pt-3 items-center '>
                        <img src={nima} alt="" />
                        <h1 className='text-black'>{t("kop26")}</h1>
                    </div>

                    <div className='flex gap-3 pt-3 items-center'>
                        <img src={nima1} alt="" />
                        <h1 className='text-black'>{t("kop27")}</h1>
                    </div>

                    <div className='flex gap-3 pt-3 items-center'>
                        <img src={nima2} alt="" />
                        <h1 className='text-black'>{t("kop28")}</h1>
                    </div>
                </div>

                <div>
                    <div className='flex gap-3 pt-3 items-center'>
                        <img src={nima3} alt="" />
                        <h1 className='text-black'>{t("kop29")}</h1>
                    </div>

                    <div className='flex gap-3 pt-5 items-center'>
                        <img src={nima4} alt="" />
                        <h1 className='text-black'>{t("kop30")}</h1>
                    </div>

                    <div className='flex gap-3 pt-4 items-center'>
                        <img src={nima5} alt="" />
                        <h1 className='text-black'>{t("kop31")}</h1>

                    </div>

                </div>
            </div>
        </div>
    )
}

export default Sharq