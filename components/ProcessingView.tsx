import React, { useEffect, useState } from 'react';
import { Loader2, FileText, Check } from 'lucide-react';
import { STEPS } from '../constants';

const ProcessingView: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20 animate-in fade-in duration-700">
      <div className="relative mb-12">
        <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 rounded-full w-64 h-64 mx-auto"></div>
        <div className="relative glass-card p-12 rounded-2xl flex flex-col items-center border border-blue-500/20">
            <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-blue-500/20"></div>
                <Loader2 className="w-16 h-16 text-blue-400 animate-spin" />
            </div>
          <h2 className="text-2xl font-semibold mt-6 bg-gradient-to-r from-blue-200 to-white bg-clip-text text-transparent">
            Gemini is Analyzing
          </h2>
          <p className="text-slate-400 mt-2">Comparing Term Sheet vs. Facility Agreement</p>
        </div>
      </div>

      <div className="w-full max-w-md space-y-4">
        {STEPS.map((step, index) => (
          <div 
            key={index} 
            className={`flex items-center space-x-4 transition-all duration-500 ${
              index <= currentStep ? 'opacity-100 translate-x-0' : 'opacity-30 -translate-x-4'
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
              index < currentStep 
                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                : index === currentStep 
                  ? 'bg-blue-500/20 border-blue-500 text-blue-400 animate-pulse' 
                  : 'bg-slate-800 border-slate-700 text-slate-600'
            }`}>
              {index < currentStep ? <Check className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
            </div>
            <span className={`${index === currentStep ? 'text-blue-200 font-medium' : 'text-slate-400'}`}>
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProcessingView;
