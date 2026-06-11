# Tareas Pendientes y Definición Arquitectónica

Este archivo contiene las tareas técnicas, de organización y de arquitectura que se han discutido pero que **aún están pendientes de ejecución** para el proyecto de la Barbería. Se irán marcando a medida que avancemos en el desarrollo del proyecto.

## 1. Configuración de Skills y Entorno (Antigravity)
- [x] Crear archivo de reglas globales (`.antigravityrules` o `.cursorrules`) para definir el stack tecnológico estricto y patrones de diseño de la barbería.
- [ ] **Skill de Frontend**: Redactar las reglas sobre UI/UX, paleta de colores industrial/premium (oscuros, dorados, maderas), tipografía (ej. Outfit o Playfair Display para títulos) y animaciones de interacción de reservas.
- [ ] **Skill del Agente de IA**: Crear un documento exclusivo para el *Prompt System* del asistente (lógica de consulta de huecos libres, reservas de turnos, explicación de servicios y tono conversacional).

## 2. Inicialización del Stack Tecnológico
- [x] Inicializar el framework principal (Next.js con App Router).
- [x] Configurar TypeScript de forma estricta.
- [x] Elegir e instalar el SDK para el Agente de IA (Vercel AI SDK).

## 3. Lógica de Negocio y Base de Datos (Pendiente)
- [ ] **Diseño del Esquema de Datos**: Definir el modelo de datos para:
  - Tabla `barberos` (ID, nombre, foto, especialidad, estado).
  - Tabla `servicios` (ID, nombre, descripción, precio, duración_minutos).
  - Tabla `disponibilidad` (ID, barbero_id, dia_semana, hora_inicio, hora_fin).
  - Tabla `citas` (ID, cliente_nombre, cliente_telefono, cliente_email, barbero_id, servicio_id, fecha_hora, estado [pendiente, confirmada, cancelada]).
- [ ] **Manejador de Persistencia / Datos**: Implementar la lógica para guardar y consultar citas localmente o con almacenamiento en memoria / json.

## 4. Flujo de Trabajo
- [ ] Crear el "Plan de Implementación" detallado una vez se resuelvan las dudas de negocio (sistema de turnos y pasarela de pago).
- [x] Configurar tests básicos (`vitest`) para validar la lógica de cálculo de solapamiento de horarios de reserva.
- [ ] Configurar entorno de pruebas (Staging) antes de pasar a producción.
