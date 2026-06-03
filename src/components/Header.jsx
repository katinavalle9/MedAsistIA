/**
 * Header con logo y título de la aplicación.
 */
export default function Header() {
  return (
    <header className="bg-gradient-to-r from-medical-primary to-medical-dark text-white shadow-lg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-3">
          {/* Logo SVG */}
          <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
              MedAssist <span className="text-medical-accent">AI</span>
            </h1>
            <p className="text-sm md:text-base text-teal-100 mt-0.5">
              Tu asistente médico informativo con inteligencia artificial
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
