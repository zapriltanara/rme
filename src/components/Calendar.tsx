import React from 'react';

const Calendar: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-6 card-shadow border border-slate-100">
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-bold text-slate-800">Apr 2024</span>
        <div className="flex gap-2">
          <button className="p-1 text-slate-400 hover:text-slate-800"><i className="fa-solid fa-chevron-left text-[10px]"></i></button>
          <button className="p-1 text-slate-400 hover:text-slate-800"><i className="fa-solid fa-chevron-right text-[10px]"></i></button>
        </div>
      </div>
      <div className="grid grid-cols-7 text-[10px] text-center gap-y-4 font-bold text-slate-400 uppercase tracking-tighter">
        <div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div><div>Su</div>
        <div className="opacity-30">31</div><div>1</div><div>2</div>
        <div className="text-white flex items-center justify-center relative">
          <span className="z-10">3</span>
          <span className="absolute inset-0 bg-accent-blue rounded-lg w-6 h-6 m-auto -z-0"></span>
        </div>
        <div>4</div><div>5</div><div>6</div>
        <div>7</div><div>8</div><div>9</div><div>10</div><div>11</div><div>12</div><div>13</div>
        <div>14</div><div>15</div><div>16</div><div>17</div><div>18</div><div>19</div><div>20</div>
      </div>
      <div className="mt-6 pt-6 border-t border-slate-50">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Today's Focus</h4>
        <div className="flex items-center gap-3">
          <div className="w-1 h-8 bg-terracotta rounded-full"></div>
          <div>
            <p className="text-xs font-bold text-slate-800">Department Meeting</p>
            <p className="text-[10px] text-slate-500">14:00 - 15:30</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
