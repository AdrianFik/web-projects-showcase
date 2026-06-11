'use server'

export interface BookingData {
  barberId: string;
  barberName: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  serviceDuration: number;
  date: string; // Formato YYYY-MM-DD
  timeSlot: string; // Formato HH:MM
  clientName: string;
  clientPhone: string;
  clientEmail: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
  bookingId?: string;
  icsContent?: string;
  errors?: Record<string, string>;
}

/**
 * Formatea una fecha y hora en formato ICS (YYYYMMDDTHHmmSS)
 */
function formatToIcsDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}${month}${day}T${hours}${minutes}${seconds}`;
}

/**
 * Server Action para procesar la reserva y generar el archivo de calendario (.ics)
 */
export async function createBookingAction(data: BookingData): Promise<BookingResponse> {
  // Simular una pequeña latencia para darle mayor realismo al frontend (efecto de procesamiento)
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const errors: Record<string, string> = {};

  // Validaciones del lado del servidor
  if (!data.clientName || data.clientName.trim().length < 3) {
    errors.clientName = 'El nombre debe tener al menos 3 caracteres.';
  }
  
  const phoneRegex = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/;
  if (!data.clientPhone || !phoneRegex.test(data.clientPhone) || data.clientPhone.trim().length < 9) {
    errors.clientPhone = 'Introduce un número de teléfono válido (mínimo 9 dígitos).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.clientEmail || !emailRegex.test(data.clientEmail)) {
    errors.clientEmail = 'Introduce una dirección de correo electrónico válida.';
  }

  if (!data.date) {
    errors.date = 'La fecha de la reserva es obligatoria.';
  }

  if (!data.timeSlot) {
    errors.timeSlot = 'La hora de la reserva es obligatoria.';
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: 'Por favor, corrige los errores en el formulario.',
      errors,
    };
  }

  // Generar ID único para la cita
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const bookingId = `TGC-${randomNum}-${data.barberName.substring(0, 3).toUpperCase()}`;

  // Calcular fechas de inicio y fin para el evento ICS
  const [year, month, day] = data.date.split('-').map(Number);
  const [hours, minutes] = data.timeSlot.split(':').map(Number);

  // Crear fecha local
  const startDate = new Date(year, month - 1, day, hours, minutes, 0);
  const endDate = new Date(startDate.getTime() + data.serviceDuration * 60000);

  const dtstamp = formatToIcsDate(new Date());
  const dtstart = formatToIcsDate(startDate);
  const dtend = formatToIcsDate(endDate);

  // Generar estructura del archivo ICS
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//The Grooming Club//Barberia Premium//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${bookingId}@thegroomingclub.com`,
    `DTSTAMP:${dtstamp}`,
    `DTSTART:${dtstart}`,
    `DTEND:${dtend}`,
    `SUMMARY:Cita en The Grooming Club - ${data.serviceName}`,
    `DESCRIPTION:Hola ${data.clientName},\\n\\nTienes una cita confirmada en The Grooming Club.\\n\\nDetalles de tu cita:\\n- Barbero: ${data.barberName}\\n- Servicio: ${data.serviceName}\\n- Precio: ${data.servicePrice}€\\n- Duracion: ${data.serviceDuration} min\\n\\nUbicacion: Calle del Bronce 42, Madrid\\nTelefono: +34 912 345 678\\n\\n¡Gracias por tu confianza!`,
    'LOCATION:The Grooming Club, Calle del Bronce 42, Madrid',
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'END:VEVENT',
    'END:VCALENDAR'
  ];

  const icsContent = icsLines.join('\r\n');

  return {
    success: true,
    message: '¡Cita reservada con éxito!',
    bookingId,
    icsContent,
  };
}
