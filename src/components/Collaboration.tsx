import React from 'react';

const Collaboration: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-6 card-shadow border border-slate-100">
      <h3 className="text-sm font-bold text-slate-800 mb-4">Team Collaboration</h3>
      <div className="space-y-4">
        <div className="flex -space-x-3 overflow-hidden">
          <img alt="" className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArhbLYLyjbl10pvoPJKAXq2X0WXwqnb9l_SpZfBxZXaGg7rc-7YENJ2C4foOKXdC9fzcGHjhXyamy1F3-tD4XsusyG67iB_dpia_bR0v2Z8BCXiPq_Fayw7iHf8JIlODQN5qAdjHD9NpZ9Ry47d-FDGWfuvPf2XkH6U1V0leK4rZQYOB4upmj039-PETEUd_wJRUnlBNrG1q2BAFBgmkfRhN-GjBwbR9-fkp3OR0KpfARSTmdS0Tez5m-UrQ5JL7ooVAvigqC09FM"/>
          <img alt="" className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZUejb-JBvWxA58LFHMccUErMrbnHjrU2Rnm4NykMc0_qNjskE1H-qx6JphgC45mSKQnzUTaaMbwfIAtxkbWYu66mJ-kdvZ5MEzy1shq_bzFXMz4OliBBppj227Os57_ix_0uSDUB6ytzLRP2iIPUyiTfjUjp1MU_XdaJGM0LCgPUaaIwuz2R_5V5G7SQX5ajl0Z6kLJxNJ6qTWIbsoIjJiC9metXTO5-zZcPr8rIVY4RYO9NqRPN3PN4rmH8L0IUIiYIVYRO1SjE"/>
          <img alt="" className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDucvxD_zEvn_MsQTlatsxg-jOc3by-grWpFn5Pb0LmbvuK1AH-IhJWWhmybdB-2oVfjMhJnxg8yZzHNu5rTvsKR4a7lVi34u7fssY8gkuwWy7GQUiCqZqJ7ZwzaNL_xkauGQApLlzbnusXFuoRwIuIW1s0MXKjAbdGexEi6YQRDtYU6VxUzUpEclO6BEsUikWA4XCPhnYnASJUh9qZsvPf_R7siCKANE0elvbV0_iWId7nvGwxJZdN1SuD-jxcr7t0Va2dpVP-hbo"/>
          <div className="h-8 w-8 rounded-full ring-2 ring-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">+4</div>
        </div>
        <p className="text-[10px] text-slate-500 leading-relaxed italic">7 team members currently active in the clinical pathway.</p>
        <div className="p-3 bg-slate-50 rounded-xl">
          <div className="text-[10px] font-bold text-slate-800 mb-1">Informasi</div>
          <div className="h-12 flex items-center justify-center text-[10px] text-slate-300 italic">No pending notifications</div>
        </div>
      </div>
    </div>
  );
};

export default Collaboration;
