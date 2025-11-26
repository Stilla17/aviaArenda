// import React, {useState} from 'react'
// import { useTranslation  } from 'react-i18next';
// import stuard from './assets/stuard.png';
// import bez from './assets/bez.png';
// import salon from './assets/salon.png'

// const Onas = () => {
//   const { t, i18n } = useTranslation()

//   const handleChangeLang = (e) => {
//     i18n.changeLanguage(e.target.value)
//   }
//   return (
//     <>
//     <select value={i18n.language} onChange={handleChangeLang}>
//       <option value="ru">ru</option>
//       <option value="en">en</option>
//       <option value="uz">uz</option>
//     </select>

//       <div className='flex'>
//         <div>
//       <h3 className='text-[30px]'>{t("premium")}</h3>
//     <p className='w-[900px]'>{t("key")}</p>
//          </div>
//         <div>
//           <img src={stuard} alt="" />
//         </div>
//       </div>
//       <div className='flex'>
//         <div>
//           <img src={bez} alt="" />
//         </div>
//         <div> 
//           <p className='text-[30px]'>{t("ssafety")}</p>
//           <p className='w-[900px]'>
//           {t("safety")}

//           </p>
//           </div>
//       </div>
//     </>
//   )
// }

// export default Onas