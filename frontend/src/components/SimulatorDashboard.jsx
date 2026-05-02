import React, { useState, useMemo, useEffect } from 'react';
import InputForm from './InputForm';
import MetricsCards from './MetricsCards';
import OTDRVisualizer from './OTDRVisualizer';
import { fetchScenarios, submitSimulation } from '../api';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const SimulatorDashboard = () => {
  const { user, logout } = useAuth();
  
  // State for data
  const [scenarios, setScenarios] = useState([]);
  
  // State for inputs
  const [selectedScenario, setSelectedScenario] = useState('');
  const [cableLength, setCableLength] = useState(10); // KM
  const [connectors, setConnectors] = useState(2);
  const [splices, setSplices] = useState([{ position: 2 }, { position: 5 }]);
  
  // State for submission
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState(null); // { type: 'success'|'error', text: '' }

  // Constants based on FO Standards
  const ALPHA = 0.35; // dB/km (e.g. 1310nm)
  const SPLICE_LOSS = 0.1; // dB
  const CONNECTOR_LOSS = 0.5; // dB
  const TRANSMIT_POWER = 0; // dBm

  // Fetch scenarios on mount
  useEffect(() => {
    const loadScenarios = async () => {
      const data = await fetchScenarios();
      setScenarios(data);
    };
    loadScenarios();
  }, []);

  // Determine Target Loss Limit based on selected scenario
  const targetLossLimit = useMemo(() => {
    if (!selectedScenario) return 25; // Default fallback
    const scenario = scenarios.find(s => s.id === parseInt(selectedScenario));
    return scenario ? Number(scenario.target_loss_limit) : 25;
  }, [selectedScenario, scenarios]);

  // Calculate Total Loss
  const totalLoss = useMemo(() => {
    const validSplicesCount = splices.filter(s => s.position > 0 && s.position < cableLength).length;
    
    const lossCable = cableLength * ALPHA;
    const lossSplice = validSplicesCount * SPLICE_LOSS;
    const lossConnector = connectors * CONNECTOR_LOSS;
    
    return lossCable + lossSplice + lossConnector;
  }, [cableLength, connectors, splices]);

  // Handle Form Submission
  const handleSubmit = async () => {
    if (!user || !selectedScenario) return;
    
    setIsSubmitting(true);
    setSubmitMessage(null);
    
    try {
      const payload = {
        scenario_id: parseInt(selectedScenario),
        student_name: user.name,
        cable_length_km: cableLength,
        num_splices: splices.filter(s => s.position > 0 && s.position < cableLength).length,
        num_connectors: connectors,
        wavelength: '1310nm',
        splice_positions: splices.map(s => s.position)
      };
      
      const response = await submitSimulation(payload);
      
      setSubmitMessage({
        type: 'success',
        text: `Berhasil disimpan! Status Link Anda: ${response.data.status.toUpperCase()}`
      });
      
      // Clear message after 5 seconds
      setTimeout(() => setSubmitMessage(null), 5000);
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: error.message || 'Terjadi kesalahan saat menyimpan.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-lab-bg text-slate-200 p-4 md:p-8 font-sans selection:bg-neon-blue/30">
      <div className="max-w-7xl mx-auto space-y-6">
        
        <header className="mb-8 border-b border-slate-700 pb-4 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-green">
              FO Link Budget Simulator
            </h1>
            <p className="text-slate-400 mt-2">Active Node: <span className="text-slate-200 font-medium">{user?.name}</span></p>
          </div>
          <button 
            onClick={logout}
            className="flex items-center text-sm bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-slate-300 px-4 py-2 rounded-lg transition-all"
          >
            <LogOut size={16} className="mr-2" /> Disonnect
          </button>
        </header>

        {submitMessage && (
          <div className={`p-4 rounded-lg mb-6 border ${
            submitMessage.type === 'success' 
              ? 'bg-emerald-900/40 border-emerald-500 text-emerald-200' 
              : 'bg-red-900/40 border-red-500 text-red-200'
          }`}>
            {submitMessage.text}
          </div>
        )}

        <MetricsCards 
          totalLoss={totalLoss} 
          targetLossLimit={targetLossLimit} 
          transmitPower={TRANSMIT_POWER} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <InputForm 
              cableLength={cableLength}
              setCableLength={setCableLength}
              connectors={connectors}
              setConnectors={setConnectors}
              splices={splices}
              setSplices={setSplices}
              scenarios={scenarios}
              selectedScenario={selectedScenario}
              setSelectedScenario={setSelectedScenario}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
            />
          </div>
          <div className="lg:col-span-2">
            <OTDRVisualizer 
              cableLength={cableLength}
              splices={splices}
              connectors={connectors}
              alpha={ALPHA}
            />
          </div>
        </div>

        <footer className="pt-8 pb-4 mt-8 border-t border-slate-700 text-center">
          <p className="text-slate-500 text-sm flex items-center justify-center">
            Dibuat dengan ❤️ oleh Guru TKJ &bull; 
            <a href="https://github.com/wahyusmktel" target="_blank" rel="noopener noreferrer" className="ml-1 text-neon-blue hover:text-neon-green transition-colors font-medium">
              @wahyusmktel
            </a>
          </p>
        </footer>

      </div>
    </div>
  );
};

export default SimulatorDashboard;
