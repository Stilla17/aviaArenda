import React from 'react'
import gta5 from './../../assets/services005-370x185x0x0x370x185x1641940325 (1) 1.png';
import gta6 from './../../assets/avia03-370x185x0x0x370x185x1643035867 (1).png';
import gta7 from './../../assets/services006-371x185x0x0x371x185x1641940323 (1).png';
import gta8 from './../../assets/services007-370x185x0x0x370x185x1641940323 (1).png';
import gta9 from './../../assets/services001-370x185x0x0x370x185x1641940324.png';
import gta10 from './../../assets/avia09-371x185x0x0x371x185x1639518790.png';
const Boks = () => {
    return (
        <div className='gta'>
            <h1 className='text-center pt-2 text-3xl'>Услуги компании</h1>
            <div>
                <div className='flex justify-center gap-20 pt-5'>
                    <div>
                        <h1 className='text-white text-2xl'>Аренда частного самолета</h1>
                        <img src={gta5} alt="" />
                        <p className='w-90 pt-2'>Если вы любите путешествовать
                            с максимальным комфортом, воспользуйтесь услугой аренды частного самолёта.</p>
                        <p className='text-[#AD9C69] pt-3'>+ Подробнее</p>
                    </div>

                    <div>
                        <h1 className='text-white text-2xl'>Jet Sharing</h1>
                        <img src={gta6} alt="" />
                        <p className='w-90 pt-2'>Jet Sharing — это покресельная аренда. На борту будут и другие пассажиры, при этом вы сможете насладиться всеми преимуществами VIP-перелёта.</p>
                        <p className='text-[#AD9C69] pt-3'>+ Подробнее</p>
                    </div>

                    <div>
                        <h1 className='text-white text-2xl'>Корпоративный перелёт</h1>
                        <img src={gta7} alt="" />
                        <p className='w-90 pt-2'>Подходят как для срочных рейсов,
                            так и для стандартных. Мы сможем обеспечить оперативное и качественное обсуживание.</p>
                        <p className='text-[#AD9C69] pt-3'>+ Подробнее</p>
                    </div>
                </div>

                <div className='flex justify-center gap-20 pt-5'>
                    <div>
                        <h1 className='text-white text-2xl'>Срочные рейсы</h1>
                        <img src={gta8} alt="" />
                        <p className='w-90 pt-2'>Наша компания может организовать перелёт в течение 3-4 часов после подачи заявки, подготовить все необходимые документы и подобрать экипаж.</p>
                        <p className='text-[#AD9C69] pt-3'>+ Подробнее</p>
                    </div>

                    <div>
                        <h1 className='text-white text-2xl'>Empty Legs</h1>
                        <img src={gta9} alt="" />
                        <p className='w-90 pt-2'>Свободные/возвратные перелёты — идеальный вариант для тех, кто хочет пользоваться преимуществами частных рейсов при 70-80% экономии. </p>
                        <p className='text-[#AD9C69] pt-3'>+ Подробнее</p>
                    </div>

                    <div>
                        <h1 className='text-white text-2xl'>Грузовой чартер</h1>
                        <img src={gta10} alt="" />
                        <p className='w-90 pt-2'>Оптимален при необходимости быстро
                            и безопасно перевезти нестандартный или опасный груз. </p>
                        <p className='text-[#AD9C69] pt-3'>+ Подробнее</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Boks