import React from 'react';

const Activities: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-8 card-shadow border border-slate-100 min-h-[600px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Informasi</h3>
          <p className="text-sm text-slate-500">Recent activities and critical updates</p>
        </div>
        <button className="flex items-center gap-2 text-xs font-bold text-accent-blue bg-blue-50 px-4 py-2 rounded-xl">
          <i className="fa-solid fa-plus"></i> New Task
        </button>
      </div>
      <div className="space-y-6">
        <div className="flex gap-4 group">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center text-sage">
              <i className="fa-solid fa-user-check"></i>
            </div>
            <div className="w-0.5 h-full bg-slate-100 my-1"></div>
          </div>
          <div className="pb-6">
            <p className="text-sm text-slate-800 font-medium">Patient admission completed for <span className="text-accent-blue font-bold">Rawat Inap</span> Room 402.</p>
            <span className="text-[10px] font-bold text-slate-400 uppercase">2 mins ago</span>
          </div>
        </div>
        <div className="flex gap-4 group">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </div>
            <div className="w-0.5 h-full bg-slate-100 my-1"></div>
          </div>
          <div className="pb-6">
            <p className="text-sm text-slate-800 font-medium">Critical update in <span className="text-terracotta font-bold">Gawat Darurat</span> triage protocols.</p>
            <span className="text-[10px] font-bold text-slate-400 uppercase">15 mins ago</span>
          </div>
        </div>
        <div className="flex gap-4 group">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-accent-blue">
              <i className="fa-solid fa-comments"></i>
            </div>
            <div className="w-0.5 h-full bg-slate-100 my-1"></div>
          </div>
          <div className="pb-6">
            <p className="text-sm text-slate-800 font-medium">New laboratory results available for verification.</p>
            <span className="text-[10px] font-bold text-slate-400 uppercase">1 hour ago</span>
          </div>
        </div>
        <div className="h-40 flex items-center justify-center border-2 border-dashed border-slate-100 rounded-3xl">
          <span className="text-slate-300 text-sm font-medium">Load more activities...</span>
        </div>
      </div>
    </div>
  );
};

export default Activities;
