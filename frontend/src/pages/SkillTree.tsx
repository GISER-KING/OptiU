import React, { useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../constants/config';

interface SkillNode {
  name: string;
  type: string;
}

interface Phase {
  phase_name: string;
  nodes: SkillNode[];
}

const SkillTree: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState<Phase[] | null>(null);

  const generateTree = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/skills/generate`, { goal });
      setRoadmap(res.data.roadmap);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full space-y-6 md:space-y-8 animate-in fade-in duration-700">
      <div className="relative p-5 md:p-8 rounded-2xl bg-slate-900 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.1)] overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#06b6d4 1px, transparent 1px), linear-gradient(90deg, #06b6d4 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <h2 className="text-xl md:text-2xl font-black text-white mb-6 flex items-center gap-3">
          <span className="w-2 h-6 md:h-8 bg-cyan-500"></span>
          SKILL_NAVIGATOR
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 relative z-10">
          <input 
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:ring-2 ring-cyan-500 transition-all placeholder:text-slate-500 text-sm"
            placeholder="Target role (e.g., AI Engineer)..."
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
          <button 
            onClick={generateTree}
            disabled={loading}
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-8 py-3 sm:py-0 rounded-xl transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50 text-sm whitespace-nowrap"
          >
            {loading ? 'CALCULATING...' : 'INITIALIZE'}
          </button>
        </div>
      </div>

      {roadmap && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {roadmap.map((phase, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-b from-cyan-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative bg-slate-900 p-6 rounded-2xl border border-white/5 h-full">
                <div className="text-[10px] text-cyan-500 font-mono mb-2">PHASE_0{idx + 1}</div>
                <h3 className="text-xl font-bold text-white mb-4">{phase.phase_name}</h3>
                <div className="space-y-3">
                  {phase.nodes.map((node, nIdx) => (
                    <div key={nIdx} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5 hover:border-cyan-500/50 transition-colors">
                      <div className={`w-2 h-2 rounded-full ${node.type === 'Project' ? 'bg-purple-500 shadow-[0_0_8px_#a855f7]' : 'bg-cyan-500 shadow-[0_0_8px_#06b6d4]'}`}></div>
                      <span className="text-sm text-slate-300">{node.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillTree;
