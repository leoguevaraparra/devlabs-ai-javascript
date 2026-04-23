---
name: "Moodle LTI 1.3 Integration (React/Vite)"
description: "Convierte laboratorios interactivos (React/Vite) en herramientas LTI 1.3 compatibles con Moodle, incorporando Single Sign-On (SSO) y Sincronización de Calificaciones (Grade Passback), ignorando el uso de cookies."
---

# Moodle LTI 1.3 Integration Skill

Esta Skill documenta e instruye cómo convertir cualquier laboratorio virtual basado en React/Vite (como los de HTML/CSS, SQL, Python) en una herramienta **LTI 1.3** lista para ser integrada en Sistemas de Gestión de Aprendizaje (LMS) como **Moodle**.

Para lograr una integración exitosa que no se vea afectada por los bloqueos de "Third-Party Cookies" de los navegadores modernos (Safari, modo incógnito), el sistema *debe* utilizar un enfoque basado en tokens (**LTIK - LTI Token**).

A continuación se detallan los pasos arquitectónicos obligatorios que debes seguir al adaptar una nueva App.

## 1. Instalación de Dependencias Necesarias

El cliente frontend necesita poder decodificar información JWT para casos de fallback o debug, y manejar el estado. Instala la dependencia necesaria mediante tu gestor de paquetes temporal.

```bash
npm install jwt-decode
```

## 2. Tipos e Interfaces (types.ts)

Asegúrate de definir correctamente los tipos de datos principales para manejar la sesión LTI y evitar errores de compilación de TypeScript.

```typescript
// types.ts (Fragmento a agregar)
export interface LtiLaunchData {
  userId: string;
  name?: string;
  roles: string;
  contextId: string;
  contextLabel: string;
  ltik?: string;
}

export interface MoodleState {
  isConnected: boolean;
  ltiData: LtiLaunchData | null;
  lastGradeSent: number | null;
  lastGradeTime: string | null;
}
```

```typescript
// constants.ts (Fragmento a agregar)
export const INITIAL_MOODLE_STATE: MoodleState = {
  isConnected: false,
  ltiData: null,
  lastGradeSent: null,
  lastGradeTime: null
};
```

## 3. Hook Controlador de Sesión LTI (`hooks/useLTI.ts`)

Crea o inyecta un Custom Hook que sea el responsable de interceptar y validar la sesión apenas cargue la app. Este hook debe extraer el token de la URL, guardarlo en el `sessionStorage` (para sobrevivir recargas en el iframe de Moodle), limpiar la URL para que no quede expuesto el token, e invocar al endpoint del backend `/api/me`.

**Responsabilidades Clave:**
- Extraer `ltik` de los parámetros de búsqueda de la URL o del hash.
- Borrar el parámetro `ltik` del historial (`window.history.replaceState`).
- Adjuntar cabeceras `Authorization: Bearer <ltik>` y querystrings `?ltik=` en la petición de validación.
- Manejar los estados de flujo (`IDLE`, `LAUNCH`, `LOGIN`, `ERROR`).

*Referencia de lógica para crear este archivo (basado en useLTI.ts del proyecto DevLab):*
- Utilizar `import.meta.env.VITE_API_URL`
- Iniciar estado: `const [ltiFlow, setLtiFlow] = useState('IDLE');`
- Usar un `useEffect` para la captura inicial del `ltik` y recuperación desde `sessionStorage`.

## 4. Servicio de Moodle (Grade Passback) (`services/moodleService.ts`)

Debes crear un servicio dedicado a enviar las calificaciones devueltas por la IA al LMS (Moodle).

**Nota de Seguridad:** Las llamadas al servidor de LTI (backend en Node) _tienen_ que incluir explícitamente el Token LTIK adjunto tanto en el Header como en los query parameters para eludir cualquier bloqueo de cookies de terceros.

```typescript
// services/moodleService.ts
export const submitLtiGrade = async (ltiData: LtiLaunchData | null, score: number, feedback: string): Promise<boolean> => {
  if (!ltiData || !ltiData.userId || ltiData.userId === 'Dev_User') return false;

  const API_URL = import.meta.env.VITE_API_URL || '';
  const payload = {
    userId: ltiData.userId,
    score: score, // Moodle espera un normalizado (ej. 0.0 a 1.0, o 0 a 100 dependiendo de configuración backend)
    comment: feedback,
    ltik: ltiData.ltik
  };

  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  
  if (ltiData.ltik) {
    headers['Authorization'] = `Bearer ${ltiData.ltik}`;
    headers['LTIK'] = ltiData.ltik;
  }

  const fetchUrl = ltiData.ltik ? `${API_URL}/api/grade?ltik=${ltiData.ltik}` : `${API_URL}/api/grade`;

  try {
    const response = await fetch(fetchUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
    return response.ok;
  } catch (error) {
    console.error('LTI Grade Error', error);
    return false;
  }
};
```

## 5. Integración Principal (`App.tsx`)

Aplica los siguientes cambios dentro del componente principal:

1. **Importación y Uso del Hook**: 
   ```typescript
   const { ltiFlow, ltiMessage, moodleState, setMoodleState } = useLTI();
   ```
2. **Pantalla de Carga Exclusiva**: Renderiza un componente visual de progreso si `ltiFlow !== 'IDLE'`. Esto evita que la aplicación cargue en estático mientras Moodle negocia el handshake JWT.
3. **Manejo Multi-Usuario**:
   Usa un `useEffect` para escuchar el `moodleState.ltiData?.userId`. Si cambia con respecto al almacenado en el `localStorage`, **borra el progreso local del estudiante anterior**. En computadoras públicas de laboratorios varios estudiantes usarán el mismo navegador.
4. **Envío de Calificación**:
   Cuando el estudiante ejecute con éxito un ejercicio validado por la IA, haz `await submitLtiGrade(...)` pasando la nota del ejercicio o promedio global según corresponda la rúbrica del laboratorio.
5. **UI Contextual**: Implementa y muestra componentes como un `<MoodleHeader />` capaz de consumir el `moodleState` y dar un mensaje de bienvenida personalizado con el nombre del usuario y título del curso mapeados por LTI.

## Recordatorios de Implementación LTI
- **NUNCA confíes en las cookies**: Todo endpoint backend (`ltijs`) que se consuma desde React debe recibir manualmente un bearer token de autorización proveniente del frontend, extraído inicialmente del string de conexión del `iframe`.
- **CORS de Servidores**: Considera las variables `.env.local` correctas (`VITE_API_URL` apuntando al backend LTI `ltijs`) y revisa que los endpoints acepten solicitudes pre-flight `OPTIONS`.
- **Experiencia de Usuario**: Mantén los estados de guardado en `localStorage` atados al ID encriptado de usuario emitido por Moodle para evitar fugas de código de un usuario a otro en un entorno escolar.
