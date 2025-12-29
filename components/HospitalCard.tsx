
import React from 'react';
import { Hospital } from '../types';

interface HospitalCardProps {
  hospital: Hospital;
  onSelect: (h: Hospital) => void;
}

const HospitalCard: React.FC<HospitalCardProps> = ({ hospital, onSelect }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all group flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={hospital.image} 
          alt={hospital.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {hospital.type === 'Govt' && (
             <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Government</span>
          )}
          {hospital.emergencySupport && (
             <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">24/7 Emergency</span>
          )}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-slate-800 leading-tight">{hospital.name}</h3>
          <div className="flex items-center text-amber-500 text-sm font-semibold">
            <i className="fas fa-star mr-1"></i>
            {hospital.rating}
          </div>
        </div>
        
        <p className="text-slate-500 text-sm mb-4">
          <i className="fas fa-map-marker-alt text-emerald-500 mr-2"></i>
          {hospital.city}, AP
        </p>

        <div className="flex flex-wrap gap-1 mb-4">
          {hospital.specialties.slice(0, 3).map(s => (
            <span key={s} className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-1 rounded">
              {s}
            </span>
          ))}
          {hospital.specialties.length > 3 && (
            <span className="text-slate-400 text-[10px] px-1">+{hospital.specialties.length - 3} more</span>
          )}
        </div>

        <div className="mt-auto border-t border-slate-50 pt-4">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
               <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Insurance Supported</span>
               <div className="flex gap-2 mt-1">
                 {hospital.insuranceAccepted.includes('Aarogyasri') && (
                   <div title="YSR Aarogyasri" className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-[8px] font-bold border border-emerald-200">AS</div>
                 )}
                 {hospital.insuranceAccepted.includes('Ayushman Bharat') && (
                   <div title="Ayushman Bharat" className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-[8px] font-bold border border-blue-200">AB</div>
                 )}
                 {hospital.insuranceAccepted.includes('Private') && (
                   <div title="Private Insurance" className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 text-[8px] font-bold border border-purple-200">PI</div>
                 )}
               </div>
            </div>
            <button 
              onClick={() => onSelect(hospital)}
              className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors"
            >
              Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalCard;
