import React from 'react';

const UnitSelection: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-6 card-shadow border border-slate-100">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800 leading-tight">Unit Pelayanan Pasien</h3>
        <p className="text-xs text-slate-500 mt-1">Pilih unit pelayanan pasien:</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button className="w-full bg-sage/10 border border-sage/20 hover:bg-sage/20 p-4 rounded-2xl flex flex-col items-center gap-2 transition-all text-center group">
          <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-sage">
            <i className="fa-solid fa-bed-pulse text-lg"></i>
          </div>
          <div className="w-full">
            <div className="text-[9px] font-bold text-sage uppercase tracking-widest leading-none mb-1">Active</div>
            <div className="text-xs font-bold text-slate-800 leading-tight">Rawat Jalan</div>
            <div className="text-[9px] font-bold text-slate-500 mt-1">Pasien: 23</div>
          </div>
        </button>
        <button className="w-full bg-white border border-slate-100 hover:border-accent-blue/30 p-4 rounded-2xl flex flex-col items-center gap-2 transition-all text-center group">
          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-accent-blue">
            <i className="fa-solid fa-bed text-lg"></i>
          </div>
          <div className="w-full">
            <div className="text-[9px] font-bold text-slate-300 uppercase tracking-widest leading-none mb-1">Avail</div>
            <div className="text-xs font-bold text-slate-800 leading-tight">Rawat Inap</div>
            <div className="text-[9px] font-bold text-slate-500 mt-1">Pasien: 55</div>
          </div>
        </button>
        <button className="w-full bg-terracotta/5 border border-terracotta/10 hover:bg-terracotta/10 p-4 rounded-2xl flex flex-col items-center gap-2 transition-all text-center group">
          <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-terracotta">
            <i className="fa-solid fa-bell text-lg"></i>
          </div>
          <div className="w-full">
            <div className="text-[9px] font-bold text-terracotta uppercase tracking-widest leading-none mb-1">Load</div>
            <div className="text-xs font-bold text-slate-800 leading-tight">IGD</div>
            <div className="text-[9px] font-bold text-slate-500 mt-1">Pasien: 12</div>
          </div>
        </button>
        <button className="w-full bg-white border border-slate-100 p-4 rounded-2xl flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-all text-center">
          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
            <i className="fa-solid fa-wheelchair text-lg"></i>
          </div>
          <div className="w-full">
            <div className="text-[9px] font-bold text-slate-300 uppercase tracking-widest leading-none mb-1">Avail</div>
            <div className="text-xs font-bold text-slate-800 leading-tight">Rehab</div>
            <div className="text-[9px] font-bold text-slate-500 mt-1">Pasien: 0</div>
          </div>
        </button>
      </div>
      <button className="w-full mt-6 flex items-center justify-center gap-2 py-3 text-xs font-bold text-slate-400 hover:text-slate-800 transition-colors">
        View All Units <i className="fa-solid fa-arrow-right"></i>
      </button>
    </div>
  );
};

export default UnitSelection;
