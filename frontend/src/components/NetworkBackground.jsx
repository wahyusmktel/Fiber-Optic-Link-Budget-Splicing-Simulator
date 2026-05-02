import React from 'react';
import { motion } from 'framer-motion';

const NetworkBackground = () => {
  // Generate random nodes
  const nodes = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100, // percentage
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 10 + 10,
  }));

  // Generate some connections
  const lines = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      // Connect if close enough
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 15) {
        lines.push({ id: `${i}-${j}`, start: nodes[i], end: nodes[j] });
      }
    }
  }

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-lab-bg">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#0a0f1c] to-slate-900" />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px] mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[100px] mix-blend-screen" />

      {/* Network Nodes & Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-30">
        {lines.map((line) => (
          <motion.line
            key={line.id}
            x1={`${line.start.x}%`}
            y1={`${line.start.y}%`}
            x2={`${line.end.x}%`}
            y2={`${line.end.y}%`}
            stroke="#3b82f6" // neon-blue
            strokeWidth="0.5"
            initial={{ opacity: 0.1 }}
            animate={{ 
              opacity: [0.1, 0.5, 0.1],
              strokeWidth: [0.5, 1, 0.5]
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
        
        {nodes.map((node) => (
          <motion.circle
            key={node.id}
            cx={`${node.x}%`}
            cy={`${node.y}%`}
            r={node.size}
            fill="#10b981" // neon-green
            initial={{ opacity: 0.2, scale: 0.8 }}
            animate={{ 
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{
              duration: node.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          />
        ))}
      </svg>
    </div>
  );
};

export default NetworkBackground;
