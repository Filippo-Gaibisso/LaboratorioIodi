import React, { useMemo } from 'react';
import { ChemicalElement } from '../types';

interface ElementGridProps {
  elements: ChemicalElement[];
  selectedElements: ChemicalElement[];
  onSelectElement: (element: ChemicalElement) => void;
}

const ElementCard: React.FC<{
  element: ChemicalElement;
  count: number;
  onSelect: () => void;
}> = ({ element, count, onSelect }) => {
  const isSelected = count > 0;
  const selectionClass = isSelected 
    ? 'bg-cyan-500/20 border-cyan-400 ring-2 ring-cyan-400 shadow-lg shadow-cyan-500/50' 
    : 'bg-slate-800/50 border-slate-700 hover:border-cyan-500 hover:bg-slate-700/50';

  return (
    <button
      onClick={onSelect}
      className={`relative p-2 rounded-lg border text-center transition-all duration-200 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-fuchsia-400 ${selectionClass}`}
    >
      <div className="absolute top-1 left-2 text-xs text-slate-400">{element.atomicNumber}</div>
       {isSelected && (
        <div className="absolute top-0 right-0 -mt-2 -mr-2 w-5 h-5 bg-fuchsia-500 rounded-full flex items-center justify-center text-xs font-bold text-white ring-2 ring-slate-900">
          {count}
        </div>
      )}
      <div className="text-2xl sm:text-3xl font-bold font-display">{element.symbol}</div>
      <div className="text-xs truncate text-slate-300">{element.name}</div>
    </button>
  );
};

const ElementGrid: React.FC<ElementGridProps> = ({ elements, selectedElements, onSelectElement }) => {
  // Optimization: Create a frequency map of selected elements to avoid
  // repeatedly filtering the array inside the loop.
  const selectedCounts = useMemo(() => {
    const counts: { [key: string]: number } = {};
    for (const element of selectedElements) {
      counts[element.symbol] = (counts[element.symbol] || 0) + 1;
    }
    return counts;
  }, [selectedElements]);

  return (
    <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 backdrop-blur-sm">
      <h2 className="text-xl font-bold mb-4 text-cyan-300 font-display">Tavola degli Elementi</h2>
      <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-2 sm:gap-3">
        {elements.map(element => {
          const count = selectedCounts[element.symbol] || 0;
          return (
            <ElementCard
              key={element.symbol}
              element={element}
              count={count}
              onSelect={() => onSelectElement(element)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ElementGrid;