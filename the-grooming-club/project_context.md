# Contexto del Proyecto: Barbería Web

## Descripción General
Proyecto web + Agente de IA + Base de datos para un negocio de Barbería y Estética Masculina (web_prueba).

## Enlaces de Referencia
- **Instagram**: [https://www.instagram.com/barberia_prueba_ejemplo](https://www.instagram.com/barberia_prueba_ejemplo) (pendiente definir cuenta real)
- **Página web de referencia**: [https://booksy.com](https://booksy.com) (referencia en cuanto a flujos de reserva y experiencia de usuario)

## Preguntas Pendientes / A la espera de respuesta
- [ ] **Gestión de Turnos/Citas**: ¿Tienen un sistema de gestión de citas externo activo (ej. Booksy, Shortcut) o desarrollaremos el motor de reservas completo en nuestro backend de base de datos?
- [ ] **Catálogo de Servicios**: Se requiere definir los servicios a ofrecer (ej. *Corte clásico, Degradado/Fade, Arreglo de barba, Afeitado a navaja, Tintes, Tratamientos faciales*) con sus respectivos precios, duraciones estimadas y si requieren algún barbero especialista.
- [ ] **Equipo y Disponibilidad**: ¿Cuál es el número de barberos disponibles, sus nombres/perfiles y sus horarios de trabajo semanales (turnos de mañana/tarde, días libres)?
- [ ] **Diseño y Estilismo**: Definición del Logo y paleta de colores corporativos (sugerencia: gama de negros mate, grises antracita, dorados cepillados o maderas oscuras para un estilo industrial y premium).
- [ ] **Multimedia**: Envío de fotografías del local, del equipo y de trabajos realizados para la galería.
- [ ] **Canales del Asistente de IA**: Definir si el chatbot de atención e información al cliente estará integrado solo en la web, en web + WhatsApp, o se gestionará principalmente por WhatsApp para agilizar las reservas por texto.
- [ ] **Tono de Comunicación**: ¿Desean que el chatbot tenga una personalidad moderna y cercana (ej. "hola amigo, ¿qué corte te apetece hoy?"), o una atención más formal y clásica?

## Preguntas Técnicas Pendientes (Aún no enviadas al cliente)
- [ ] **Reserva con Pago de Seña**: ¿Se cobrará una seña o el total del servicio al reservar online para evitar cancelaciones de última hora (usando Stripe/Bizum), o el pago se realizará en su totalidad en el establecimiento físico?
- [ ] **Infraestructura**: ¿Tienen ya comprado un dominio de internet (ej. barberiaprueba.com) y correos de contacto corporativos asociados?
- [ ] **Autenticación de Clientes**: Para que los clientes puedan ver, modificar o cancelar sus citas de forma autónoma: ¿se requerirá creación de cuenta tradicional con email/contraseña o se enviará un enlace temporal/token de acceso seguro de un solo uso por WhatsApp/Email?
- [ ] **Textos Legales**: Obtener las políticas de privacidad, términos del servicio de reservas, política de cookies y condiciones de cancelación de citas.

## Estrategias y Recomendaciones (Por si el cliente solicita asesoría)

### Sincronización de Agenda y Prevención de Doble Reserva
Para garantizar una experiencia sin fallos (que no se reserven dos citas a la misma hora con el mismo barbero):
- **Opción A (Recomendada - Backend de Base de Datos)**: Una tabla de reservas con restricciones exclusivas (constraints) de exclusión en Postgres/SQL para evitar solapamientos horarios de un mismo recurso/barbero.
- **Opción B (Integración con Google Calendar)**: Sincronización bidireccional del sistema con el calendario personal de cada barbero, bloqueando horas de forma automática si añaden un evento personal.
- **Opción C (API Externa)**: Si usan Booksy u otra plataforma TPV de barbería, nos conectaremos a su API para leer los huecos libres y registrar las citas.

### Reducción de Ausencias ("No-Shows")
Las citas perdidas representan una pérdida directa de ingresos. Recomendamos integrar un flujo automatizado de recordatorios:
- **Confirmación Inmediata**: Email o mensaje de WhatsApp en el momento de la reserva con los detalles y opción de añadir al calendario (Google/Apple).
- **Recordatorio a las 24h y 2h antes**: Mensaje push o WhatsApp con las opciones rápidas de "Confirmar asistencia" o "Reagendar/Cancelar".
- **Herramientas aconsejadas**: WhatsApp Business Cloud API o Twilio para envíos masivos y automatizaciones conversacionales con IA.

### Recursos de Skills Disponibles (Pendientes de Decisión)
Para el desarrollo de integraciones complejas en la barbería, podemos instalar las siguientes habilidades preparadas:
- **Pasarela de Pagos (Stripe)**: Para cobrar depósitos de citas u ofrecer bonos de fidelidad.
  * *Instalación*: `npx skills add stripe/ai --skill stripe-best-practices --yes`
- **Integración con WhatsApp**: Conexión con Meta API para gestionar notificaciones de citas por chat.
  * *Instalación*: `npx skills add gokapso/agent-skills --skill integrate-whatsapp --yes`
- **Calendario (Google Calendar)**: Sincronización de agendas de barberos.
  * *Comando para inicializar*: `npx skills init google-calendar`

---
*Nota: Este archivo sirve como la fuente principal de verdad y contexto para el desarrollo de la web de la barbería. Se actualizará a medida que el cliente proporcione las definiciones y avancemos en la lógica de turnos.*
