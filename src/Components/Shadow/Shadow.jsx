import React from 'react'
import bibi from './../../assets/bibi.svg'
import sss from './../../assets/sss.svg'
import das from './../../assets/das.svg'
import Mask from './../../assets/Mask.svg'
import has from './../../assets/has.svg'
import jjj from './../../assets/jjj.svg'
export const Shadow = () => {
  return (
    <div>
        <div className='w-[1000px] mx-auto text-white text-[26px]'>
            <h3 className='text-white'>Почему выбирают <span className='text-orange-500'>нас?</span></h3>
            <div className='flex flex-wrap gap-5 justify-between'>
            <div className="w-[320px] bg-[#B1A689] rounded-lg p-5 text-white ml-12">
                      <img src={bibi} alt="bibi" className=" bg-white w-8 h-8 opacity-70" />
            
                      <h3 className="mt-3 text-[16px] font-semibold">Сниженная цена</h3>
            
                      <p className="mt-2 text-[14px] leading-[18px] text-[#e6e6e6]">
                        Стоимость свободных перелётов намного ниже классических джет-рейсов,
                        поскольку оператор стремится оптимизировать затраты.
                      </p>
                    </div>
                    
                    <div className="w-[320px] bg-[#82A0B8] rounded-lg p-5 text-white ml-12">
                      <img src={sss} alt="sss" className=" bg-white w-8 h-8 opacity-70" />
            
                      <h3 className="mt-3 text-[16px] font-semibold">Безопасность</h3>
            
                      <p className="mt-2 text-[14px] leading-[18px] text-[#e6e6e6]">
                      Только проверенные операторы 
                      и самолеты (Wyvern, Argus Gold).
                      </p>
                    </div>
                    
                    <div className="w-[320px] bg-[#B1A689] rounded-lg p-5 text-white ml-12">
                      <img src={das} alt="das" className=" bg-white w-8 h-8 opacity-70" />
            
                      <h3 className="mt-3 text-[16px] font-semibold">Конфиденциальность</h3>
            
                      <p className="mt-2 text-[14px] leading-[18px] text-[#e6e6e6]">
                      Полученная информация передается по защищенным каналам связи. Все наши сотрудники подписывают договор 
                      о неразглашении информации.
                      </p>
                    </div>
                    
                    <div className="w-[320px] bg-[#82A0B8] rounded-lg p-5 text-white ml-12">
                      <img src={Mask} alt="Mask" className=" bg-white w-8 h-8 opacity-70" />
            
                      <h3 className="mt-3 text-[16px] font-semibold">Прозрачная стоимость</h3>
            
                      <p className="mt-2 text-[14px] leading-[18px] text-[#e6e6e6]">
                      Менеджеры компании быстро рассчитывают стоимость аренды самолета. Никаких скрытых платежей 
                      и наценок. 
                      </p>
                    </div>
                    
                    <div className="w-[320px] bg-[#B1A689] rounded-lg p-5 text-white ml-12">
                      <img src={has} alt="has" className=" bg-white w-8 h-8 opacity-70" />
            
                      <h3 className="mt-3 text-[16px] font-semibold">Вылет в день заказа</h3>
            
                      <p className="mt-2 text-[14px] leading-[18px] text-[#e6e6e6]">
                      Наша компания имеет немалый опыт 
                      в организиции срочных перелетов — 
                      при необходимости самолет будет готов в течение 3 часов после заказа.
                      </p>
                    </div>
                    
                    <div className="w-[320px] bg-[#82A0B8] rounded-lg p-5 text-white ml-12">
                      <img src={jjj} alt="jjj" className=" bg-white w-8 h-8 opacity-70" />
            
                      <h3 className="mt-3 text-[16px] font-semibold">Клиентоориентированность</h3>
            
                      <p className="mt-2 text-[14px] leading-[18px] text-[#e6e6e6]">
                      Персональный менеджер подберет идеальные рейсы с учетом ваших пожеланий и потребностей и обеспечит комфортабельное путешествие.
                      </p>
                    </div>
            </div>
        </div>
    </div>
  )
}
