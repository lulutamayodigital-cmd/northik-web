// Reglas de disponibilidad de la agenda de Northik.
// Cambia aquí los horarios; no hace falta tocar nada más.

export const CONFIG = {
  // Los calendarios van en AGENDA_CALENDARIOS (wrangler.jsonc): el primero recibe las citas
  // y en todos se revisan las horas ocupadas.

  zonaHoraria: 'America/Bogota',

  // Franjas por día de la semana (hora local, formato 24 h).
  // Día sin franjas = sin citas.
  franjas: {
    lunes: [{ desde: '15:00', hasta: '16:00' }],
    martes: [{ desde: '09:00', hasta: '10:00' }],
    miercoles: [{ desde: '09:00', hasta: '10:00' }],
    jueves: [{ desde: '15:00', hasta: '16:00' }],
    viernes: [],
    sabado: [],
    domingo: [],
  },

  duracionMin: 20, // duración de cada cita
  pausaMin: 10, // tiempo libre entre citas

  anticipacionMinHoras: 24, // no se puede reservar con menos de esto
  anticipacionMaxDias: 60, // ni más allá de esto

  sinCitasEnFestivosDeColombia: true,

  // Días sin citas propios (vacaciones, viajes…), además de los festivos. Formato 'AAAA-MM-DD'.
  // Ejemplo: diasSinCitas: ['2026-12-24', '2026-12-31'],
  // 2026-11-30: compromiso a la hora de la agenda (25 nov).
  // 2026-12-17: Lulu deja en diciembre solo lun 21 y lun 28 a las 3:00 p. m.; se retoma el 4 ene.
  diasSinCitas: ['2026-11-30', '2026-12-07', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-29',
    '2026-12-30', '2026-12-31', '2027-01-02', '2027-01-03'],

  // Horas sueltas sin citas, en hora local. Formato 'AAAA-MM-DD HH:MM' (la hora de inicio de la cita).
  horasSinCitas: ['2026-12-21 15:30', '2026-12-28 15:30'],

  // Hoja privada en el Drive de la cuenta de Google conectada (su ID va en AGENDA_SHEET_ID, wrangler.jsonc).
  hoja: {
    nombre: 'Northik · Agenda',
    pestana: 'Citas',
    columnas: ['Fecha de reserva', 'Fecha de la cita', 'Hora', 'Nombre', 'Correo', 'WhatsApp',
      'Qué quiere lograr', 'Mensaje', 'Origen', 'ID del evento', 'Estado'],
  },

  // El borrado mensual elimina filas y eventos de /agenda con más de estos meses.
  conservacionMeses: 24,

  whatsapp:
    'https://wa.me/573052265483?text=Hola%2C%20quiero%20agendar%20la%20llamada%20de%2020%20minutos',
};

export const OBJETIVOS = [
  'Aparecer en video sin grabarme (gemelo digital)',
  'Saber qué publicar y a quién (estrategia)',
  'Trabajar con creadores de contenido',
  'Automatizar la atención de mi negocio',
  'Otro',
];
