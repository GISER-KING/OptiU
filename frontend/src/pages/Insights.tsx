import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../constants/config';
import { Brain, Zap, Target } from 'lucide-react';

interface InsightReport {
  insight: string;
  action: string;
}

const Insights: React.FC = () => {
  const [report, setReport] = useState<InsightReport | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/insights/report`);
      setReport(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (
    <div className="w-full space-y-6 md:space-y-8 animate-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-2xl md:text-3xl font-black text-white tracking-widest flex items-center gap-4">
          <Brain className="w-8 h-8 md:w-10 md:h-10 text-purple-500 animate-pulse" />
          INSIGHT_CORE
        </h2>
        <button 
          onClick={fetchReport}
          className="text-[10px] font-mono text-cyan-500 border border-cyan-500/30 px-4 py-2 rounded hover:bg-cyan-500/10 transition-all w-full sm:w-auto text-center"
        >
          REFRESH_SCAN()
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
        {/* Insight Section */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-slate-900 border border-white/10 p-6 md:p-8 rounded-2xl min-h-[250px] md:min-h-[300px] flex flex-col">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <Zap className="text-yellow-500 w-5 h-5" />
              <span className="text-[10px] md:text-sm font-mono text-slate-400">DATA_ANOMALY_DETECTION</span>
            </div>
            
            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="w-8 h-8 md:w-12 md:h-12 border-2 md:border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
              </div>
            ) : (
              <p className="text-base md:text-lg leading-relaxed text-slate-200 font-medium italic">
                "{report?.insight}"
              </p>
            )}
            
            <div className="mt-auto pt-4 md:pt-6 border-t border-white/5">
              <div className="text-[9px] md:text-[10px] font-mono text-purple-500 uppercase">SYSTEM_STATUS: ANALYZED</div>
            </div>
          </div>
        </div>

        {/* Action Section */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-emerald-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-slate-900 border border-white/10 p-6 md:p-8 rounded-2xl min-h-[250px] md:min-h-[300px] flex flex-col">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <Target className="text-cyan-500 w-5 h-5" />
              <span className="text-[10px] md:text-sm font-mono text-slate-400">OPTIMIZATION_PROTOCOL</span>
            </div>
            
            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-cyan-500 font-mono animate-pulse text-xs">SCANNING...</div>
              </div>
            ) : (
              <div className="bg-cyan-500/5 border border-cyan-500/20 p-4 md:p-6 rounded-xl">
                <p className="text-cyan-400 font-bold text-sm md:text-base">
                  {report?.action}
                </p>
              </div>
            )}

            <div className="mt-auto pt-4 md:pt-6 border-t border-white/5 flex justify-between items-center">
              <div className="text-[9px] md:text-[10px] font-mono text-cyan-500">LEVEL: ALPHA_PRIORITY</div>
              <div className="text-[9px] md:text-[10px] font-mono text-slate-600 tracking-tighter italic">OPT-U_OS_V1.0</div>
            </div>
          </div>
        </div>
      </div>


      {/* Background Decoration */}
      <div className="fixed bottom-0 right-0 p-12 opacity-5 pointer-events-none">
        <div className="text-[120px] font-black text-white select-none leading-none">
          INSIGHT
        </div>
      </div>
    </div>
  );
};

export default Insights;
