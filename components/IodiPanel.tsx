import React, { useRef, useEffect } from 'react';
import { DiscoveredCompound, IodiState, IodiResponseType } from '../types';

const IodiAvatar: React.FC<{ type: IodiResponseType }> = ({ type }) => {
  const colorClasses: Record<IodiResponseType, string> = {
    welcome: 'border-cyan-400 shadow-cyan-400/50',
    loading: 'border-slate-500 shadow-slate-500/50 animate-pulse',
    success: 'border-green-400 shadow-green-400/50',
    error: 'border-red-400 shadow-red-400/50',
    info: 'border-yellow-400 shadow-yellow-400/50',
  };

  return (
    <div className={`flex-shrink-0 w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center border-4 shadow-lg transition-colors ${colorClasses[type]}`}>
      <span className="text-3xl font-bold font-display text-white">Iodì</span>
    </div>
  );
};

const ResponseBubble: React.FC<{ iodiState: IodiState }> = ({ iodiState }) => {
    const colorClasses: Record<IodiResponseType, string> = {
        welcome: 'bg-slate-700/50',
        loading: 'bg-slate-700/50',
        success: 'bg-green-500/20',
        error: 'bg-red-500/20',
        info: 'bg-yellow-500/20',
    };

    return (
        <div className={`p-4 rounded-lg min-h-[100px] transition-colors ${colorClasses[iodiState.type]}`}>
            {iodiState.type === 'success' && iodiState.compound && (
                <div className="mb-2">
                    <span className="font-bold text-lg text-green-300">{iodiState.compound.name}</span>
                    <span className="ml-2 font-mono text-green-400 bg-slate-800 px-2 py-1 rounded-md">{iodiState.compound.formula}</span>
                </div>
            )}
            <p className="text-slate-300">{iodiState.message}</p>
        </div>
    );
}

const DiscoveryLog: React.FC<{ compounds: DiscoveredCompound[] }> = ({ compounds }) => {
  const logRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Scroll to top to show the latest discovery
    if (logRef.current) {
      logRef.current.scrollTop = 0;
    }
  }, [compounds]);

  return (
    <div className="flex-grow bg-slate-900/50 p-4 rounded-b-xl border-t border-slate-700">
      <h3 className="text-lg font-bold mb-3 text-cyan-300 font-display">Scoperte Recenti</h3>
      {compounds.length > 0 ? (
        <ul ref={logRef} className="space-y-3 max-h-64 overflow-y-auto pr-2">
          {compounds.map(c => (
            <li key={c.formula} className="bg-slate-800/70 p-3 rounded-lg border border-slate-600">
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-cyan-400">{c.name}</span>
                <span className="font-mono text-xs bg-slate-700 px-2 py-1 rounded">{c.formula}</span>
              </div>
              <p className="text-sm text-slate-400">{c.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex items-center justify-center h-48 text-center text-slate-500">
          <p>Nessun composto scoperto ancora.<br/>Inizia a sperimentare!</p>
        </div>
      )}
    </div>
  );
};

interface IodiPanelProps {
  iodiState: IodiState;
  discoveredCompounds: DiscoveredCompound[];
}

const IodiPanel: React.FC<IodiPanelProps> = ({ iodiState, discoveredCompounds }) => {
  return (
    <div className="flex flex-col h-full bg-slate-800/50 rounded-xl border border-slate-700 backdrop-blur-sm shadow-2xl">
      <div className="p-4 flex flex-col sm:flex-row items-start gap-4">
        <IodiAvatar type={iodiState.type} />
        <div className="w-full">
            <h2 className="text-xl font-bold mb-2 text-cyan-300 font-display">Console di Iodì</h2>
            <ResponseBubble iodiState={iodiState} />
        </div>
      </div>
      <DiscoveryLog compounds={discoveredCompounds} />
    </div>
  );
};

export default IodiPanel;