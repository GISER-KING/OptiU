import React, { useState } from 'react'
import Dashboard from './pages/Dashboard'
import SkillTree from './pages/SkillTree'
import Insights from './pages/Insights'
import Resume from './pages/Resume'

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'skills' | 'insights' | 'resume'>('dashboard')

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Sci-Fi Nav Bar - Fixed & Responsive */}
      <nav className="border-b border-cyan-500/20 bg-slate-900/80 backdrop-blur-xl sticky top-0 z-50 w-full">
        <div className="w-full px-4 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-6 h-6 bg-cyan-500 rounded-sm rotate-45 animate-pulse shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
            <span className="text-lg font-black tracking-tighter text-white uppercase italic hidden sm:block">
              Opti<span className="text-cyan-400 font-normal">u</span>
            </span>
          </div>
          
          {/* Scrollable Nav on Mobile */}
          <div className="flex gap-4 lg:gap-8 overflow-x-auto no-scrollbar mask-fade-edges h-full items-center px-4">
            {[
              { id: 'dashboard', label: 'DATA_CENTER' },
              { id: 'skills', label: 'SKILL_NAV' },
              { id: 'insights', label: 'INSIGHT' },
              { id: 'resume', label: 'RESUME_GEN' }
            ].map((item) => (
              <button 
                key={item.id}
                onClick={() => setCurrentPage(item.id as any)}
                className={`text-[10px] font-black tracking-widest transition-all whitespace-nowrap py-2 border-b-2 ${
                  currentPage === item.id 
                    ? 'text-cyan-400 border-cyan-400' 
                    : 'text-slate-500 border-transparent hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content - Fully Adaptive */}
      <main className="w-full p-4 md:p-8 lg:p-12 transition-all duration-500">
        <div className="mx-auto w-full">
          {currentPage === 'dashboard' ? <Dashboard /> : 
           currentPage === 'skills' ? <SkillTree /> : 
           currentPage === 'insights' ? <Insights /> : <Resume />}
        </div>
      </main>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .mask-fade-edges {
          mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
        }
      `}</style>
    </div>
  )
}

export default App