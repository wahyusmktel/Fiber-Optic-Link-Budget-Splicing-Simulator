import React from 'react';
import { Activity, Zap, CheckCircle, AlertTriangle } from 'lucide-react';

const MetricsCards = ({ totalLoss, targetLossLimit, transmitPower }) => {
  const isOk = totalLoss <= targetLossLimit;
  const receivePower = transmitPower - totalLoss;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Total Loss Card */}
      <div className="bg-lab-panel rounded-xl border border-slate-700 p-5 shadow-lg flex items-center">
        <div className="p-3 rounded-full bg-slate-800 border border-slate-700 text-neon-blue mr-4">
          <Activity size={24} />
        </div>
        <div>
          <p className="text-sm text-slate-400">Total Loss</p>
          <div className="flex items-baseline">
            <h3 className="text-2xl font-bold text-slate-100">{totalLoss.toFixed(2)}</h3>
            <span className="text-sm text-slate-500 ml-1">dB</span>
          </div>
        </div>
      </div>

      {/* Receive Power Card */}
      <div className="bg-lab-panel rounded-xl border border-slate-700 p-5 shadow-lg flex items-center">
        <div className="p-3 rounded-full bg-slate-800 border border-slate-700 text-amber-400 mr-4">
          <Zap size={24} />
        </div>
        <div>
          <p className="text-sm text-slate-400">Receive Power</p>
          <div className="flex items-baseline">
            <h3 className="text-2xl font-bold text-slate-100">{receivePower.toFixed(2)}</h3>
            <span className="text-sm text-slate-500 ml-1">dBm</span>
          </div>
        </div>
      </div>

      {/* Status Card */}
      <div className={`rounded-xl border p-5 shadow-lg flex items-center transition-colors ${
        isOk 
          ? 'bg-emerald-900/20 border-emerald-500/30' 
          : 'bg-red-900/20 border-red-500/30'
      }`}>
        <div className={`p-3 rounded-full mr-4 ${
          isOk ? 'bg-emerald-900/50 text-neon-green' : 'bg-red-900/50 text-neon-red'
        }`}>
          {isOk ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
        </div>
        <div>
          <p className="text-sm text-slate-400">Link Status</p>
          <h3 className={`text-xl font-bold ${isOk ? 'text-neon-green' : 'text-neon-red'}`}>
            {isOk ? 'LINK OK' : 'SIGNAL LOSS'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {isOk ? `Di bawah batas aman (${targetLossLimit} dB)` : `Melebihi batas (${targetLossLimit} dB)`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MetricsCards;
