import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import UserProfileCard from './components/UserProfileCard';
import UnitSelection from './components/UnitSelection';
import Activities from './components/Activities';
import Calendar from './components/Calendar';
import Collaboration from './components/Collaboration';

const App: React.FC = () => {
  return (
    <div className="font-sans bg-hub-bg h-screen flex overflow-hidden text-slate-700">
      <Sidebar />
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <Header />
        <div className="flex-1 overflow-y-auto p-8 pt-0">
          <div className="grid grid-cols-12 gap-6 pb-8">
            {/* Left Column */}
            <div className="col-span-12 xl:col-span-3 space-y-6">
              <UserProfileCard />
              <UnitSelection />
            </div>

            {/* Middle Column */}
            <div className="col-span-12 xl:col-span-6 space-y-6">
              <Activities />
            </div>

            {/* Right Column */}
            <div className="col-span-12 xl:col-span-3 space-y-6">
              <Calendar />
              <Collaboration />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
