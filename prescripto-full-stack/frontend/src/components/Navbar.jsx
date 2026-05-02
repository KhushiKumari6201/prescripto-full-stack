import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { Globe } from 'lucide-react'
import { AppContext } from '../context/AppContext'
import { useTranslation } from 'react-i18next'

const Navbar = () => {

  const { t, i18n } = useTranslation()
  const navigate = useNavigate()

  // ✅ get userData also
  const { token, setToken, userData } = useContext(AppContext)

  const [language, setLanguage] = useState("English")
  const [showLang, setShowLang] = useState(false)

  const languages = [
    { name: "English", code: "en" },
    { name: "हिंदी", code: "hi" },
    { name: "ଓଡ଼ିଆ", code: "or" },
    { name: "తెలుగు", code: "te" }
  ]

  const currentLanguageName = languages.find(l => l.code === i18n.language)?.name || "English"

  // ✅ logout
  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    navigate('/login')
  }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-400'>

      {/* LOGO */}
      <img
        onClick={() => navigate('/')}
        className='w-54 cursor-pointer'
        src={assets.logo}
        alt="logo"
      />

      {/* MENU */}
      <ul className='flex items-start gap-5 font-medium'>
        <NavLink to='/'><li className='py-1'>{t('HOME')}</li></NavLink>
        <NavLink to='/doctors'><li className='py-1'>{t('DOCTORS')}</li></NavLink>
        <NavLink to='/about'><li className='py-1'>{t('ABOUT')}</li></NavLink>
        <NavLink to='/contact'><li className='py-1'>{t('CONTACT')}</li></NavLink>
      </ul>

      {/* RIGHT SIDE */}
      <div className='flex items-center gap-6'>

        {/* LANGUAGE */}
        <div className='relative'>
          <div
            onClick={() => setShowLang(!showLang)}
            className='flex items-center gap-2 cursor-pointer text-gray-700 hover:text-blue-600'
          >
            <Globe size={18} />
            <span>{currentLanguageName}</span>
          </div>

          {showLang && (
            <div className='absolute right-0 mt-3 w-40 bg-white border shadow-lg rounded-md z-50 overflow-hidden'>
              {languages.map(lang => (
                <p
                  key={lang.code}
                  onClick={() => {
                    i18n.changeLanguage(lang.code)
                    setShowLang(false)
                  }}
                  className={`px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors ${i18n.language === lang.code ? 'bg-blue-100 text-blue-700 font-medium' : ''}`}
                >
                  {lang.name}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* PROFILE / LOGIN */}
        {token ? (
          <div className='relative group cursor-pointer'>

            {/* HEADER */}
            <div className='flex items-center gap-2'>
              <img
                className='w-9 h-9 rounded-full object-cover border'
                src={userData?.image || assets.profile_pic}
                alt="profile"
              />

              <div className='flex items-center gap-1'>
                <p className='text-sm font-medium'>
                  {userData?.name || "User"}
                </p>
                <img className='w-2.5' src={assets.dropdown_icon} alt="" />
              </div>
            </div>

            {/* DROPDOWN */}
            <div className='absolute top-full right-0 hidden group-hover:block pt-3 z-50'>
              <div className='min-w-52 bg-white shadow-xl rounded-xl p-4 flex flex-col gap-3 border'>

                {/* USER INFO */}
                <div className='border-b pb-2'>
                  <p className='font-semibold text-gray-800 truncate'>
                    {userData?.name || "User Name"}
                  </p>
                  <p className='text-xs text-gray-500 truncate'>
                    {userData?.email || "user@email.com"}
                  </p>
                </div>

                {/* MENU */}
                <button
                  onClick={() => navigate('/my-profile')}
                  className='text-left hover:text-blue-600 transition-all'
                >
                  {t('MY_PROFILE')}
                </button>

                <button
                  onClick={() => navigate('/my-appointments')}
                  className='text-left hover:text-blue-600 transition-all'
                >
                  {t('MY_APPOINTMENTS')}
                </button>

                {/* LOGOUT */}
                <button
                  onClick={logout}
                  className='text-left text-red-500 hover:text-red-600 transition-all'
                >
                  {t('LOGOUT')}
                </button>

              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className='bg-blue-500 px-4 py-2 text-white rounded-full hover:bg-blue-600 transition-all'
          >
            {t('CREATE_ACCOUNT')}
          </button>
        )}

      </div>
    </div>
  )
}

export default Navbar