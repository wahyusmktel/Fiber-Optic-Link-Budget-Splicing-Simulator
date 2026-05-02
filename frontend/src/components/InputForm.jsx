import React from 'react';
import { Plus, Trash2, Save, Loader2 } from 'lucide-react';

const InputForm = ({ 
  cableLength, 
  setCableLength, 
  connectors, 
  setConnectors, 
  splices, 
  setSplices,
  scenarios,
  selectedScenario,
  setSelectedScenario,
  onSubmit,
  isSubmitting
}) => {

  const handleAddSplice = () => {
    setSplices([...splices, { position: 0 }]);
  };

  const handleRemoveSplice = (index) => {
    const newSplices = splices.filter((_, i) => i !== index);
    setSplices(newSplices);
  };

  const handleSpliceChange = (index, value) => {
    const newSplices = [...splices];
    newSplices[index].position = Number(value);
    setSplices(newSplices);
  };

  const handleScenarioChange = (e) => {
    const id = e.target.value;
    setSelectedScenario(id);
    // Auto-update cable length if a scenario is selected
    const scenario = scenarios.find(s => s.id === parseInt(id));
    if (scenario) {
      setCableLength(Number(scenario.cable_length_km));
    }
  };

  return (
    <div className="bg-lab-panel rounded-xl border border-slate-700 p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-4 flex items-center text-slate-100">
        <span className="bg-neon-blue w-2 h-6 mr-3 rounded-sm"></span>
        Data Portofolio
      </h2>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">Pilih Skenario Tugas</label>
          <select 
            value={selectedScenario}
            onChange={handleScenarioChange}
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-colors appearance-none"
          >
            <option value="">-- Pilih Skenario --</option>
            {scenarios.map(s => (
              <option key={s.id} value={s.id}>
                {s.title} (Target: &lt;{s.target_loss_limit} dB)
              </option>
            ))}
          </select>
        </div>
      </div>

      <hr className="border-slate-700 mb-6" />
      
      <h2 className="text-xl font-bold mb-4 flex items-center text-slate-100">
        <span className="bg-neon-green w-2 h-6 mr-3 rounded-sm"></span>
        Konfigurasi Jaringan
      </h2>

      <div className="space-y-6">
        {/* Cable Length */}
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">Panjang Kabel Total (KM)</label>
          <input 
            type="number" 
            min="0" step="0.1"
            value={cableLength}
            onChange={(e) => setCableLength(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-colors"
          />
        </div>

        {/* Connectors */}
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1">Jumlah Konektor</label>
          <input 
            type="number" 
            min="0"
            value={connectors}
            onChange={(e) => setConnectors(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-colors"
          />
          <p className="text-xs text-slate-500 mt-1">Biasanya minimal 2 (ujung ke ujung).</p>
        </div>

        <hr className="border-slate-700" />

        {/* Splices */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="block text-sm font-medium text-slate-400">Titik Sambungan (Splice)</label>
            <button 
              onClick={handleAddSplice}
              className="flex items-center text-sm bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-md transition-colors"
            >
              <Plus size={16} className="mr-1" /> Tambah Splice
            </button>
          </div>
          
          {splices.length === 0 ? (
            <p className="text-sm text-slate-500 italic">Tidak ada sambungan di jalur ini.</p>
          ) : (
            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-2">
              {splices.map((splice, index) => (
                <div key={index} className="flex items-center space-x-3 bg-slate-800/50 p-2 rounded-lg border border-slate-700/50">
                  <span className="text-xs font-bold text-slate-500 w-6">{index + 1}.</span>
                  <div className="flex-1 flex items-center">
                    <input 
                      type="number" 
                      min="0" step="0.1"
                      value={splice.position}
                      onChange={(e) => handleSpliceChange(index, e.target.value)}
                      className="w-24 bg-slate-900 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-slate-100 focus:outline-none focus:border-neon-blue"
                    />
                    <span className="text-sm text-slate-400 ml-2">KM</span>
                  </div>
                  <button 
                    onClick={() => handleRemoveSplice(index)}
                    className="text-slate-500 hover:text-neon-red p-1.5 rounded-md hover:bg-slate-700 transition-colors"
                    title="Hapus Splice"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button 
            onClick={onSubmit}
            disabled={isSubmitting || !selectedScenario}
            className="w-full flex justify-center items-center bg-neon-blue hover:bg-blue-600 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-blue-900/20"
          >
            {isSubmitting ? (
              <><Loader2 className="animate-spin mr-2" size={20} /> Menyimpan...</>
            ) : (
              <><Save className="mr-2" size={20} /> Simpan Hasil Simulasi</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InputForm;
