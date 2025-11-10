import React from 'react';
import { ChemicalElement } from '../types';

interface LabBenchProps {
  selectedElements: ChemicalElement[];
  onCombine: () => void;
  onClear: () => void;
  onRemoveElement: (index: number) => void;
  isLoading: boolean;
}

const LabBench: React.FC<LabBenchProps> = ({ selectedElements, onCombine, onClear, onRemoveElement, isLoading }) => {
  const canCombine = selectedElements.length >= 2;

  return (
    <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 backdrop-blur-sm sticky bottom-0">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-auto flex-grow">
          <h3 className="text-lg font-bold text-cyan-300 mb-2 font-display">Banco di Lavoro</h3>
          <div className="h-16 flex items-center gap-2 bg-slate-900/70 p-2 rounded-md border border-slate-600 overflow-x-auto">
            {selectedElements.length > 0 ? (
              selectedElements.map((el, index) => (
                <button 
                  key={`${el.symbol}-${index}`} 
                  onClick={() => onRemoveElement(index)}
                  className="flex-shrink-0 w-12 h-12 flex flex-col items-center justify-center bg-slate-700 rounded-md font-bold text-cyan-300 hover:bg-red-500/50 hover:text-white transition-colors"
                  title={`Rimuovi ${el.name}`}
                  aria-label={`Rimuovi ${el.name}`}
                >
                  <span className="text-xl font-display">{el.symbol}</span>
                </button>
              ))
            ) : (
              <p className="text-slate-500 text-sm px-2">Seleziona degli elementi da combinare...</p>
            )}
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           <button
            onClick={onClear}
            disabled={isLoading || selectedElements.length === 0}
            className="h-16 px-4 py-2 rounded-lg bg-slate-600 hover:bg-slate-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold transition-colors"
          >
            Pulisci
          </button>
          <button
            onClick={onCombine}
            disabled={isLoading || !canCombine}
            className="h-16 w-full sm:w-40 flex items-center justify-center text-xl font-bold rounded-lg bg-fuchsia-600 hover:bg-fuchsia-500 text-white transition-all duration-200 ease-in-out shadow-lg shadow-fuchsia-600/30 disabled:bg-slate-700 disabled:text-slate-500 disabled:shadow-none disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100"
          >
            {isLoading ? (
              <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              'COMBINA!'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LabBench;