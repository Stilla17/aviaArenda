import React, { useState, useRef } from 'react'
import daa from './../../assets/company03 1 (1).png';
import Maks7 from './../../assets/Vector 2 (1).png';
import Maks8 from './../../assets/Vector 3 (1).png';
import Maks9 from './../../assets/Mask group (6).png';
import { useTranslation } from 'react-i18next'
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';

const About = () => {
    const [open, setOpen] = useState(false)
    const [counter, setCounter] = useState(0)

    const hundleChangeName = () => {
        setOpen(!open)
    }

    const { t, i18n } = useTranslation();

    const handleChangeLang = (e) => {
        i18n.changeLanguage(e.target.value)
    }

    const toast = useRef(null);

    const showSuccess = () => {
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'Jonatildi', life: 3000 });
    }

    return (
        <div className='bg-[#021A30]'>
            <div className='flex  justify-center p-10 gap-30'>
                <div>
                    <h1 className='text-white text-3xl ps-5 pt-10 transition-all duration-300 hover:text-[#45fc54] '>{t("kop13")}</h1>
                    <p className='text-white w-200 ps-5 pt-3 transition-all duration-300 hover:text-[#45fc54] '>{t("kop12")}</p>
                    <h1 className='text-[#AD9C69] ps-5 pt-3 transition-all duration-300 hover:text-[#45fc54] '>+{t("kop14")}</h1>
                </div>
                <div>
                    <img src={daa} alt="" />
                </div>

            </div>
            <div className='flex justify-center'>
                <div className='bg-gray-500 w-350 rounded-3xl h-40 '>
                    <div className='flex pt-15  '>
                        <div className='ps-15'>
                            <input type="text" placeholder='Откуда*' className='bg-white transition-all duration-300 hover:text-[#45fc54]  text-black  ps-3 border-nane w-60 h-13 rounded-2xl' />
                        </div>
                        <div className='pt-5 ps-5'>
                            <img className='' src={Maks7} alt="" />
                            <img className='' src={Maks8} alt="" />
                        </div>

                        <div className='ps-5'>
                            <input type="text" placeholder='Куда*' className='bg-white transition-all duration-300 hover:text-[#45fc54]  text-black  ps-3 border-nane w-60 h-13 rounded-2xl' />
                        </div>

                        <div className='ps-5  '>
                            <label className=" bg-white h-13.5 transition-all duration-300 hover:text-[#45fc54]     input text-black w-60  rounded-2xl " >
                                <span className="label">Publish date</span>
                                <input type="date" />
                            </label>
                        </div>
                        <div className='pt-3'>
                            <img className='ps-3 h-9' src={Maks9} alt="" />
                        </div>
                        <div className='flex gap-5 items-center ps-3'>
                            <button onClick={() => setCounter(prev => prev <= 0 ? prev : prev - 1)} className='text-white transition-all duration-300 hover:text-[#45fc54]  text-2xl'>-</button>
                            <span className='text-white transition-all duration-300 hover:text-[#45fc54]  text-2xl'>{counter}</span>
                            <button onClick={() => setCounter(prev => prev + 1)} className='text-white transition-all duration-300 hover:text-[#45fc54]  text-2xl'>+</button>
                        </div>
                        <div className='ps-3 pt-2'>
                            <Toast className='bg-green-500 text-white ps-5 rounded-lg gap-10 pe-5 pt-1' ref={toast} />
                            <Button className='bg-[#AD9C69] w-40 h-10 rounded-lg transition-all duration-300 hover:text-[#45fc54]  text-white' label="Отправить заявку" severity="Отправить заявку" onClick={showSuccess} />
                            {/* <button className=' bg-[#AD9C69] w-40 rounded-lg h-10 text-white'>{t("ex")}</button> */}
                        </div>

                    </div>
                    <div className='flex ps-110 pt-3'>
                        <input type="checkbox" defaultChecked className="checkbox border-3 border-black text-black" />
                        <h1 className=' ps-3 text-white transition-all duration-300 hover:text-[#45fc54] '>{t("kop10")}</h1>


                    </div>
                </div>
            </div>
        </div>
    )
}

export default About