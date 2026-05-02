import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useTranslation } from 'react-i18next'

const DoctorsList = () => {
    const { t } = useTranslation()
    const { doctors, changeAvailability, aToken, getAllDoctors } = useContext(AdminContext)

    useEffect(() => {
        if (aToken) {
            getAllDoctors()
        }
    }, [aToken])

    return (
        <div className='m-5 max-h-[90vh] overflow-y-scroll transition-all'>
            <h1 className='text-lg font-medium'>{t('ALL_DOCTORS')}</h1>
            <div className='w-full flex flex-wrap gap-4 pt-5 gap-y-6'>
                {doctors.map((item, index) => (
                    <div className='border border-[#C9D8FF] rounded-xl max-w-56 overflow-hidden cursor-pointer group' key={index}>
                        <img className='bg-[#EAEFFF] group-hover:bg-primary transition-all duration-500' src={item.image} alt="" />
                        <div className='p-4'>
                            <p className='text-[#262626] text-lg font-medium'>{item.name}</p>
                            <p className='text-[#5C5C5C] text-sm'>{t(item.speciality.toUpperCase().replace(' ', '_'))}</p>
                            <div className='mt-2 flex items-center gap-1 text-sm'>
                                <input onChange={() => changeAvailability(item._id)} type="checkbox" checked={item.available} />
                                <p>{t('AVAILABLE')}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DoctorsList