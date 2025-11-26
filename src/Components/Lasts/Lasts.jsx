import React, { use, useLayoutEffect, useRef, useState } from 'react'

export const Lasts = () => {

    return (
        <div className='w-[1000px] mx-auto'>
           <div className='text-white'>
            <h1 className='text-orange-500 w-[277px]'>ЭТАПЫ <span className='text-white'>ЗАКАЗА</span></h1>
            <div className="flex justify-between gap-10 w-full">
  <div className="w-[277px] text-white">
    <div className="w-[60px] h-[60px] bg-[#AD9C69] rounded-full flex items-center justify-center text-white font-semibold mb-4">
      <p>[01]</p>
    </div>
    <p className="font-semibold">Подача заявки</p>
    <p className="my-3 text-sm">
      Оставьте свои контактные данные, и мы свяжемся с вами в течение 5 минут для оформления заявки.
    </p>
  </div>

  <div className="w-[277px] text-white">
    <div className="w-[60px] h-[60px] bg-[#AD9C69] rounded-full flex items-center justify-center text-white font-semibold mb-4">
      <p>[02]</p>
    </div>
    <p className="font-semibold">Индивидуальный подбор самолёта</p>
    <p className="my-3 text-sm">
      Наши специалисты подберут доступные самолеты в соответствии с вашими пожеланиями и рассчитают стоимость перелёта.
    </p>
  </div>

  <div className="w-[277px] text-white">
    <div className="w-[60px] h-[60px] bg-[#AD9C69] rounded-full flex items-center justify-center text-white font-semibold mb-4">
      <p>[03]</p>
    </div>
    <p className="font-semibold">Подписание договора</p>
    <p className="my-3 text-sm">
      Готовим и проверяем все документы по организации вашего перелёта.
    </p>
  </div>

  <div className="w-[277px] text-white">
    <div className="w-[60px] h-[60px] bg-[#AD9C69] rounded-full flex items-center justify-center text-white font-semibold mb-4">
      <p>[04]</p>
    </div>
    <p className="font-semibold">Перелёт</p>
    <p className="my-3 text-sm">
      Круглосуточная поддержка на всех этапах перелёта.
    </p>
       </div>
           </div>
            </div>
           </div>
          
    )
}