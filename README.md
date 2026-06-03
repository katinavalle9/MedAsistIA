# 🩺 MedAssist AI

> Asistente médico informativo con IA. Describe tus síntomas y recibe orientación inicial sobre posibles causas, nivel de urgencia y recomendaciones de acción.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Gemini API](https://img.shields.io/badge/Gemini-API-4285F4?logo=google&logoColor=white)](https://ai.google.dev/)

🔗 **Demo en vivo:** [medassist-ai.vercel.app](https://medassist-ai.vercel.app) _(actualiza con tu URL real)_

---

### Pantalla principal

La interfaz limpia y minimalista invita al usuario a describir sus síntomas con claridad.

![Pantalla principal](docs/screenshot-home.png)

### Formulario en uso

Validación en tiempo real, contador de caracteres y estados visuales claros.

![Formulario activo](docs/screenshot-form.png)

### Resultado del análisis

La IA devuelve causas posibles, nivel de urgencia con código de color, recomendación principal y consejos inmediatos.

![Resultado del análisis](docs/screenshot-result.png)

---

## ✨ Características

- 🤖 **Análisis con IA** — Integración con la API de Google Gemini para análisis de síntomas en lenguaje natural
- 🎨 **UI limpia y moderna** — Diseñada con Tailwind CSS, enfocada en experiencia de usuario
- 📱 **Totalmente responsiva** — Funciona en móvil, tablet y desktop
- 🌐 **Cross-browser** — Compatible con Chrome, Firefox, Safari y Edge
- ⚡ **Rápida** — Construida con Vite para builds y reload instantáneos
- ♿ **Accesible** — Markup semántico y atributos ARIA
- 🛡️ **Manejo robusto de errores** — Estados de carga, validación de input y mensajes claros

---

## 🛠️ Stack Tecnológico

| Tecnología            | Uso                               |
| --------------------- | --------------------------------- |
| **React 18**          | Framework UI con hooks (useState) |
| **Vite**              | Build tool y dev server           |
| **Tailwind CSS**      | Estilos utility-first             |
| **JavaScript (ES6+)** | Lógica de la aplicación           |
| **Gemini API**        | Procesamiento de lenguaje natural |
| **ESLint**            | Linter de código                  |
| **Git + GitHub**      | Control de versiones              |
| **Vercel**            | Hosting y deploy continuo         |

---

## 🚀 Cómo correr el proyecto localmente

### Requisitos previos

- Node.js 18+ y npm
- Una API key de Google Gemini (gratuita) — [obtén una aquí](https://aistudio.google.com/apikey)

### Pasos

1. **Clona el repositorio**

   ```bash
   git clone https://github.com/tu-usuario/medassist-ai.git
   cd medassist-ai
   ```

2. **Instala las dependencias**

   ```bash
   npm install
   ```

3. **Configura tu API key**

   Copia el archivo de ejemplo:

   ```bash
   cp .env.example .env
   ```

   Abre `.env` y reemplaza con tu API key real:

   ```
   VITE_GEMINI_API_KEY=AIzaSy-tu-key-aqui
   ```

4. **Inicia el servidor de desarrollo**

   ```bash
   npm run dev
   ```

5. **Abre la app** en [http://localhost:5173](http://localhost:5173)

### Scripts disponibles

| Comando           | Descripción                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Inicia el servidor de desarrollo    |
| `npm run build`   | Genera el build de producción       |
| `npm run preview` | Previsualiza el build de producción |
| `npm run lint`    | Ejecuta ESLint sobre el código      |

---

## 📁 Estructura del proyecto

```
medassist-ai/
├── public/                  # Assets estáticos
├── src/
│   ├── components/          # Componentes React
│   │   ├── Header.jsx       # Encabezado con logo
│   │   ├── SymptomForm.jsx  # Formulario de síntomas
│   │   ├── ResultCard.jsx   # Tarjeta de resultado
│   │   ├── Disclaimer.jsx   # Aviso médico
│   │   ├── ErrorMessage.jsx # Manejo de errores
│   │   └── Footer.jsx       # Pie de página
│   ├── services/
│   │   └── aiService.js     # Integración con Gemini API
│   ├── App.jsx              # Componente raíz
│   ├── main.jsx             # Punto de entrada
│   └── index.css            # Estilos globales + Tailwind
├── .env.example             # Plantilla de variables de entorno
├── .gitignore               # Archivos ignorados por Git
├── eslint.config.js         # Configuración ESLint
├── index.html               # HTML base
├── package.json             # Dependencias y scripts
├── postcss.config.js        # Configuración PostCSS
├── tailwind.config.js       # Configuración Tailwind
└── vite.config.js           # Configuración Vite
```

---

## 🌍 Deploy en Vercel

1. Sube tu código a un repositorio público en GitHub
2. Ve a [vercel.com](https://vercel.com) y conéctate con GitHub
3. Importa el repositorio
4. En **Environment Variables**, agrega:
   - Key: `VITE_GEMINI_API_KEY`
   - Value: tu API key real
5. Haz click en **Deploy**

Vercel te dará una URL pública automáticamente. Cada push a `main` re-deploya.

---

## 🔮 Roadmap (Mejoras futuras)

- [ ] Historial de consultas con `localStorage`
- [ ] Autenticación de usuarios
- [ ] Múltiples idiomas (inglés, maya)
- [ ] Tests unitarios con Vitest
- [ ] Backend propio para ocultar la API key
- [ ] Integración con servicios de telemedicina
- [ ] PWA para uso offline básico

---

## ⚖️ Aviso legal

MedAssist AI es una herramienta **informativa** desarrollada con fines educativos y de portfolio. **NO sustituye la consulta con un profesional de la salud** y no debe usarse para tomar decisiones médicas reales. En caso de emergencia, llama al 911 o acude al hospital más cercano.

---

## 👤 Autor

**Katia Karely Valle Tzab**

- 📧 katinavalle9@gmail.com
- 💼 [LinkedIn] www.linkedin.com/in/katia-karely-valle-tzab-
- 🐙 [GitHub] https://github.com/katinavalle9

---

## 📝 Licencia

Este proyecto está bajo licencia MIT. Ver `LICENSE` para más detalles.
