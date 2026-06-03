/**
 * Disclaimer médico — visible al final de la página.
 * Es CRÍTICO incluirlo por temas legales y éticos.
 */
export default function Disclaimer() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 md:p-5 mt-6">
      <div className="flex items-start gap-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <div className="text-sm text-amber-900">
          <p className="font-semibold mb-1">Aviso importante</p>
          <p className="leading-relaxed">
            MedAssist AI es una herramienta <strong>informativa</strong> y NO sustituye
            la consulta con un profesional de la salud. Las sugerencias generadas son
            orientativas y no constituyen un diagnóstico médico. En caso de emergencia,
            llama al <strong>911</strong> o acude al hospital más cercano.
          </p>
        </div>
      </div>
    </div>
  );
}
