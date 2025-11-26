
import React, { useState } from 'react';
import sama from './../../assets/flying-airplane (4) 1.png';
import { useTranslation } from 'react-i18next'
const About1 = () => {

  const { t, i18n } = useTranslation();

  const handleChangeLang = (e) => {
    i18n.changeLanguage(e.target.value)
  }


  return (
    <div className='bg-[#021A30]'>
      <h1 className='text-3xl text-white pt-10 ps-30 transition-all duration-300 hover:text-[#45fc54] '>{t("kop15")}</h1>
      <div className=' flex flex-wrap justify-center pt-10 gap-10'>
        <div className='divvv rounded-2xl flex items-center w-100 h-20'>
          <h1 className='text-white w-10 ps-5 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Москва</span> <p className='ps-2'>DME</p></h1>
          <div className='ps-20 pt-2'>
            <img className='w-5 h-5 ' src={sama} alt="" />
          </div>
          <h1 className='text-white w-10 ps-10 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Ницца</span> <p className='ps-2'>NCE</p></h1>
          <h1 className='text-white flex ps-25 pt-2 gap-2 transition-all duration-300 hover:text-[#45fc54] '> <p className='ps-2'>TO</p> <span className='text-[#AD9C69] '>€5 500</span></h1>


        </div>

        <div className='divvv rounded-2xl flex items-center w-100 h-20'>
          <h1 className='text-white w-10 ps-5 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Москва</span> <p className='ps-2'>DME</p></h1>
          <div className='ps-20 pt-2'>
            <img className='w-5 h-5 ' src={sama} alt="" />
          </div>
          <h1 className='text-white w-10 ps-10 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Рим</span> <p className='ps-2'>LED</p></h1>
          <h1 className='text-white flex ps-25 pt-2 gap-2 transition-all duration-300 hover:text-[#45fc54] '> <p className='ps-2'>TO</p> <span className='text-[#AD9C69] '>€6 500</span></h1>


        </div>

        <div className='divvv rounded-2xl flex items-center w-100 h-20'>
          <h1 className='text-white w-10 ps-5 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Москва</span> <p className='ps-2'>DME</p></h1>
          <div className='ps-20 pt-2'>
            <img className='w-5 h-5 ' src={sama} alt="" />
          </div>
          <h1 className='text-white w-10 ps-10 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Ницца</span> <p className='ps-2'>NCE</p></h1>
          <h1 className='text-white flex ps-25 pt-2 gap-2 transition-all duration-300 hover:text-[#45fc54] '> <p className='ps-2'>TO</p> <span className='text-[#AD9C69] '>€5 500</span></h1>


        </div>

        <div className='divvv rounded-2xl flex items-center w-100 h-20'>
          <h1 className='text-white w-10 ps-5 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Москва</span> <p className='ps-2'>DME</p></h1>
          <div className='ps-20 pt-2'>
            <img className='w-5 h-5 ' src={sama} alt="" />
          </div>
          <h1 className='text-white w-10 ps-10 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Ницца</span> <p className='ps-2'>NCE</p></h1>
          <h1 className='text-white flex ps-25 pt-2 gap-2 transition-all duration-300 hover:text-[#45fc54]  '> <p className='ps-2'>TO</p> <span className='text-[#AD9C69] '>€5 500</span></h1>


        </div>

        <div className='divvv rounded-2xl flex items-center w-100 h-20'>
          <h1 className='text-white w-10 ps-5 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Москва</span> <p className='ps-2'>DME</p></h1>
          <div className='ps-20 pt-2'>
            <img className='w-5 h-5 ' src={sama} alt="" />
          </div>
          <h1 className='text-white w-10 ps-10 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Ницца</span> <p className='ps-2'>NCE</p></h1>
          <h1 className='text-white flex ps-25 pt-2 gap-2 transition-all duration-300 hover:text-[#45fc54] '> <p className='ps-2'>TO</p> <span className='text-[#AD9C69] '>€5 500</span></h1>


        </div>

        <div className='divvv rounded-2xl flex items-center w-100 h-20'>
          <h1 className='text-white w-10 ps-5 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Москва</span> <p className='ps-2'>DME</p></h1>
          <div className='ps-20 pt-2'>
            <img className='w-5 h-5 ' src={sama} alt="" />
          </div>
          <h1 className='text-white w-10 ps-10 pt-2 transition-all duration-300 hover:text-[#45fc54] '><span className='text-[#AD9C69] '>Ницца</span> <p className='ps-2'>NCE</p></h1>
          <h1 className='text-white flex ps-25 pt-2 gap-2 transition-all duration-300 hover:text-[#45fc54] '> <p className='ps-2'>TO</p> <span className='text-[#AD9C69] '>€5 500</span></h1>


        </div>

      </div>

    </div>
  )
}

export default About1