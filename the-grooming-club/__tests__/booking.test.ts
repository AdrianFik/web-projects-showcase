import { describe, it, expect } from 'vitest';
import { createBookingAction, BookingData } from '../app/actions/booking';

describe('createBookingAction - Server Action de Reservas', () => {
  const validData: BookingData = {
    barberId: 'marcus',
    barberName: 'Marcus Vance',
    serviceId: 'corte-fade',
    serviceName: 'Corte Degradado',
    servicePrice: 30,
    serviceDuration: 45,
    date: '2026-06-15',
    timeSlot: '10:30',
    clientName: 'Juan Pérez',
    clientPhone: '+34600111222',
    clientEmail: 'juan@example.com',
  };

  it('debería procesar con éxito una cita con datos válidos', async () => {
    const result = await createBookingAction(validData);
    
    expect(result.success).toBe(true);
    expect(result.bookingId).toBeDefined();
    expect(result.bookingId).toMatch(/^TGC-\d{4}-MAR$/);
    expect(result.icsContent).toContain('BEGIN:VCALENDAR');
    expect(result.icsContent).toContain('BEGIN:VEVENT');
    expect(result.icsContent).toContain('STATUS:CONFIRMED');
    expect(result.icsContent).toContain('SUMMARY:Cita en The Grooming Club - Corte Degradado');
  });

  it('debería fallar la validación si el nombre del cliente es demasiado corto', async () => {
    const invalidData = { ...validData, clientName: 'Jo' };
    const result = await createBookingAction(invalidData);

    expect(result.success).toBe(false);
    expect(result.errors).toBeDefined();
    expect(result.errors?.clientName).toBe('El nombre debe tener al menos 3 caracteres.');
  });

  it('debería fallar la validación si el formato del correo es inválido', async () => {
    const invalidData = { ...validData, clientEmail: 'correo-invalido' };
    const result = await createBookingAction(invalidData);

    expect(result.success).toBe(false);
    expect(result.errors).toBeDefined();
    expect(result.errors?.clientEmail).toBe('Introduce una dirección de correo electrónico válida.');
  });

  it('debería fallar la validación si el teléfono no tiene suficientes dígitos', async () => {
    const invalidData = { ...validData, clientPhone: '123' };
    const result = await createBookingAction(invalidData);

    expect(result.success).toBe(false);
    expect(result.errors).toBeDefined();
    expect(result.errors?.clientPhone).toBe('Introduce un número de teléfono válido (mínimo 9 dígitos).');
  });
});
