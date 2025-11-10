
import React, { useState, useCallback } from 'react';
import { ChemicalElement, DiscoveredCompound, IodiState, GeminiErrorResponse } from './types';
import { ELEMENTS } from './constants';
import { combineElements } from './services/geminiService';
import ElementGrid from './components/ElementGrid';
import LabBench from './components/LabBench';
import IodiPanel from './components/IodiPanel';

function App() {
  const [selectedElements, setSelectedElements] = useState<ChemicalElement[]>([]);
  const [discoveredCompounds, setDiscoveredCompounds] = useState<DiscoveredCompound[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [iodiState, setIodiState] = useState<IodiState>({
    type: 'welcome',
    message: "Ciao! Sono Iodì, la tua guida in questo fantastico laboratorio! Scegli due o più elementi e premi 'Combina!' per vedere cosa succede!",
  });

  const handleSelectElement = useCallback((element: ChemicalElement) => {
    // Permette di aggiungere lo stesso elemento più volte
    setSelectedElements(prev => [...prev, element]);
  }, []);

  const handleRemoveElement = useCallback((indexToRemove: number) => {
    setSelectedElements(prev => prev.filter((_, index) => index !== indexToRemove));
  }, []);

  const handleCombine = useCallback(async () => {
    if (isLoading || selectedElements.length < 2) {
      if (selectedElements.length < 2) {
        setIodiState({type: 'info', message: "Devi scegliere almeno due elementi per tentare una combinazione, scienziato!"});
      }
      return;
    }
    
    setIsLoading(true);
    setIodiState({ type: 'loading', message: "Mmmh, vediamo cosa succede mescolando questi elementi... Un attimo di pazienza!" });

    try {
      const elementNames = selectedElements.map(el => el.name);
      const result = await combineElements(elementNames);

      // FIX: Using an explicit `=== false` check helps TypeScript correctly narrow
      // the `result` type to `GeminiErrorResponse` within this block.
      if (result.success === false) {
        setIodiState({ type: 'error', message: (result as GeminiErrorResponse).message });
      } else {
        const isNewDiscovery = !discoveredCompounds.some(c => c.formula === result.compound.formula);
        if (isNewDiscovery) {
          setDiscoveredCompounds(prev => [result.compound, ...prev]);
        }
        setIodiState({ 
          type: 'success', 
          message: result.compound.description,
          compound: result.compound,
        });
      }
    } catch (error) {
      setIodiState({ type: 'error', message: 'Oh-oh! C\'è stato un piccolo corto circuito nei miei sistemi. Riprova tra un momento!' });
    } finally {
      setIsLoading(false);
      setSelectedElements([]);
    }
  }, [isLoading, selectedElements, discoveredCompounds]);
  
  const handleClearSelection = useCallback(() => {
    setSelectedElements([]);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(56,189,248,0.3),rgba(255,255,255,0))] p-4 sm:p-6 lg:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cyan-300 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] font-display">
          Il Laboratorio della Iodì
        </h1>
        <p className="text-slate-400 mt-2">Crea composti e scopri i segreti della chimica!</p>
      </header>
      
      <main className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-7xl mx-auto">
        <div className="lg:col-span-3 flex flex-col gap-6">
          <ElementGrid 
            elements={ELEMENTS}
            selectedElements={selectedElements}
            onSelectElement={handleSelectElement}
          />
          <LabBench 
            selectedElements={selectedElements}
            onCombine={handleCombine}
            onClear={handleClearSelection}
            onRemoveElement={handleRemoveElement}
            isLoading={isLoading}
          />
        </div>
        
        <div className="lg:col-span-2">
          <IodiPanel 
            iodiState={iodiState}
            discoveredCompounds={discoveredCompounds}
          />
        </div>
      </main>
    </div>
  );
}

export default App;