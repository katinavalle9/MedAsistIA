import { useState } from 'react';

/**
 * Formulario donde el usuario describe sus síntomas y los envía a la IA para análisis.
 */
export default function SymptomForm({ onAnalyze, isLoading }) {
  const [symptoms, setSymptoms] = useState('');
  const [validationError, setValidationError] = useState('');

  const MIN_CHARS = 10;
  const MAX_CHARS = 500;

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    const trimmed = symptoms.trim();
    if (trimmed.length < MIN_CHARS) {
      setValidationError(`Describe tus síntomas con al menos ${MIN_CHARS} caracteres.`);
      return;
    }

    onAnalyze(trimmed);
  };

  const charCount = symptoms.length;
  const charsRemaining = MAX_CHARS - charCount;
  const isNearLimit = charsRemaining < 50;

  return (
    <div className="card">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
        ¿Cómo te sientes hoy?
      </h2>
      <p className="text-gray-600 text-sm md:text-base mb-5">
        Describe tus síntomas con tus propias palabras. Sé lo más específico posible
        (cuándo empezó, qué tan intenso es, otros síntomas asociados).
      </p>

      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value.slice(0, MAX_CHARS))}
            placeholder="Ejemplo: Tengo dolor de cabeza intenso desde ayer en la mañana, acompañado de náuseas y sensibilidad a la luz..."
            rows={5}
            disabled={isLoading}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg
                       focus:ring-2 focus:ring-medical-secondary focus:border-transparent
                       resize-none disabled:bg-gray-50 disabled:cursor-not-allowed
                       text-gray-800 placeholder-gray-400"
            aria-label="Descripción de síntomas"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <p className={`text-xs ${isNearLimit ? 'text-amber-600' : 'text-gray-500'}`}>
            {charCount}/{MAX_CHARS} caracteres
          </p>
          {validationError && (
            <p className="text-xs text-red-600 font-medium" role="alert">
              {validationError}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading || symptoms.trim().length < MIN_CHARS}
          className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Spinner />
              Analizando síntomas...
            </>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Analizar síntomas
            </>
          )}
        </button>
      </form>
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin h-5 w-5 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}
