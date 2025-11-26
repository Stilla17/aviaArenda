import React from 'react'
import open from './../../assets/icons/open.png';

const Zakaz = () => {
  return (
    <>
      <div className='bg-[#D2ECFF] w-full min-h-screen'>

        <h1 className='text-[36px] font-bold ml-[200px] mb-[34px]'>Вылет <span className='text-[#95875c]'>сегодня</span></h1>
        <div className='ml-[200px] flex gap-10'>
          <div className='bg-[linear-gradient(93.71deg,rgba(55,126,191,0.5)_6.5%,rgba(0,36,68,0.5)_73.96%,rgba(0,36,68,0.5)_94.14%)] w-[585px] h-[166px] rounded-[7px]'>
            <div className='flex gap-2.5 pt-6 px-[10%]'>
              <input type="text" name="" id="" placeholder='Имя*' className='py-3.5 bg-white rounded-[5px] px-[15px]' />
              <input type="number" name="" id="" placeholder='Номер телефона*' className='py-3.5 bg-white rounded-[5px] px-[15px]' />
            </div>
            <button className='bg-[#AD9C69] text-white py-3.5 px-[69px] rounded-[5px] mx-[181px] mt-[15px] mb-[25px]'>Отправить</button>
          </div>
          <div>
            <p className='w-[566px]'>Заполните форму, и с вами свяжется личный менеджер для подготовки всех необходимых документов.</p>
          </div>
        </div>
        <div className='flex items-center gap-[50px] ml-[25%] mt-[70px]'>
          <img src={open} alt="" />
          <p className='text-[36px] font-bold'><span className='text-[#95875c]'>Заказать</span> рейс: +7 (495) 369-97-68</p>
        </div>
      </div>
    </>
  )
}

export default Zakaz