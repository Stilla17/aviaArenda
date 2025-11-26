import React from 'react'
import play from './../../assets/play.svg'
export const Boxsiz = () => {
  return (
    <div className='mx-auto flex items-start gap-10'>
        <div className="max-w-[1200px] mx-auto text-white flex items-start gap-10">
      <img
     className="w-[420px] h-[300px] rounded-md object-cover"
     src={play}
     alt="play"
/>

<div className="w-[686px]">
  <h2 className="text-[36px] mb-5">О КОМПАНИИ</h2>

  <p className="mb-3">
    Наша компания специализируется на организации частных перелетов по всему миру.
    Сегодня нашими услугами пользуются сотни частных и корпоративных клиентов.
    Репутация компании подтверждается положительными откликами от представителей
    бизнеса, официальных лиц и звезд и поддерживается высококлассным сервисом.
  </p>

  <p className="mb-3">
    Наш приоритет — комфорт и безопасность клиента. Мы тщательно следим за
    соблюдением всех международных стандартов авиаперевозок.
  </p>

  <p className="mb-6">
    К вашим услугам аренда частного самолета, грузовые чартерные перевозки,
    Jet Sharing (покресельная аренда) и рейсы Empty Legs, медицинские рейсы,
    сопровождение гастрольных туров и многое другое.
  </p>

  <div className="text-[#AD9C69] text-lg cursor-pointer w-fit mb-4">
    + Узнать больше
  </div>

  <button className="bg-[#8AA4B8] px-6 py-3 rounded-3xl">
    Заказать рейс
  </button>
</div>
</div>
    </div>
  )
}
