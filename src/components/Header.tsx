import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-20 flex items-center justify-between px-8 bg-transparent flex-shrink-0">
      <div>
        <h2 className="font-bold text-slate-800 text-2xl">Daily Workflow Hub</h2>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center text-sm font-medium text-slate-500 bg-white px-4 py-2 rounded-full border border-slate-200/50 shadow-sm">
          <i className="fa-regular fa-calendar mr-2 text-accent-blue"></i>
          <span>03 April 2024</span>
          <span className="mx-3 opacity-30 text-slate-400">|</span>
          <span>10:40 WIB</span>
        </div>
        <button className="relative w-10 h-10 flex items-center justify-center bg-white rounded-full border border-slate-200/50 shadow-sm text-slate-400 hover:text-accent-blue transition-colors">
          <i className="fa-solid fa-bell text-lg"></i>
          <span className="absolute top-2 right-2 block h-2 w-2 rounded-full bg-terracotta border-2 border-white"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold text-slate-800">Ns. Aleyndra, S.Kep</span>
            <a className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400 hover:text-terracotta" href="#">Sign Out</a>
          </div>
          <img alt="User Avatar" className="w-10 h-10 rounded-xl object-cover border-2 border-white ring-1 ring-slate-100 shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd7Ykj4KqumGiNXRkfAmDPra5s_GSDxqNAuP-fSAoCj9570Xb4RqLr1mV93et8ijZfZpWf6YIVhEN-EPEkvU5zJGWxPEhhMTmAonpNUyr6-v7BV8AtkNS_sY7Jmg5Cn0YNo5wO70JkveG1aDNXI2bpf-Dcd4U6i5mlA3PAMrxoWGK5UG3ROXkvYriGFbDr51E849pNnrabuKyoTYX397dwbsTv1hhw5gQRqWqDslPy2iGIJSM5h-540MEkxbMPWQNYyL_PRq8InZg"/>
        </div>
      </div>
    </header>
  );
};

export default Header;
