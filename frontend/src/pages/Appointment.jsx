import './Appointment.css'
import { useContext,useState,useEffect } from 'react'
import { useNavigate,useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'   
import axios from 'axios'
import {toast} from 'react-toastify'
import { useTranslation } from 'react-i18next'

const Appointment = () => {     
    const { t } = useTranslation()
    const {docId} = useParams()
    const navigate = useNavigate()
    const {token,backendUrl,getDoctosData} = useContext( AppContext)
    const {doctors,currencySymbol = '₹' } = useContext(AppContext)
    const daysOfWeek = ['SUN','MON','TUE','WED','THU','FRI','SAT']
    const [docInfo,setDocInfo] = useState(null)
    const [docSlots,setDocSlots] = useState([])
    const [slotIndex,setSlotIndex] = useState(0)
    const[slotTime,setSlotTime] = useState('')
    
    const fetchDocInfo = async () => {
      const docInfo = doctors.find(doc => doc._id === docId)
      setDocInfo(docInfo)
    }

    const getAvailableSlots = async () => {
    setDocSlots([])
    let today=new Date()
    for(let i=0 ; i < 7; i++){
    let currentDate = new Date(today)
    currentDate.setDate(today.getDate()+i)
    let endTime= new Date()
    endTime.setDate(today.getDate()+i)
    endTime.setHours(21,0,0,0)

    if (today.getDate() === currentDate.getDate()){
      currentDate.setHours(currentDate.getHours()> 10 ? currentDate.getHours() + 1 : 10)
      currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
    } else {
      currentDate.setHours(10)
      currentDate.setMinutes(0)
    }

    let timeSlots = []
     while(currentDate < endTime) {
      let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'})
      timeSlots.push({
        datetime: new Date(currentDate),
        time: formattedTime
      })
      currentDate.setMinutes(currentDate.getMinutes() + 30)
     }
     setDocSlots(prev => ([...prev, timeSlots]))
    }
  }

  const bookAppointment = async () => {
    if (!slotTime) {
    toast.error(t('PLEASE_SELECT_TIME'))
    return
}
        if (!token) {
            toast.warning(t('LOGIN_TO_BOOK_APPOINTMENT'))
            return navigate('/login')
        }

        const date = docSlots[slotIndex][0].datetime
        let day = date.getDate()
        let month = date.getMonth() + 1
        let year = date.getFullYear()
        const slotDate = day + "_" + month + "_" + year

        try {
            const { data } = await axios.post(backendUrl + '/api/user/book-appointment', { docId, slotDate, slotTime }, { headers: { token } })
            if (data.success) {
                toast.success(data.message)
                getDoctosData()
                navigate('/my-appointments')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(()=>{
  fetchDocInfo()
},[docId])

useEffect(()=>{
  if(docInfo){
    getAvailableSlots()
  }
},[docInfo])

  return docInfo && (
    <div className='transition-all'>
        {/* ------------Doctor Details ------------ */}
        <div className='flex flex-column sm:flex-row gap-4'>
          <div>
            <img className='bg-blue-500 w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt="" />
          </div>
          <div className='flex-1
                          max-w-5xl
                          border border-gray-400
                          rounded-xl
                          p-6
                          mx-0 sm:mx-0
                          mt-[0px]
                          bg-white '>
            <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>{docInfo.name} <img src={assets.verified_icon} alt="" />
            </p>
            <div>
              <p className='flex item-center gap-2 text-sm mt-1 text-gray-600'>{docInfo.degree} - {t(docInfo.speciality.toUpperCase().replace(' ', '_'))}</p>
              <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
            </div>

            {/*---------------Doctor About--------------*/}
            <div>
              <p className='flex item-center gap-1 text-sm font-medium text-gray-900 mt-3'>{t('ABOUT_DOC')} <img src={assets.info_icon} alt="" /></p>
              <p className='text-sm text-gray-500 max-w-[700px] mt-1'>{docInfo.about}</p>
            </div>
            <p className='text-gray-500 font-medium mt-4'>
              {t('APPOINTMENT_FEE')} <span className='text-gray-600 '>₹{docInfo.fees}</span>
            </p>
          </div>
        </div>
          {/*--------bOOKING SLOTS-------*/}
          <div className='sm:ml-75 sm:pl-4 mt-4 font-lg text-gray-700'>
             <p>{t('BOOKING_SLOTS')}</p>
        <div className="booking-slots-row">
  {
    docSlots
      .filter(item => item.length > 0)
      .map((item, index) => (
        <div
          key={index}
          onClick={() => setSlotIndex(index)}
          className={`booking-slot ${slotIndex === index ? 'active' : ''}`}
        >
          <p className="day">
            {t(daysOfWeek[item[0].datetime.getDay()])}
          </p>
          <p className="date">
            {item[0].datetime.getDate()}
          </p>
        </div>
      ))
  }
</div>
<div className='flex items-center  gap-3 w-full overflow-x-scroll mt-4'>
  {docSlots.length > 0 && docSlots[slotIndex]?.map((item,index)=>(
    <p onClick={()=>setSlotTime(item.time)} className={`text-small  font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-blue-400 text-white' : 'text-gray-400 border border-gray-300'}`} key={index}>
      {item.time.toLowerCase()}
    </p>
  ))} 
</div>
<button onClick={bookAppointment} className='bg-blue-400 text-white text-sm font-light px-14 py-3 rounded-full my-6'>{t('BOOK_APPOINTMENT')} </button>
          </div>
          {/*-----------Listing related doctors-----------*/}
          <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
    </div>
  )
}
export default Appointment
