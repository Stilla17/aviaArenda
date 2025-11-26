import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import fly from "./assets/flying-airplane 5.svg"
import clone from './assets/clone.svg'
import plane from './assets/plane.svg'
import group from './assets/group.svg'
import { Lasts } from './Components/Lasts/Lasts'
import { Boxsiz } from './Components/Boxsiz/Boxsiz'
import { Shadow } from './Components/Shadow/Shadow'

const App = () => {
  const { t, i18n } = useTranslation()

  const handleChangeLang = (e) => {
    i18n.changeLanguage(e.target.value)
  }

  return (
    <div className='bg-blue-500 text-white '>
      <div className='max-w-[1200px] mx-auto'>
        <h1 className='text-[36px]'>
          Ближайшие <span className='text-orange-500'>рейсы</span>
        </h1>

        <div className='flex gap-5'>
          <p className='text-[#AD9C69]'>Empty Legs</p>
          <p className='text-[#AD9C69]'>Аренда самолёта</p>
        </div>

        <div className='flex my-7 justify-between flex-wrap'>
          <div className='w-[585px] flex text-center justify-between py-4 px-6 rounded-2xl mb-4'
            style={{
              background: "linear-gradient(270deg, #002444 29.77%, #377EBF 53.32%, #002444 79.3%)"
            }}>
            <span>12<br />апр</span>
            <span>Москва<br />DME</span>
            <img src={fly} alt="fly" />
            <span>Ницца <br />NCE</span>
            <span>от <br />€ 6 700 </span>
          </div>

          <div className='w-[585px] flex text-center justify-between py-4 px-6 rounded-2xl mb-4'
            style={{
              background: "linear-gradient(270deg, #002444 29.77%, #377EBF 53.32%, #002444 79.3%)"
            }}>
            <span>12<br />апр</span>
            <span>Москва<br />DME</span>
            <img src={fly} alt="fly" />
            <span>Ницца <br />NCE</span>
            <span>от <br />€ 6 700 </span>
          </div>
          <div className='w-[585px] flex text-center justify-between py-4 px-6 rounded-2xl mb-4'
            style={{
              background: "linear-gradient(270deg, #002444 29.77%, #377EBF 53.32%, #002444 79.3%)"
            }}>
            <span>12<br />апр</span>
            <span>Москва<br />DME</span>
            <img src={fly} alt="fly" />
            <span>Ницца <br />NCE</span>
            <span>от <br />€ 6 700 </span>
          </div>
          <div className='w-[585px] flex text-center justify-between py-4 px-6 rounded-2xl mb-4'
            style={{
              background: "linear-gradient(270deg, #002444 29.77%, #377EBF 53.32%, #002444 79.3%)"
            }}>
            <span>12<br />апр</span>
            <span>Москва<br />DME</span>
            <img src={fly} alt="fly" />
            <span>Ницца <br />NCE</span>
            <span>от <br />€ 6 700 </span>
          </div>
          <div className='w-[585px] flex text-center justify-between py-4 px-6 rounded-2xl mb-4'
            style={{
              background: "linear-gradient(270deg, #002444 29.77%, #377EBF 53.32%, #002444 79.3%)"
            }}>
            <span>12<br />апр</span>
            <span>Москва<br />DME</span>
            <img src={fly} alt="fly" />
            <span>Ницца <br />NCE</span>
            <span>от <br />€ 6 700 </span>
          </div>
          <div className='w-[585px] flex text-center justify-between py-4 px-6 rounded-2xl mb-4'
            style={{
              background: "linear-gradient(270deg, #002444 29.77%, #377EBF 53.32%, #002444 79.3%)"
            }}>
            <span>12<br />апр</span>
            <span>Москва<br />DME</span>
            <img src={fly} alt="fly" />
            <span>Ницца <br />NCE</span>
            <span>от <br />€ 6 700 </span>
          </div>
          <div className='w-[585px] flex text-center justify-between py-4 px-6 rounded-2xl mb-4'
            style={{
              background: "linear-gradient(270deg, #002444 29.77%, #377EBF 53.32%, #002444 79.3%)"
            }}>
            <span>12<br />апр</span>
            <span>Москва<br />DME</span>
            <img src={fly} alt="fly" />
            <span>Ницца <br />NCE</span>
            <span>от <br />€ 6 700 </span>
          </div>
          <div className='w-[585px] flex text-center justify-between py-4 px-6 rounded-2xl mb-4'
            style={{
              background: "linear-gradient(270deg, #002444 29.77%, #377EBF 53.32%, #002444 79.3%)"
            }}>
            <span>12<br />апр</span>
            <span>Москва<br />DME</span>
            <img src={fly} alt="fly" />
            <span>Ницца <br />NCE</span>
            <span>от <br />€ 6 700 </span>
          </div>
        </div>
        <div className="flex justify-center">
          <button className="bg-[#8AA4B8] px-6 py-3 rounded-3xl">
            Подробнее
          </button>
        </div>
      </div>
      <div className='flex ml-25 my-5'>
        <div className="w-[320px] bg-[#82A0B8] rounded-lg p-5 text-white ml-12">
          <img src={clone} alt="clone" className="w-8 h-8 opacity-70" />

          <h3 className="mt-3 text-[16px] font-semibold">Сниженная цена</h3>

          <p className="mt-2 text-[14px] leading-[18px] text-[#e6e6e6]">
            Стоимость свободных перелётов намного ниже классических джет-рейсов,
            поскольку оператор стремится оптимизировать затраты.
          </p>
        </div>

        <div className="w-[320px] bg-[#2A4D6E] rounded-lg p-5 text-white ml-12">
          <img src={plane} alt="plane" className="w-8 h-8 opacity-70" />

          <h3 className="mt-3 text-[16px] font-semibold">Первоклассный комфорт и качество обслуживания</h3>

          <p className="mt-2 text-[14px] leading-[18px] text-[#e6e6e6]">
            Пассажирам доступны те же преимущества, что и при покресельном или полном бронировании самолёта.
          </p>
        </div>

        <div className="w-[320px] bg-[#0B233F] rounded-lg p-5 text-white ml-12">
          <img src={group} alt="group" className="w-8 h-8 opacity-70" />

          <h3 className="mt-3 text-[16px] font-semibold">Найдём подходящий рейс и удобные вам даты</h3>

          <p className="mt-2 text-[14px] leading-[18px] text-[#e6e6e6]">
            Наши опытные специалисты с удовольствием подберут для вас оптимальное предложение.
          </p>
        </div>
      </div>
      <div className="flex justify-center">
        <button className="bg-[#8AA4B8] px-6 py-3 rounded-3xl">
          Оставить заявку
        </button>
      </div>
     <Lasts />
     <Boxsiz />
     <Shadow />
    </div>
  )
}

export default App