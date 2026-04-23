<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# DevLab M1-S1

Microcliente de evaluación de código impulsado por **Gemini AI** con integración nativa **Moodle LTI 1.3**. Construido con **Vite + React + TypeScript**.

> Este proyecto es parte del ecosistema **DevLabs** de [Riwi](https://riwi.io), donde cada microcliente (M1-S1, M1-S2, etc.) representa un módulo independiente del laboratorio virtual de programación.

---

## 📋 Tabla de Contenidos

- [Tech Stack](#-tech-stack)
- [Prerrequisitos](#-prerrequisitos)
- [Instalación Local](#-instalación-local)
- [Containerización con Docker](#-containerización-con-docker)
- [Variables de Entorno](#-variables-de-entorno)
- [CI/CD con Azure DevOps](#-cicd-con-azure-devops)
- [Comandos Útiles](#-comandos-útiles)
- [Documentación](#-documentación)
- [Autores](#-autores)

---

## 🛠 Tech Stack

| Categoría | Tecnología |
|---|---|
| **Frontend** | React 19, TypeScript, Vite 6 |
| **Estilos** | Tailwind CSS |
| **Editor de Código** | Ace Editor (`react-ace`) |
| **IA** | Google Gemini AI (`@google/genai`) |
| **Autenticación** | LTI 1.3 + JWT |
| **Containerización** | Docker, Docker Compose |
| **Servidor Producción** | Nginx 1.27 Alpine |
| **CI/CD** | Azure DevOps Pipelines |
| **Registry** | Docker Hub |

---

## 📦 Prerrequisitos

- **Node.js** >= 22
- **npm** >= 10
- **Docker** >= 24 y **Docker Compose** >= 2.20 *(para containerización)*

---

## 🚀 Instalación Local

1. **Clonar el repositorio:**
   ```bash
   git clone <url-repo>
   cd repo
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   ```
   Edita `.env` y configura tus variables (ver [Variables de Entorno](#-variables-de-entorno)).

3. **Instalar dependencias:**
   ```bash
   npm install
   ```

4. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```
   La app estará disponible en `http://localhost:5173`

5. **Build de producción:**
   ```bash
   npm run build
   ```

---

## 🐳 Containerización con Docker

El proyecto incluye una configuración completa de Docker con **multi-stage build** y perfiles para **desarrollo** y **producción**.

### Arquitectura Docker (Multi-Stage Build)

```
┌──────────────────────────────────────────────────────────┐
│  Stage 1: deps (node:22-alpine)                          │
│  └─ npm ci → instala dependencias desde el lockfile      │
├──────────────────────────────────────────────────────────┤
│  Stage 2: builder (node:22-alpine)                       │
│  └─ vite build → genera el bundle estático en dist/      │
├──────────────────────────────────────────────────────────┤
│  Stage 3: runner (nginx:1.27-alpine)                     │
│  └─ Sirve dist/ con Nginx (~40MB imagen final)           │
│     ✔ Gzip habilitado                                    │
│     ✔ SPA fallback routing                               │
│     ✔ Security headers                                   │
│     ✔ Cache agresivo en assets estáticos                 │
│     ✔ Usuario non-root (appuser:1001)                    │
│     ✔ Health check en /healthz                           │
└──────────────────────────────────────────────────────────┘
```

### Levantar en Producción

```bash
docker compose --profile prod up --build -d
```

La app estará disponible en `http://localhost:8080` *(puerto configurable vía `APP_PORT` en `.env`)*.

### Levantar en Desarrollo

```bash
docker compose --profile dev up --build
```

La app estará disponible en `http://localhost:5173` con **Hot Module Replacement (HMR)** activado.

### Detener Servicios

```bash
# Detener producción
docker compose --profile prod down

# Detener desarrollo
docker compose --profile dev down
```

---

## 🔐 Variables de Entorno

| Variable | Descripción | Requerida | Default |
|---|---|---|---|
| `VITE_GEMINI_API_KEY` | API Key de Google Gemini AI | ✅ | — |
| `VITE_API_URL` | URL del backend LTI | ✅ | — |
| `APP_PORT` | Puerto de producción (host) | ❌ | `8080` |
| `DEV_PORT` | Puerto de desarrollo (host) | ❌ | `5173` |

> ⚠️ **Importante:** Las variables `VITE_*` son inyectadas en **build time** por Vite. Deben estar definidas **antes** de construir la imagen de producción.

---

## 🚀 CI/CD con Azure DevOps

El proyecto utiliza **Azure DevOps Pipelines** para el despliegue continuo a producción.

### Pipeline de Producción (`azure-pipelines-production.yml`)

```
┌─────────────────────┐      ┌─────────────────────────┐
│  Stage 1: Build     │      │  Stage 2: Deploy        │
│  ─────────────────  │ ──►  │  ─────────────────────  │
│  • Build imagen     │      │  • SSH a VPS producción  │
│  • Push a Docker    │      │  • Stop container viejo  │
│    Hub (tag: prod)  │      │  • Pull imagen nueva     │
│                     │      │  • Run container nuevo   │
└─────────────────────┘      └─────────────────────────┘
```

| Configuración | Valor |
|---|---|
| **Trigger** | Push a `main` |
| **Registry** | Docker Hub (`sistemasriwi/devlabs-m1-s1`) |
| **Deploy** | SSH a VPS de producción |
| **Red** | `riwi-network` (compartida entre servicios) |
| **Dominio** | `devlabs-m1-s1.riwi.io` |

> Las variables sensibles (`VITE_GEMINI_API_KEY`, `VITE_API_URL`) se configuran como **secrets** en Azure DevOps (Variable Group: `production-variables`).

---

## 🔧 Comandos Útiles

```bash
# Desarrollo local
npm run dev              # Iniciar en modo desarrollo
npm run build            # Build de producción
npm run lint             # Ejecutar ESLint
npm run test             # Ejecutar tests
npm run format           # Formatear código con Prettier

# Docker
docker compose --profile prod up --build -d     # Desplegar producción
docker compose --profile dev up --build          # Desplegar desarrollo
docker compose --profile prod logs -f            # Ver logs
docker compose ps                                # Estado de servicios
docker compose --profile prod build --no-cache   # Build sin caché
docker compose --profile prod down -v            # Limpiar todo
```

---

## 📚 Documentación

Para documentación detallada sobre la arquitectura del sistema, fases de desarrollo, integración LTI 1.3 y guía de escalabilidad, consulta:

📄 **[Documentación Completa](docs/DOCUMENTATION.md)**

---

## 👥 Autores

| Rol | Nombre | Contacto |
|---|---|---|
| **Autor** | Leonardo Guevara | leonardo.guevara@riwi.io |
| **Contributor** | Javier Cómbita Téllez | javier.combita@riwi.com |

---

<div align="center">
  <sub>Built with ❤️ by the DevLabs team at <a href="https://riwi.io">Riwi</a></sub>
</div>
