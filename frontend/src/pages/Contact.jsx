import React from 'react'
import { assets } from '../assets/assets'
import { useTranslation } from 'react-i18next'

const Contact = () => {
  const { t } = useTranslation()

  return (
    <div>
     <div className='text-center text-2xl pt-10 text-gray-500 '>
      <p>{t('CONTACT')} <span className='text-gray-700 font-semibold'>{t('CONTACT_US')}</span></p>
     </div>
      <div className='my-10 flex flex-column justify-center md:flex-row gap-10 mb-28 text-sm'>
        <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />
        <div className='flex-column justify-center items-start gap-6'>
          <p className='mt-6 font-semibold text-lg text-gray-600'>{t('OUR_OFFICE')}</p>
          <p className='mt-6 text-gray-500'>{t('ADDRESS')}</p>
          <p className='mt-6 text-gray-500'>+91 98765 43210<br/> Email: medixflow@gmail.com</p>
          <p className='mt-6 font-semibold text-lg text-gray-600'>{t('CAREERS_AT')}</p>
        </div>
      </div>
    </div>
  )
}

export default Contact