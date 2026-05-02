import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { DoctorContext } from '../context/DoctorContext'
import { AdminContext } from '../context/AdminContext'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Globe } from 'lucide-react'

const Navbar = () => {

  const { t, i18n } = useTranslation()
  const { dToken, setDToken } = useContext(DoctorContext)
  const { aToken, setAToken } = useContext(AdminContext)

  const navigate = useNavigate()

  const [language, setLanguage] = useState("English")
  const [showLang, setShowLang] = useState(false)

  const languages = [
    { name: "English", code: "en" },
    { name: "हिंदी", code: "hi" },
    { name: "ଓଡ଼ିଆ", code: "or" },
    { name: "తెలుగు", code: "te" }
  ]

  const logout = () => {
    navigate('/')
    dToken && setDToken('')
    dToken && localStorage.removeItem('dToken')
    aToken && setAToken('')
    aToken && localStorage.removeItem('aToken')
  }

  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
      <div className='flex items-center gap-2 text-xs'>
        <img onClick={() => navigate('/')} className='w-36 sm:w-40 cursor-pointer' src={assets.admin_logo} alt="" />
        <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600'>{aToken ? t('ADMIN_PANEL') : t('DOCTOR_PANEL')}</p>
      </div>
      
      <div className='flex items-center gap-4 sm:gap-8'>
        {/* LANGUAGE */}
        <div className='relative'>
          <div
            onClick={() => setShowLang(!showLang)}
            className='flex items-center gap-2 cursor-pointer text-gray-700 hover:text-primary transition-all text-sm'
          >
            <Globe size={18} />
            <span className='hidden sm:inline'>{language}</span>
          </div>

          {showLang && (
            <div className='absolute right-0 mt-3 w-40 bg-white border shadow-lg rounded-md z-50 text-sm'>
              {languages.map(lang => (
                <p
                  key={lang.code}
                  onClick={() => {
                    i18n.changeLanguage(lang.code)
                    setLanguage(lang.name)
                    setShowLang(false)
                  }}
                  className='px-4 py-2 hover:bg-gray-100 cursor-pointer'
                >
                  {lang.name}
                </p>
              ))}
            </div>
          )}
        </div>

        <button onClick={() => logout()} className='bg-primary text-white text-sm px-6 sm:px-10 py-2 rounded-full'>{t('LOGOUT')}</button>
      </div>
    </div>
  )
}

export default Navbar