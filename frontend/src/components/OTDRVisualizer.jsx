import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
  Label
} from 'recharts';

const OTDRVisualizer = ({ cableLength, splices, connectors, alpha = 0.35 }) => {
  // Generate data points for the OTDR curve
  const data = useMemo(() => {
    if (cableLength <= 0) return [];

    const pts = [];
    const SPLICE_LOSS = 0.1;
    const CONNECTOR_LOSS = 0.5;

    // Start at km 0
    let currentKm = 0;
    // Assume start power is 0 dB reference
    let currentPower = 0;

    // First Connector (start point)
    currentPower -= CONNECTOR_LOSS;
    pts.push({ km: 0, power: currentPower, type: 'Connector (Start)' });

    // Sort splices by position
    const sortedSplices = [...splices]
      .filter(s => s.position > 0 && s.position < cableLength)
      .sort((a, b) => a.position - b.position);

    for (let i = 0; i < sortedSplices.length; i++) {
      const spliceKm = sortedSplices[i].position;
      
      // Distance from last point to this splice
      const distance = spliceKm - currentKm;
      
      // Power right before the splice (linear attenuation)
      currentPower -= (distance * alpha);
      pts.push({ km: spliceKm, power: currentPower, type: 'Cable' });

      // Power right after the splice (step drop)
      currentPower -= SPLICE_LOSS;
      pts.push({ km: spliceKm, power: currentPower, type: 'Splice' });

      currentKm = spliceKm;
    }

    // End point
    const remainingDistance = cableLength - currentKm;
    currentPower -= (remainingDistance * alpha);
    pts.push({ km: cableLength, power: currentPower, type: 'Cable (End)' });

    // End Connector
    currentPower -= CONNECTOR_LOSS;
    pts.push({ km: cableLength, power: currentPower, type: 'Connector (End)' });

    return pts;
  }, [cableLength, splices, connectors, alpha]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload;
      return (
        <div className="bg-slate-800 border border-slate-600 p-3 rounded-lg shadow-xl">
          <p className="text-slate-300 text-sm font-medium mb-1">
            Jarak: <span className="text-neon-blue font-bold">{Number(label).toFixed(2)} KM</span>
          </p>
          <p className="text-slate-300 text-sm font-medium mb-1">
            Power: <span className="text-neon-red font-bold">{Number(dataPoint.power).toFixed(2)} dB</span>
          </p>
          <p className="text-xs text-slate-500 mt-2 bg-slate-900 inline-block px-2 py-1 rounded">
            {dataPoint.type}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-lab-panel rounded-xl border border-slate-700 p-6 shadow-lg h-full min-h-[400px] flex flex-col">
      <h2 className="text-xl font-bold mb-4 flex items-center text-slate-100">
        <span className="bg-neon-green w-2 h-6 mr-3 rounded-sm"></span>
        OTDR Trace
      </h2>
      
      <div className="flex-1 w-full bg-slate-900/50 rounded-lg border border-slate-700/50 p-4 pt-8">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 5, right: 30, left: 0, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis 
                dataKey="km" 
                type="number" 
                domain={[0, cableLength]} 
                stroke="#64748b"
                tick={{ fill: '#94a3b8' }}
              >
                <Label value="Jarak (KM)" offset={-10} position="insideBottom" fill="#94a3b8" />
              </XAxis>
              <YAxis 
                stroke="#64748b"
                tick={{ fill: '#94a3b8' }}
                domain={['auto', 'auto']}
              >
                <Label value="Power (dB)" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} fill="#94a3b8" />
              </YAxis>
              <Tooltip content={<CustomTooltip />} />
              
              <Line 
                type="stepAfter" // 'stepAfter' gives the vertical drop effect
                dataKey="power" 
                stroke="#10b981" // neon-green
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, fill: "#10b981", stroke: "#0f172a", strokeWidth: 2 }}
                animationDuration={500}
              />
              
              {/* Highlight Splice Points */}
              {data.filter(d => d.type === 'Splice').map((entry, index) => (
                <ReferenceDot 
                  key={`splice-${index}`} 
                  x={entry.km} 
                  y={entry.power} 
                  r={4} 
                  fill="#ef4444" 
                  stroke="#ef4444" 
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500">
            Masukkan panjang kabel untuk melihat grafik
          </div>
        )}
      </div>
    </div>
  );
};

export default OTDRVisualizer;
