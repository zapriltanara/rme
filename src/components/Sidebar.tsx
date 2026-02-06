import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-sidebar-bg text-white flex-shrink-0 flex flex-col h-full overflow-y-auto no-scrollbar">
      <div className="p-6 flex items-center gap-3">
        <div className="grid grid-cols-2 gap-1 w-8 h-8 flex-shrink-0">
          <div className="bg-red-400 rounded-[2px]"></div>
          <div className="bg-sage rounded-[2px]"></div>
          <div className="bg-accent-blue rounded-[2px]"></div>
          <div className="bg-terracotta rounded-[2px]"></div>
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-wide">EMRIS</h1>
          <p className="text-[0.6rem] text-gray-400 uppercase tracking-widest">Electronic Medical Record System</p>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-1 mt-2 text-sm font-medium">
        <a className="sidebar-active text-white group flex items-center px-3 py-3 rounded-xl shadow-lg relative" href="#">
          <div className="mr-3 text-lg w-6 text-center"><i className="fa-solid fa-id-card-clip"></i></div>
          Profil
        </a>
        <div className="pt-2">
          <a className="text-gray-400 hover:bg-white/5 hover:text-white group flex items-center px-3 py-2 rounded-xl transition-colors justify-between" href="#">
            <div className="flex items-center">
              <div className="mr-3 text-lg w-6 text-center"><i className="fa-solid fa-hands-holding-circle"></i></div>
              Unit Layanan
            </div>
            <i className="fa-solid text-xs fa-chevron-down"></i>
          </a>
          <div className="pr-2 py-1 space-y-1 pl-14">
            <a className="text-gray-500 hover:text-white block py-1.5 text-xs" href="#">Rawat Jalan</a>
            <a className="text-gray-500 hover:text-white block py-1.5 text-xs" href="#">Rawat Inap</a>
            <a className="text-gray-500 hover:text-white block py-1.5 text-xs" href="#">Rawat Darurat</a>
            <a className="text-gray-500 hover:text-white block py-1.5 text-xs" href="#">Rehab Medis</a>
          </div>
        </div>
        <a className="text-gray-400 hover:bg-white/5 hover:text-white group flex items-center px-3 py-2.5 rounded-xl transition-colors" href="#">
          <div className="mr-3 text-lg w-6 text-center"><i className="fa-solid fa-boxes-stacked"></i></div>
          Manajemen Stok
        </a>
        <a className="text-gray-400 hover:bg-white/5 hover:text-white group flex items-center px-3 py-2.5 rounded-xl transition-colors" href="#">
          <div className="mr-3 text-lg w-6 text-center"><i className="fa-solid fa-book-medical"></i></div>
          Panduan Praktik Klinis
        </a>
        <a className="text-gray-400 hover:bg-white/5 hover:text-white group flex items-center px-3 py-2.5 rounded-xl transition-colors" href="#">
          <div className="mr-3 text-lg w-6 text-center"><i className="fa-solid fa-stethoscope"></i></div>
          Clinical Pathway
        </a>
        <a className="text-gray-400 hover:bg-white/5 hover:text-white group flex items-center px-3 py-2.5 rounded-xl transition-colors" href="#">
          <div className="mr-3 text-lg w-6 text-center"><i className="fa-solid fa-gear"></i></div>
          Pengaturan
        </a>
        <a className="text-gray-400 hover:bg-white/5 hover:text-white group flex items-center px-3 py-2.5 rounded-xl transition-colors" href="#">
          <div className="mr-3 text-lg w-6 text-center"><i className="fa-solid fa-user-doctor"></i></div>
          Profil PPA
        </a>
      </nav>
    </aside>
  );
};

export default Sidebar;
