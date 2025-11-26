import React, { useEffect, useLayoutEffect, useState, useRef } from 'react'
import samolot from './../../assets/icons/samolot.svg'
import bezo from './../../assets/icons/bezo.svg'
import bumaga from './../../assets/icons/bumaga.svg'
import glaz from './../../assets/icons/glaz.svg'
import kliyent from './../../assets/icons/kliyent.svg'
import sam from './../../assets/icons/sam.svg'
import bgimage from '../../assets/icons/bg.svg'
import zakaz from './../Zakaz/Zakaz.jsx';
import { Link } from "react-router-dom";


const Etapi = () => {
    // const [test, setTest] = useState(0)
    // const handlePlus = () => {
    //     setTest(prev => prev + 1)
    // }

    // useEffect(() => {
    //     console.log("xush kelibsiz");
    // }, [])

    // const boxRef = useRef(null);
    // const [size, setSize] = useState();
    // const [color, setColor] = useState();

    // useLayoutEffect(() => {
    //     const rect = boxRef.current.getBoundingClientRect();
    //     setSize(rect.height);
    //     setColor("red")
    // });

    return (
        <>
            {/* <div ref={boxRef} style={{ width: "200px", height: "100px", background: color}}>
                <p>Height: {size}</p>
            </div> */}
            {/* 
            <div className='m-auto max-w-[1400px] mt-[70px]'> */}
            {/* <button onClick={handlePlus}>plus</button>
                <span>{test}</span> */}
                <div>
            <h1 className='text-[36px] font-bold text-white'><span className='text-[#B1A689]'>ЭТАПЫ </span>ЗАКАЗА</h1>
                <div className='flex gap-20'>

                    <div className='mt-[35px]'>
                        <div>
                            <p className='font-normal text-[26px] bg-[#8AA4B8] w-[79px] h-[79px] flex items-center justify-center rounded-[50%] text-white'>[01]</p>
                        </div>
                        <div className='mt-4'>
                            <p className='text-white font-bold text-[18px]'>Подача заявки</p>
                            <p className='text-white font-normal w-[277px] mt-4'>Оставьте свои контактные данные, и мы свяжемся с вами в течение 5 минут для оформления заявки.</p>
                        </div>
                    </div>

                    <div className='mt-[35px]'>
                        <div>
                            <p className='font-normal text-[26px] bg-[#B1A689] w-[79px] h-[79px] flex items-center justify-center rounded-[50%] text-white'>[02]</p>
                        </div>
                        <div className='mt-4'>
                            <p className='text-white font-bold text-[18px] w-[271px]'>Индивидуальный подбор самолёта</p>
                            <p className='text-white font-normal text-[16px] w-[276px] mt-4'>Наши специалисты подберут доступные самолеты
                                в соответствии с вашими пожеланиями и рассчитают стоимость перелёта.</p>
                        </div>
                    </div>

                    <div className='mt-[35px]'>
                        <div>
                            <p className='font-normal text-[26px] bg-[#8AA4B8] w-[79px] h-[79px] flex items-center justify-center rounded-[50%] text-white'>[03]</p>
                        </div>
                        <div className='mt-4'>
                            <p className='text-white font-bold text-[18px]'>Подписание договора</p>
                            <p className='text-white font-normal text-[16px] w-[276px] mt-4'>Готовим и проверяем все документы по организации вашего перелёта.</p>
                        </div>
                    </div>

                    <div className='mt-[35px]'>
                        <div>
                            <p className='font-normal text-[26px] bg-[#B1A689] w-[79px] h-[79px] flex items-center justify-center rounded-[50%] text-white'>[04]</p>
                        </div>
                        <div className='mt-4'>
                            <p className='text-white font-bold text-[18px] w-[271px]'>Перелёт</p>
                            <p className='text-white font-normal text-[16px] w-[276px] mt-4'>Круглосуточная поддержка на всех этапах перелёта.</p>
                        </div>
                    </div>

                </div>
            </div>

            <div className='card h-screen flex items-center'>
                <div className='mt-9 ml-15 '>
                    <p className='text-[36px] font-bold text-[#0B233F] pt-9'>Почему выбирают нас?</p>
                    <p className='w-[503px] mt-[17px]'>Сегодня нашими услугами пользуются сотни частных и корпоративных клиентов. Репутация компании подтверждается положительными откликами от представителей бизнеса, официальных лиц и звезд  и поддерживается высококлассным сервисом. </p>
                    <p className='w-[503px] mt-[19px]'>Наш приоритет — комфорт и безопасность клиента. Мы тщательно следим за соблюдением всех международных стандартов авиаперевозок.</p>
                    <p className='text-[#AD9C69] font-bold mt-[25px]'>+ Узнать больше</p>
                    <Link to="/zakaz"><button className='bg-[#B1A689] text-white px-[46px] py-3.5 rounded-md mt-[37px]'>Заказать рейс</button></Link>
                </div>
                <div className='flex items-center gap-[72px] ml-28'>
                    <div>

                        <div className='flex gap-[15px] mb-10'>
                            <img src={samolot} alt="" />
                            <p>Уникальный авиапарк</p>
                        </div>
                        <div className='flex gap-[15px] mb-10'>
                            <img src={bezo} alt="" />
                            <p>Безопасность</p>
                        </div>
                        <div className='flex gap-[15px]'>
                            <img src={glaz} alt="" />
                            <p>Конфиденциальность</p>
                        </div>
                    </div>
                    <div>

                        <div className='flex gap-[15px] mb-10'>
                            <img src={bumaga} alt="" />
                            <p>Прозрачная стоимость</p>
                        </div>
                        <div className='flex gap-[15px] mb-10'>
                            <img src={sam} alt="" />
                            <p>Вылет в день заказа</p>
                        </div>
                        <div className='flex gap-[15px]'>
                            <img src={kliyent} alt="" />
                            <p>Клиентоориентированность</p>
                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}

export default Etapi