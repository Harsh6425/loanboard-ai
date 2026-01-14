import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface ComparisonRowProps {
  label: string;
  termValue: string | string[];
  agreementValue: string | string[];
  severity?: 'critical' | 'warning' | 'info';
  isMatch?: boolean;
}

const ComparisonRow: React.FC<ComparisonRowProps> = ({ 
  label, 
  termValue, 
  agreementValue, 
  severity = 'info',
  isMatch 
}) => {
  // Determine mismatch visually if not explicitly passed
  const tVal = Array.isArray(termValue) ? termValue.join(', ') : termValue;
  const aVal = Array.isArray(agreementValue) ? agreementValue.join(', ') : agreementValue;
  
  const match = isMatch !== undefined ? isMatch : (tVal.toLowerCase().trim() === aVal.toLowerCase().trim());

  return (
    <div className={`grid grid-cols-12 gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors group ${!match ? 'bg-red-500/5' : ''}`}>
      <div className="col-span-3 text-slate-400 font-medium flex items-center">
        {label}
      </div>
      
      {/* Term Sheet Side */}
      <div className={`col-span-4 p-3 rounded-lg border text-sm ${match ? 'border-transparent text-slate-200' : 'border-emerald-500/20 bg-emerald-500/5 text-emerald-200'}`}>
        <div className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Term Sheet</div>
        {tVal || <span className="text-slate-600 italic">Not found</span>}
      </div>

      {/* Status Indicator */}
      <div className="col-span-1 flex items-center justify-center">
        {match ? (
          <div className="bg-emerald-500/10 p-2 rounded-full">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
        ) : (
          <div className={`p-2 rounded-full ${severity === 'critical' ? 'bg-rose-500/10' : 'bg-amber-500/10'}`}>
            <AlertCircle className={`w-5 h-5 ${severity === 'critical' ? 'text-rose-500' : 'text-amber-500'}`} />
          </div>
        )}
      </div>

      {/* Facility Agreement Side */}
      <div className={`col-span-4 p-3 rounded-lg border text-sm ${match ? 'border-transparent text-slate-200' : 'border-rose-500/20 bg-rose-500/5 text-rose-200'}`}>
        <div className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Facility Agreement</div>
        {aVal || <span className="text-slate-600 italic">Not found</span>}
      </div>
    </div>
  );
};

export default ComparisonRow;
