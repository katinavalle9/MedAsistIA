/**
 * Footer simple con créditos.
 */
export default function Footer() {
  return (
    <footer className="mt-12 py-6 border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-gray-500">
          Desarrollado por <span className="font-semibold text-medical-primary">Katia Valle</span> ·
          Proyecto de portfolio · {new Date().getFullYear()}
        </p>
        <p className="text-center text-xs text-gray-400 mt-1">
          Powered by React + Tailwind CSS + Gemini API
        </p>
      </div>
    </footer>
  );
}
