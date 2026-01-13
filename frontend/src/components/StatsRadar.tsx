import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { UserStats } from '../types';
import { STATS_LABELS } from '../constants/config';

interface Props {
  stats: UserStats;
}

const StatsRadar: React.FC<Props> = ({ stats }) => {
  const data = [
    { subject: STATS_LABELS.cognition, value: stats.cognition },
    { subject: STATS_LABELS.vitality, value: stats.vitality },
    { subject: STATS_LABELS.charisma, value: stats.charisma },
    { subject: STATS_LABELS.grit, value: stats.grit },
    { subject: STATS_LABELS.flow, value: stats.flow },
  ];

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} 
          />
          <Radar
            name="Stats"
            dataKey="value"
            stroke="#06b6d4"
            fill="#06b6d4"
            fillOpacity={0.4}
            animationBegin={0}
            animationDuration={1500}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatsRadar;