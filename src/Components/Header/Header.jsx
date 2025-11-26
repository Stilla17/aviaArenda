import React, { useState, useRef } from 'react'
import foto from './../../assets/telegram (1) 1.png';
import foto2 from './../../assets/telegram (2) 1.png';
import { useTranslation } from 'react-i18next'
import Maks7 from './../../assets/Vector 2.png';
import Maks8 from './../../assets/Vector 3.png';
import Maks9 from './../../assets/masculine-user 1.png';
import Maks10 from './../../assets/Group 134.png';
import Maks11 from './../../assets/Group 136.png';
import Maks12 from './../../assets/Group 138.png';
import Maks13 from './../../assets/Group 140.png';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
const Header = () => {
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
    <div className='divv max-w-[1600px] m-auto ps-20 '>
      <h1 className='text-white text-4xl pt-5 '>JETS</h1>
      <div className='flex gap-15 items-center  '>
        <ul className='text-white  flex  gap-10'>
          <li className='transition-all duration-300 hover:text-[#45fc54]'>{t("title")}</li>
          <li className='transition-all duration-300 hover:text-[#45fc54]'>{t("text")}</li>
          <li className='transition-all duration-300 hover:text-[#45fc54]'>{t("Uzb")}</li>
          <li className='transition-all duration-300 hover:text-[#45fc54]'>{t("HUj")}</li>
          <li className='transition-all duration-300 hover:text-[#45fc54]'>{t("just")}</li>
          <li className='transition-all duration-300 hover:text-[#45fc54]'>{t("kon")}</li>

        </ul>
        <div>
          <div className='flex gap-3'>
            <img src={foto} alt="" />
            <img src={foto2} alt="" />
          </div>
        </div>

        <div className='flex'>
          <div>
            <button className='bg-[#D42121] transition-all duration-300 hover:text-[#45fc54] w-45 rounded-lg h-10 text-white'>{t("rus")}</button>
            <div>
              <button className='border-2 transition-all duration-300 hover:text-[#45fc54] border-white w-45 rounded-lg h-10 text-white'>{t("zak")}</button>
            </div>
          </div>
          <select className='border-none text-white ps-5' onChange={handleChangeLang} value={i18n.language}>
            <option className='transition-all duration-300 hover:text-[#45fc54]' value="uz">uz</option>
            <option className='transition-all duration-300 hover:text-[#45fc54]' value="ru">ru</option>
            <option className='transition-all duration-300 hover:text-[#45fc54]' value="en">en</option>

          </select>
        </div>
      </div>
      <div>
        <h1 className='text-white transition-all duration-300 hover:text-[#45fc54] text-4xl ps-130 pt-30'>{t("com")}</h1>
      </div>
      <div className='pt-20'>
        <div className='bg-[#EFEFEF] w-350 rounded-3xl h-40 '>
          <div className='flex pt-15  '>
            <div className='ps-15'>
              <input type="text" placeholder='Откуда*' className=' transition-all duration-300 hover:text-[#45fc54] bg-[#BED1DF4D] border-nane text-black  ps-3  w-60 h-13 rounded-2xl' />
            </div>
            <div className='pt-5 ps-5'>
              <img className='transition-all duration-300 hover:text-[#45fc54]' src={Maks7} alt="" />
              <img className='transition-all duration-300 hover:text-[#45fc54]' src={Maks8} alt="" />
            </div>

            <div className='ps-5'>
              <input type="text" placeholder='Куда*' className='transition-all duration-300 hover:text-[#45fc54] bg-[#BED1DF4D] text-black  ps-3 border-nane w-60 h-13 rounded-2xl' />
            </div>

            <div className='ps-5  '>
              <label className=" bg-[#BED1DF4D] transition-all duration-300 hover:text-[#45fc54] h-13.5 border-black input text-black w-60  rounded-2xl " >
                <span className="label">Publish date</span>
                <input type="date" />
              </label>
            </div>
            <div className='pt-3'>
              <img className='ps-3 h-9' src={Maks9} alt="" />
            </div>
            <div className='flex gap-5 items-center ps-3'>
              <button onClick={() => setCounter(prev => prev + 1)} className='text-black text-2xl transition-all duration-300 hover:text-[#45fc54]'>+</button>
              <span className='text-black transition-all duration-300 hover:text-[#45fc54] text-2xl'>{counter}</span>
              <button onClick={() => setCounter(prev => prev <= 0 ? prev : prev - 1)} className='text-black text-2xl transition-all duration-300 hover:text-[#45fc54]'>-</button>
            </div>
            <div className='ps-3 pt-2'>
              <Toast className='bg-green-500 text-white ps-5 rounded-lg gap-10 pe-5 pt-1' ref={toast} />
              <Button className='bg-[#AD9C69] transition-all duration-300 hover:text-[#45fc54]  w-40 h-10 rounded-lg text-white' label="Отправить заявку" severity="Отправить заявку" onClick={showSuccess} />
            </div>

          </div>
          <div className='flex ps-15 pt-3'>
            <input type="checkbox" defaultChecked className=" checkbox border-3 border-black text-black" />
            <h1 className='text-black ps-3 transition-all duration-300 hover:text-[#45fc54]  '>{t("kop10")}</h1>
            <div className='ps-3'>
              <input type="checkbox" defaultChecked className=" checkbox border-3 border-black text-black" />
            </div>
            <h1 className='text-black ps-3 transition-all duration-300 hover:text-[#45fc54]  '>{t("kop11")}</h1>

          </div>
        </div>
      </div>
      <div className='pt-5'>
        <div className='bg-[#EFEFEF] w-350 rounded-3xl  h-30'>
          <div className='flex '>
            <div className='flex gap-2 items-center text-black ps-5 pt-6'>
              <img src={Maks10} alt="" />
              <div className='w-90'>
                <h1 className='text-2xl transition-all duration-300 hover:text-[#45fc54]  '>{t("da")}</h1>

              </div>
            </div>
            <div className='flex gap-2 items-center text-black pt-6'>
              <img src={Maks11} alt="" />
              <h1 className='text-2xl transition-all duration-300 hover:text-[#45fc54]  '>{t("da1")}</h1>
            </div>
            <div className='flex gap-2 items-center text-black pt-6'>
              <img src={Maks12} alt="" />
              <h1 className='text-2xl transition-all duration-300 hover:text-[#45fc54] '>{t("da2")}</h1>
            </div>
            <div className='flex gap-2 items-center text-black pt-6'>
              <img src={Maks13} alt="" />
              <h1 className='text-2xl transition-all duration-300 hover:text-[#45fc54] '>{t("da3")}</h1>
            </div>
          </div>
        </div>
      </div>
    </div>


  )
}

export default Header;
