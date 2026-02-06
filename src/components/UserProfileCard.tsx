import React from 'react';

const UserProfileCard: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-6 card-shadow border border-slate-100 flex flex-col items-center text-center">
      <div className="relative mb-4">
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-sage/20 ring-1 ring-sage/10">
          <img alt="Doctor Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd38LapMbeBwdmSFnqpcy5Em3lnSVaaFXpRYq479V9TLn-UBRSv8lfleL0Ny7itf-n8_hAlFbfWo7bL1LuOKa8aetylMGXVQyvXXOwntRk8rxfSxAQGrzEDSrkg_T7OA4cGI9mtLxOdCGrOZcGjwIlGSZpLS21xgILXxyPZ5-TJzKztv_0LXahb05RHRqb_JO5brUvXAx4p11xdqfSxMrG2WmamHH26IHdS515ZpXeEHFaAK9p0YkSrRl5bC5I2jCbrOaZHTFBD-E"/>
        </div>
        <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
      </div>
      <h3 className="text-lg font-bold text-slate-800 leading-tight">dr. Aleysa, Sp.PD</h3>
      <p className="text-xs font-semibold text-sage uppercase tracking-wider mb-4">Spesialis Penyakit Dalam</p>
      <div className="w-full space-y-2 text-left mb-6">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
          <i className="fa-solid fa-phone text-accent-blue text-xs w-4"></i>
          <span className="text-xs text-slate-600 font-medium">085277678789</span>
        </div>
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
          <i className="fa-solid fa-envelope text-accent-blue text-xs w-4"></i>
          <span className="text-xs text-slate-600 font-medium">aleysa@gmail.com</span>
        </div>
      </div>
      <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-2xl text-xs font-bold transition-all">
        Edit Profile
      </button>
      <div className="flex gap-4 mt-4">
        <a className="text-slate-300 hover:text-pink-500 transition-colors" href="#"><i className="fa-brands fa-instagram text-lg"></i></a>
        <a className="text-slate-300 hover:text-blue-600 transition-colors" href="#"><i className="fa-brands fa-facebook text-lg"></i></a>
      </div>
    </div>
  );
};

export default UserProfileCard;
