import { useContext } from 'react';
import "./TopDoctors.css";
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { useTranslation } from 'react-i18next'

function TopDoctors() {

  const { t } = useTranslation();
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <div className='my-5 text-center'>
      <h1 className='text-3xl font-medium text-center my-5'>{t('TOP_DOCTORS')}</h1>
      <p className='text-center text-sm mt-2'>{t('BROWSE_DOCTORS')}</p>

      <div className='doctorsGrid'>
        {doctors.slice(0, 10).map((item, index) => (
          <div
            key={index}
            onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0); }}
            className='doctorCard hover:translate-y-[-10px] transition-all duration-500'
          >
            {/* Doctor Image */}
            <div className="doctor-img-container">
              <img src={item.image} alt={item.name} className="doctor-img" />
            </div>

            {/* Doctor Info */}
            <div className='p-4 text-center'>
              <div className='flex items-center justify-center gap-2 text-sm mb-2 text-green-500'>
                <span className='availability-dot bg-green-500'></span>
                <p>{t('AVAILABLE')}</p>
              </div>
              <p className='font-medium'>{item.name}</p>
              <p className='text-gray-500'>{t(item.speciality.toUpperCase().replace(' ', '_'))}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => { navigate('/doctors'); scrollTo(0, 0); }}
        className='bg-blue-50 text-gray px-12 py-3 rounded-full mt-10'
      >
        {t('MORE')}
      </button>
    </div>
  );
}

export default TopDoctors;
