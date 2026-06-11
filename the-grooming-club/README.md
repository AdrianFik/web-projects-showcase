# Barbería Web - Sistema de Gestión de Citas y Agente de IA

Este es el repositorio del proyecto web, base de datos y agente de inteligencia artificial para la gestión automatizada de citas y servicios de la barbería (web_prueba).

## Stack Tecnológico

- **Frontend**: Next.js (App Router) con CSS Vanilla (CSS Modules)
- **Agente de IA**: Vercel AI SDK (Gemini 3.5 / Claude Sonnet)
- **Testing**: Vitest para pruebas unitarias de lógica de negocio y reservas

## Estructura de Carpetas

- `app/`: Componentes y páginas de Next.js (App Router)
- `lib/`: Lógica de clientes y utilidades
- `__tests__/`: Tests unitarios de lógica de negocio
- `.agents/`: Habilidades (skills) de IA configuradas para el proyecto

## Configuración y Desarrollo

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Ejecutar servidor de desarrollo:
   ```bash
   npm run dev
   ```

3. Ejecutar los tests:
   ```bash
   npm run test
   ```

## Documentación del Proyecto

- [../.antigravityrules](../.antigravityrules) / [../.cursorrules](../.cursorrules): Reglas globales de desarrollo y orquestación de agentes.
- [project_context.md](project_context.md): Fuente de verdad sobre requerimientos, integraciones y decisiones de negocio de la barbería.
- [tareas_pendientes.md](tareas_pendientes.md): Hoja de ruta técnica y tareas en curso.
