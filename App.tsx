import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import MetricsCards from './components/MetricsCards';
import ComparativeTable from './components/ComparativeTable';
import SupplierDetails from './components/SupplierDetails';
import TechnicalOpinion from './components/TechnicalOpinion';
import { analyzeQuotesWithGemini } from './services/geminiService';
import { AnalysisResult } from './types';

const App: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (files: File[]) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzeQuotesWithGemini(files);
      setAnalysisResult(result);
    } catch (err) {
      setError("Ocorreu um erro ao processar os arquivos. Verifique se a chave da API está configurada e se os arquivos são legíveis.");
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#020617] pb-20 text-slate-100">
      {/* Header */}
      <header className="bg-[#020617] border-b border-slate-800 sticky top-0 z-30 shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4 cursor-pointer" onClick={resetAnalysis}>
             {/* 3D Animated CSS Cube */}
             <div className="flex items-center gap-4">
                 <div className="cube-scene">
                    <div className="cube">
                      <div className="cube-face front"></div>
                      <div className="cube-face back"></div>
                      <div className="cube-face right"></div>
                      <div className="cube-face left"></div>
                      <div className="cube-face top"></div>
                      <div className="cube-face bottom"></div>
                    </div>
                 </div>
                 
                 <div className="flex flex-col justify-center">
                   <h1 className="text-3xl font-black text-white tracking-tighter leading-none" style={{ fontFamily: 'Inter, sans-serif' }}>
                     RMD
                   </h1>
                   <span className="text-[10px] font-bold text-[#38bdf8] tracking-[0.25em] leading-tight ml-0.5">
                     ENGENHARIA
                   </span>
                 </div>
             </div>
             
             <div className="hidden md:block h-8 w-px bg-slate-800 ml-4"></div>
             
             <div className="hidden md:block">
                <p className="text-sm font-medium text-slate-400">Analista de Custos AI</p>
             </div>
          </div>
          <div className="text-xs text-slate-600 font-medium">
             v1.4 • Gemini 3.0 Pro
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Error Message */}
        {error && (
          <div className="mb-8 bg-red-950/30 border-l-4 border-red-500 p-4 rounded-r-lg backdrop-blur-sm">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-400 font-medium">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* View Switcher */}
        {!analysisResult ? (
          <div className="animate-fade-in-up">
            <div className="text-center mb-12 mt-8">
              <h2 className="text-4xl font-extrabold text-white sm:text-5xl tracking-tight">
                Compare Cotações em <span className="text-[#38bdf8]">Segundos</span>
              </h2>
              <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Faça upload de orçamentos em PDF ou Imagem. A IA da <span className="text-slate-200 font-semibold">RMD Engenharia</span> extrai os dados, compara preços e recomenda a melhor opção técnica.
              </p>
            </div>
            
            <FileUpload onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
            
            {/* Features Preview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-5xl mx-auto">
               <div className="text-center p-6 rounded-2xl hover:bg-slate-900/50 transition-colors">
                  <div className="w-14 h-14 bg-blue-900/30 border border-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-5 text-blue-400 font-bold shadow-lg shadow-blue-900/20">1</div>
                  <h3 className="font-bold text-slate-200 text-lg">Upload Múltiplo</h3>
                  <p className="text-sm text-slate-500 mt-2">Envie diversas cotações de uma vez em formatos variados.</p>
               </div>
               <div className="text-center p-6 rounded-2xl hover:bg-slate-900/50 transition-colors">
                  <div className="w-14 h-14 bg-teal-900/30 border border-teal-500/20 rounded-2xl flex items-center justify-center mx-auto mb-5 text-teal-400 font-bold shadow-lg shadow-teal-900/20">2</div>
                  <h3 className="font-bold text-slate-200 text-lg">Extração Inteligente</h3>
                  <p className="text-sm text-slate-500 mt-2">A IA identifica itens, preços unitários e condições de pagamento.</p>
               </div>
               <div className="text-center p-6 rounded-2xl hover:bg-slate-900/50 transition-colors">
                  <div className="w-14 h-14 bg-indigo-900/30 border border-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-5 text-indigo-400 font-bold shadow-lg shadow-indigo-900/20">3</div>
                  <h3 className="font-bold text-slate-200 text-lg">Relatório Decisivo</h3>
                  <p className="text-sm text-slate-500 mt-2">Receba um parecer técnico com recomendação de economia.</p>
               </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-200">Resultado da Análise</h2>
                <button 
                  onClick={resetAnalysis}
                  className="text-sm text-[#38bdf8] hover:text-[#0ea5e9] underline underline-offset-4"
                >
                  Nova Análise
                </button>
             </div>

            <MetricsCards data={analysisResult} />
            <ComparativeTable data={analysisResult} />
            <SupplierDetails data={analysisResult} />
            <TechnicalOpinion data={analysisResult} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;