/**
 * Tarjeta que muestra el resultado del análisis de síntomas.
 * Renderiza causas, urgencia, recomendación y consejos inmediatos.
 */

const URGENCY_CONFIG = {
  LEVE: {
    label: 'Leve',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-300',
    textColor: 'text-green-800',
    badgeColor: 'bg-green-500',
    icon: '✓',
  },
  MODERADO: {
    label: 'Moderado',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-300',
    textColor: 'text-amber-800',
    badgeColor: 'bg-amber-500',
    icon: '⚠',
  },
  URGENTE: {
    label: 'Urgente',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-300',
    textColor: 'text-red-800',
    badgeColor: 'bg-red-500',
    icon: '⚡',
  },
};

export default function ResultCard({ result, onReset }) {
  const urgency = URGENCY_CONFIG[result.urgencia] || URGENCY_CONFIG.MODERADO;

  return (
    <div className="card animate-fadeIn">
      {/* Header con badge de urgencia */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-gray-200">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
          Análisis de Síntomas
        </h2>
        <span
          className={`${urgency.badgeColor} text-white text-xs md:text-sm font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5`}
        >
          <span aria-hidden="true">{urgency.icon}</span>
          Urgencia: {urgency.label}
        </span>
      </div>

      {/* Alerta de emergencia */}
      {result.ir_a_emergencias && (
        <div className="bg-red-100 border-l-4 border-red-500 p-4 mb-5 rounded-r-lg">
          <div className="flex items-start gap-2">
            <span className="text-red-600 text-xl" aria-hidden="true">🚨</span>
            <div>
              <p className="font-bold text-red-800 mb-1">
                Acude a urgencias inmediatamente
              </p>
              <p className="text-sm text-red-700">
                Tus síntomas podrían requerir atención médica de emergencia.
                Llama al 911 o ve al hospital más cercano.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Posibles causas */}
      <section className="mb-5">
        <h3 className="text-base font-semibold text-medical-dark mb-3 flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-medical-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
            />
          </svg>
          Posibles causas comunes
        </h3>
        <ul className="space-y-2">
          {result.causas_posibles.map((causa, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-gray-700 bg-gray-50 px-3 py-2 rounded-md"
            >
              <span className="text-medical-primary font-bold mt-0.5">{idx + 1}.</span>
              <span>{causa}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Recomendación principal */}
      <section className={`mb-5 ${urgency.bgColor} ${urgency.borderColor} border-l-4 p-4 rounded-r-lg`}>
        <h3 className={`text-base font-semibold ${urgency.textColor} mb-2 flex items-center gap-2`}>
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
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Recomendación
        </h3>
        <p className={`${urgency.textColor} text-sm md:text-base`}>
          {result.recomendacion}
        </p>
      </section>

      {/* Consejos inmediatos */}
      {result.consejos_inmediatos && result.consejos_inmediatos.length > 0 && (
        <section className="mb-5">
          <h3 className="text-base font-semibold text-medical-dark mb-3 flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-medical-primary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            Consejos inmediatos
          </h3>
          <ul className="space-y-2">
            {result.consejos_inmediatos.map((consejo, idx) => (
              <li key={idx} className="flex items-start gap-2 text-gray-700">
                <span className="text-medical-secondary mt-1" aria-hidden="true">›</span>
                <span className="text-sm md:text-base">{consejo}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Botón para nueva consulta */}
      <button
        onClick={onReset}
        className="mt-4 text-medical-primary hover:text-medical-dark font-medium text-sm
                   flex items-center gap-1 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        Hacer otra consulta
      </button>
    </div>
  );
}
