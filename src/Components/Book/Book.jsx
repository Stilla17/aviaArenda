import React from 'react'
import nomer from './../../assets/[01] (1).png';
import nomer1 from './../../assets/[02] (1).png';
import nomer2 from './../../assets/[03] (1).png';
import nomer3 from './../../assets/[04].png';
const Book = () => {
    return (
        <div className='hujjat'>
            <h1 className='text-3xl ps-27 pt-10 text-white'>ЭТАПЫ ЗАКАЗА</h1>
            <div className='flex justify-center gap-20 pt-5'>
                <div>
                    <button className='bg-[#8AA4B8] w-20 h-20 rounded-full'><img className='ps-5' src={nomer} alt="" /></button>
                    <p className='text-white pt-2'>Подача заявки</p>
                    <p className='w-70 pt-2'>Оставьте свои контактные данные, и мы свяжемся с вами в течение 5 минут для оформления заявки.</p>
                </div>
                <div>
                    <button className='bg-[#B1A689] w-20 h-20 rounded-full'><img className='ps-4.5' src={nomer1} alt="" /></button>
                    <p className='text-white pt-2 w-50'>Индивидуальный подбор самолёта</p>
                    <p className='w-65 pt-2'>Наши специалисты подберут доступные самолеты
                        в соответствии с вашими пожеланиями и рассчитают стоимость перелёта.</p>
                </div>
                <div>
                    <button className='bg-[#8AA4B8] w-20 h-20 rounded-full'><img className='ps-4.5' src={nomer2} alt="" /></button>
                    <p className='text-white pt-2 w-50'>Подписание договора</p>
                    <p className='w-65 pt-2'>Готовим и проверяем все документы по организации вашего перелёта.</p>
                </div>
                <div>
                    <button className='bg-[#B1A689] w-20 h-20 rounded-full'><img className='ps-4.5' src={nomer3} alt="" /></button>
                    <p className='text-white pt-2 w-50'>Перелёт</p>
                    <p className='w-65 pt-2'>Круглосуточная поддержка на всех этапах перелёта.</p>
                </div>
            </div>
        </div>
    )
}

export default Book