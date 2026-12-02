/**
 * Datos de marca y contacto de Blue Travel (fuente única).
 * Los valores marcados con TODO no vienen de los flyers ni del brief: confírmalos antes de publicar.
 * Cuando la empresa exista en el backend, SiteConfigService sobreescribe teléfono/nombre
 * con lo que devuelva la API.
 */
export const BRAND = {
  name: 'Blue Travel',
  slogan: 'Bienvenido a bordo',
  rnt: '184611', // Visible en los flyers (RNT 184611)
  phones: ['315 352 8900', '302 462 4736'], // Visibles en los flyers
  whatsappNumber: '573153528900', // Formato internacional sin "+"
  whatsappGreeting: '¡Hola Blue Travel! Quiero planear mi próximo viaje. ¿Me pueden asesorar?',
  email: '', // TODO: correo oficial (se oculta si está vacío)
  address: {
    line1: 'Calle 20 # 35-35, Oficina 104',
    line2: 'Avenida Los Estudiantes',
    city: 'Pasto, Nariño, Colombia',
  },
  // TODO: horarios reales de atención
  hours: [
    { day: 'Lunes a viernes', time: 'Por confirmar' },
    { day: 'Sábados', time: 'Por confirmar' },
  ],
  // TODO: URLs reales. Si están vacías el ícono no se muestra.
  socials: {
    instagram: '',
    tiktok: '',
  },
} as const;

/** Destinos sugeridos en el cotizador (los de los flyers actuales). */
export const SUGGESTED_DESTINATIONS = [
  'Punta Cana',
  'Atacames',
  'Medellín',
  'Santa Marta',
  'Cartagena',
  'Mompiche',
  'Galápagos',
  'Turquía',
  'Perú',
  'Europa',
  'Cruceros',
];
