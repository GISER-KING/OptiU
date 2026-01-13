import React, { useState } from 'react';
import { Task, UserStats } from '../types';
import { taskApi } from '../api';
import StatsRadar from '../components/StatsRadar';
import { CATEGORY_COLORS } from '../constants/config';
import { Terminal, Database, Activity, Target } from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../constants/config';

const Dashboard: React.FC = () => {
  const [userInput, setUserInput] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<UserStats>({
    id: 1, username: 'OptiUser',
    cognition: 15, vitality: 12, charisma: 10, grit: 18, flow: 8,
    o_coin_balance: 240
  });

  const handleParse = async () => {
    try {
      const res = await taskApi.parseTasks(userInput);
      setTasks(prev => [...prev, ...res.data]);
      setUserInput('');
    } catch (err) {
      console.error("AI Parsing failed", err);
    }
  };

  const handleComplete = async (id: number) => {
    try {
      const res = await taskApi.completeTask(id);
      setStats(res.data);
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      console.error("Complete task failed", err);
    }
  };

  const collectIncome = async () => {
    try {
        const res = await axios.post(`${API_BASE_URL}/economy/collect-daily-income`);
        setStats(res.data);
    } catch (err) {
        console.error(err);
    }
  }

  return (
    <div className="w-full space-y-4 md:space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/5 pb-6 gap-4">
        <div>
          <h2 className="text-[10px] font-mono text-cyan-500 mb-1 tracking-tighter uppercase">OPERATOR: {stats.username}</h2>
          <h1 className="text-2xl md:text-4xl font-black text-white tracking-tighter">CENTRAL_COMMAND</h1>
        </div>
        <div className="flex flex-row md:flex-col items-center md:items-end gap-2 w-full md:w-auto justify-between md:justify-end">
            <div className="bg-slate-800/50 border border-cyan-500/30 px-4 md:px-6 py-2 rounded-lg text-cyan-400 font-black shadow-[0_0_15px_rgba(6,182,212,0.1)] text-xs md:text-base">
              <span className="text-[9px] text-slate-500 mr-2 font-mono uppercase hidden sm:inline">Credits:</span> 
              {stats.o_coin_balance.toFixed(1)} O-COIN
            </div>
            <button 
                onClick={collectIncome}
                className="text-[9px] md:text-[10px] font-mono text-slate-400 hover:text-white transition-colors border border-white/10 px-2 py-1 rounded md:border-none"
            >
                [SYNC_DAILY_INCOME]
            </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8">
        {/* Stats Radar */}
        <div className="lg:col-span-5 w-full">
          <div className="bg-slate-900/50 border border-white/10 p-4 md:p-8 rounded-2xl md:rounded-3xl backdrop-blur-sm relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 md:opacity-10">
                <Activity className="w-16 h-16 md:w-24 md:h-24 text-white" />
            </div>
            <h2 className="text-sm md:text-xl font-bold mb-4 md:mb-6 text-white flex items-center gap-2 italic uppercase tracking-widest">
              <Database className="w-4 h-4 md:w-5 md:h-5 text-cyan-500" />
              Digital_Twin_Stats
            </h2>
            <div className="w-full aspect-square md:aspect-auto">
              <StatsRadar stats={stats} />
            </div>
          </div>
        </div>

        {/* Action Hub */}
        <div className="lg:col-span-7 w-full">
          <div className="bg-slate-900/50 border border-white/10 p-4 md:p-8 rounded-2xl md:rounded-3xl backdrop-blur-sm">
            <h2 className="text-sm md:text-xl font-bold mb-4 md:mb-6 text-white flex items-center gap-2 italic uppercase tracking-widest">
              <Terminal className="w-4 h-4 md:w-5 md:h-5 text-purple-500" />
              Action_Hub
            </h2>
            <div className="flex flex-col sm:flex-row gap-3 mb-6 md:mb-8">
              <input
                className="flex-1 bg-slate-800/50 border border-white/5 rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:ring-1 ring-cyan-500 transition-all placeholder:text-slate-600 font-mono text-xs md:text-sm"
                placeholder="PROMPT: input objective..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
              />
              <button 
                onClick={handleParse}
                className="bg-cyan-600 hover:bg-cyan-400 text-white font-black px-6 md:px-8 py-3 md:py-0 rounded-xl md:rounded-2xl transition-all shadow-lg shadow-cyan-500/20 active:scale-95 text-sm"
              >
                DEPLOY
              </button>
            </div>

            <div className="grid gap-3 md:gap-4">
              {tasks.length === 0 && (
                  <div className="py-12 text-center text-slate-600 font-mono text-xs border border-dashed border-white/5 rounded-2xl">
                      AWAITING_OBJECTIVES...
                  </div>
              )}
              {tasks.map(task => (
                <div key={task.id} className="group relative">
                  <div className="absolute -inset-0.5 bg-cyan-500 rounded-2xl opacity-0 group-hover:opacity-10 transition duration-300"></div>
                  <div className="relative flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-2xl">
                    <div className="flex items-center gap-4">
                        <div className={`w-1 h-10 rounded-full ${CATEGORY_COLORS[task.category] || 'bg-slate-500'}`}></div>
                        <div>
                        <div className="flex items-center gap-2">
                            <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                                {task.category}
                            </span>
                            <span className="text-[9px] font-mono text-cyan-600">XP+{task.exp_reward}</span>
                        </div>
                        <h3 className="font-bold text-slate-200 mt-1">{task.task_name}</h3>
                        </div>
                    </div>
                    <button 
                        onClick={() => handleComplete(task.id)}
                        className="p-3 bg-slate-800 rounded-xl text-cyan-500 hover:bg-cyan-500 hover:text-white transition-all group-hover:scale-110"
                    >
                        <Target className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;