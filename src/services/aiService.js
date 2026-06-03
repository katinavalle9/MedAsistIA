/**
 * Servicio para comunicación con la API de Google Gemini.
 * Envía síntomas del usuario y recibe un análisis estructurado en JSON.
 *
 * Nota de diseño: la lógica está abstraída para que cambiar de proveedor
 * (Gemini → Claude → OpenAI → Groq) solo implique modificar este archivo,
 * sin tocar los componentes de la UI.
 */

const MODEL = "gemini-2.5-flash-lite";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

/**
 * Construye el prompt para la IA con los síntomas del usuario.
 */
function buildPrompt(symptoms) {
  return `Eres un asistente médico informativo (NO realizas diagnósticos).
El usuario describirá sus síntomas y tu trabajo es proporcionar orientación inicial.

Síntomas del usuario: "${symptoms}"

Analiza la información y responde ÚNICAMENTE con un objeto JSON válido, sin texto adicional, con la siguiente estructura:

{
  "causas_posibles": ["causa 1", "causa 2", "causa 3"],
  "urgencia": "LEVE",
  "recomendacion": "Texto breve y claro con la recomendación principal",
  "ir_a_emergencias": false,
  "consejos_inmediatos": ["consejo 1", "consejo 2"]
}

Donde:
- causas_posibles: array de 2 a 3 posibles causas comunes (no diagnósticos definitivos)
- urgencia: uno de estos valores exactos: "LEVE", "MODERADO" o "URGENTE"
- recomendacion: una oración con la acción recomendada (autocuidado, consultar médico general, especialista, etc.)
- ir_a_emergencias: true solo si hay señales de emergencia médica real
- consejos_inmediatos: array de 2 consejos prácticos que el usuario puede aplicar ya

Responde SOLO el JSON, sin markdown, sin explicaciones previas ni posteriores.`;
}

/**
 * Llama a la API de Gemini con los síntomas y devuelve el análisis estructurado.
 */
export async function analyzeSymptoms(symptoms) {
  if (!API_KEY) {
    throw new Error("API key no configurada. Revisa el archivo .env");
  }

  if (!symptoms || symptoms.trim().length < 10) {
    throw new Error(
      "Por favor describe tus síntomas con más detalle (mínimo 10 caracteres).",
    );
  }

  try {
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: buildPrompt(symptoms) }],
          },
        ],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 1024,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Error en la API (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      throw new Error("Respuesta vacía de la API");
    }

    // Limpiar posibles markdown fences que la IA pudiera incluir
    const cleanedText = rawText
      .replace(/```json\s*/g, "")
      .replace(/```\s*/g, "")
      .trim();

    const result = JSON.parse(cleanedText);

    // Validación básica de la respuesta
    if (!result.causas_posibles || !result.urgencia || !result.recomendacion) {
      throw new Error("Formato de respuesta inválido");
    }

    return result;
  } catch (error) {
    console.error("Error al analizar síntomas:", error);
    if (error instanceof SyntaxError) {
      throw new Error("No pudimos procesar la respuesta. Intenta de nuevo.");
    }
    throw error;
  }
}
