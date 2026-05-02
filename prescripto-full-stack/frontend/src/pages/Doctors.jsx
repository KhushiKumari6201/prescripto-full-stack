import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { useTranslation } from 'react-i18next'

function Doctors() {
const { t } = useTranslation()
const { speciality } = useParams()
const[filterDoc,setFilterDoc] = useState([])
const navigate = useNavigate()

const { doctors } = useContext(AppContext)

function applyFilter() {
   if(speciality) {
    setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
   } else {
    setFilterDoc(doctors)
   }
}
useEffect(()=>{
   applyFilter()
},[doctors,speciality])


  return (

    <div  className='flex gap-10 '>
      
      <div className='w-full flex'>
        
        <div className='flex flex-col item-start gap-4 text-sm text-gray-800 transition-all'>
          <p className='flex flex-col item-start gap-4 text-sm text-gray-800'>{t('BROWSE_SPECIALIST')}</p>
          <p onClick={()=> speciality === 'General physician' ? navigate('/doctors') : navigate('/doctors/General physician')} className={`w-[94vm] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "General physician" ? "bg-indigo-100 text-black" : ""}`}>{t('GENERAL_PHYSICIAN')}</p>
          <p onClick={()=> speciality === 'Gynecologist' ? navigate('/doctors') : navigate('/doctors/Gynecologist')} className={`w-[94vm] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "Gynecologist" ? "bg-indigo-100 text-black" : ""} `}>{t('GYNECOLOGIST')}</p>
          <p onClick={()=> speciality === 'Dermatologist' ? navigate('/doctors') : navigate('/doctors/Dermatologist')} className={`w-[94vm] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "Dermatologist" ? "bg-indigo-100 text-black" : ""} `}>{t('DERMATOLOGIST')}</p>
          <p onClick={()=> speciality === 'Pediatricians' ? navigate('/doctors') : navigate('/doctors/Pediatricians')} className={`w-[94vm] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "Pediatricians" ? "bg-indigo-100 text-black" : ""} `}>{t('PEDIATRICIANS')}</p>
          <p onClick={()=> speciality === 'Neurologist' ? navigate('/doctors') : navigate('/doctors/Neurologist')} className={`w-[94vm] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "Neurologist" ? "bg-indigo-100 text-black" : ""} `}>{t('NEUROLOGIST')}</p>
          <p onClick={()=> speciality === 'Gastroenterologist' ? navigate('/doctors') : navigate('/doctors/Gastroenterologist')} className={`w-[94vm] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality === "Gastroenterologist" ? "bg-indigo-100 text-black" : ""} `}>{t('GASTROENTEROLOGIST')}</p>
        </div>
        <div className='ml-5 grid grid-cols-4 gap-6'>
          {
            filterDoc.map((item,index)=>(
            <div onClick={()=>navigate(`/appointment/${item._id}`)} className='doctorCard hover:translate-y-[-10px] transition-all duration-500' key={index}> 
               <img className='bg-blue-50' src={item.image} alt=""/>
               <div className='p-3'>
                <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                    <p className='w-2 h-2 bg-green-500 rounded-full'></p>  <p>{t('AVAILABLE')}</p>
                </div>
                <p>{item.name}</p>
                <p>{t(item.speciality.toUpperCase().replace(' ', '_'))}</p>
               </div>
            </div> 
            ))
          } 
        </div>
      </div>
    </div>
  )
}

export default Doctors