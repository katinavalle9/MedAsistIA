import { useState } from 'react';
import Header from './components/Header';
import SymptomForm from './components/SymptomForm';
import ResultCard from './components/ResultCard';
import Disclaimer from './components/Disclaimer';
import ErrorMessage from './components/ErrorMessage';
import Footer from './components/Footer';
import { analyzeSymptoms } from './services/aiService';

export default function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastSymptoms, setLastSymptoms] = useState('');

  const handleAnalyze = async (symptoms) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    setLastSymptoms(symptoms);

    try {
      const analysisResult = await analyzeSymptoms(symptoms);
      setResult(analysisResult);
    } catch (err) {
      setError(err.message || 'Ocurrió un error inesperado. Intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setLastSymptoms('');
  };

  const handleRetry = () => {
    if (lastSymptoms) {
      handleAnalyze(lastSymptoms);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Intro */}
        {!result && !isLoading && !error && (
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
              Orientación médica inicial con IA
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Describe cómo te sientes y recibe sugerencias informativas sobre posibles
              causas y qué hacer a continuación. Recuerda: esto no sustituye una consulta médica.
            </p>
          </div>
        )}

        {/* Formulario (siempre visible salvo cuando hay resultado) */}
        {!result && (
          <div className="space-y-4">
            <SymptomForm onAnalyze={handleAnalyze} isLoading={isLoading} />
            {error && <ErrorMessage message={error} onRetry={handleRetry} />}
          </div>
        )}

        {/* Resultado */}
        {result && !isLoading && (
          <ResultCard result={result} onReset={handleReset} />
        )}

        <Disclaimer />
      </main>

      <Footer />
    </div>
  );
}
