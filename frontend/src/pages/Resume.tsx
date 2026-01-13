import React, { useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../constants/config';
import { FileText, Download, ShieldCheck } from 'lucide-react';

const Resume: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const generateResume = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/resume/generate`);
      setContent(res.data.content);
    } catch (err: any) {
      alert(err.response?.data?.detail || "生成失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full space-y-8 animate-in zoom-in-95 duration-500">
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter flex items-center gap-3">
            <FileText className="text-cyan-500" />
            RESUME_BUILDER
          </h2>
          <p className="text-slate-500 text-xs mt-1 font-mono">POWERED_BY_BEHAVIOR_LOGS // STAR_METHOD_v2.0</p>
        </div>
        <button 
          onClick={generateResume}
          disabled={loading}
          className="bg-white text-black font-black px-6 py-3 rounded-full hover:bg-cyan-400 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          {loading ? 'COMPILING...' : 'GENERATE_RESUME'}
        </button>
      </div>

      {content ? (
        <div className="relative p-12 bg-slate-900/50 border border-cyan-500/20 rounded-3xl backdrop-blur-xl shadow-[0_0_50px_rgba(6,182,212,0.1)]">
          {/* Holographic lines */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
          
          <div className="flex justify-between mb-8">
            <div className="flex items-center gap-2 text-cyan-500">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-[10px] font-mono font-bold tracking-[0.3em]">VERIFIED_DATA_CHAIN</span>
            </div>
            <div className="text-[10px] font-mono text-slate-500">CONFIDENTIAL // OPTIU_PERSONAL_DATA</div>
          </div>

          <div className="prose prose-invert max-w-none">
            <div className="whitespace-pre-wrap text-lg leading-relaxed text-slate-300 font-serif">
              {content}
            </div>
          </div>

          <div className="mt-12 flex justify-end gap-4">
             <button className="flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-cyan-500 transition-colors">
               <Download className="w-4 h-4" /> EXPORT_PDF
             </button>
          </div>
        </div>
      ) : (
        <div className="h-96 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center text-slate-600">
          <FileText className="w-16 h-16 mb-4 opacity-20" />
          <p className="font-mono text-sm">AWAITING_INITIALIZATION...</p>
        </div>
      )}
    </div>
  );
};

export default Resume;
