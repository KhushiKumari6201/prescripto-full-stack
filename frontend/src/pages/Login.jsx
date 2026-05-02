import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Login = () => {
  const { t } = useTranslation()
  const [state, setState] = useState('Sign Up')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const { backendUrl, token, setToken } = useContext(AppContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    setLoading(true)
    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(backendUrl + '/api/user/register', { name, email, password })
        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/user/login', { email, password })
        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(t('SOMETHING_WENT_WRONG'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) navigate('/')
  }, [token])

  return (
    <div className='min-h-[80vh] flex items-center justify-center bg-gray-50 px-4 transition-all'>
      <div className='w-full max-w-md'>

        {/* Header */}
        <div className='text-center mb-8'>
          <h1 className='text-3xl font-bold text-gray-800'>
            {state === 'Sign Up' ? t('CREATE_ACCOUNT') : t('WELCOME_BACK')}
          </h1>
          <p className='text-gray-500 mt-2 text-sm'>
            {state === 'Sign Up'
              ? t('SIGN_UP_SUBTEXT')
              : t('LOGIN_SUBTEXT')}
          </p>
        </div>

        {/* Card */}
        <form
          onSubmit={onSubmitHandler}
          className='bg-white rounded-2xl shadow-md border border-gray-100 p-8 flex flex-col gap-5'
        >

          {/* Full Name */}
          {state === 'Sign Up' && (
            <div className='flex flex-col gap-1'>
              <label className='text-sm font-medium text-gray-700'>{t('FULL_NAME')}</label>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                className='border border-gray-200 rounded-lg w-full px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition'
                type='text'
                placeholder='John Doe'
                required
              />
            </div>
          )}

          {/* Email */}
          <div className='flex flex-col gap-1'>
            <label className='text-sm font-medium text-gray-700'>{t('EMAIL_ADDRESS')}</label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className='border border-gray-200 rounded-lg w-full px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition'
              type='email'
              placeholder='john@example.com'
              required
            />
          </div>

          {/* Password */}
          <div className='flex flex-col gap-1'>
            <label className='text-sm font-medium text-gray-700'>{t('PASSWORD')}</label>
            <div className='relative'>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className='border border-gray-200 rounded-lg w-full px-4 py-2.5 pr-11 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition'
                type={showPassword ? 'text' : 'password'}
                placeholder='••••••••'
                required
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition'
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M3 3l18 18" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Forgot Password (Login only) */}
          {state === 'Login' && (
            <div className='text-right -mt-3'>
              <span className='text-xs text-primary hover:underline cursor-pointer'>
                {t('FORGOT_PASSWORD')}
              </span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type='submit'
            disabled={loading}
            className='bg-blue-500 hover:bg-blue-600 active:scale-[0.98] text-white w-full py-3 rounded-lg text-sm font-semibold transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-1'
          >
            {loading
              ? (state === 'Sign Up' ? t('CREATING_ACCOUNT') : t('LOGGING_IN'))
              : (state === 'Sign Up' ? t('CREATE_ACCOUNT') : t('LOGIN'))}
          </button>

          {/* Toggle state */}
          <p className='text-center text-sm text-gray-500'>
            {state === 'Sign Up' ? (
              <>{t('ALREADY_HAVE_ACCOUNT')}{' '}
                <span onClick={() => setState('Login')} className='text-primary font-medium underline cursor-pointer'>
                  {t('LOGIN_HERE')}
                </span>
              </>
            ) : (
              <>{t('CREATE_NEW_ACCOUNT')}{' '}
                <span onClick={() => setState('Sign Up')} className='text-primary font-medium underline cursor-pointer'>
                  {t('CLICK_HERE')}
                </span>
              </>
            )}
          </p>

        </form>
      </div>
    </div>
  )
}

export default Login