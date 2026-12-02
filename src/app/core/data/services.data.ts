import { IconName } from '../../shared/icon.component';

export interface ServiceCard {
  id: string;
  title: string;
  /** Máx. 2 líneas. */
  description: string;
  image: string;
  icon: IconName;
  /** Mensaje prellenado para WhatsApp. */
  message: string;
}

// TODO: revisar y ajustar los textos con el equipo comercial.
export const SERVICES: ServiceCard[] = [
  {
    id: 'paquetes',
    title: 'Paquetes nacionales e internacionales',
    description: 'A tu medida, aéreos y terrestres. Diseñamos tu viaje de principio a fin.',
    image: '/images/servicio-paquetes.webp',
    icon: 'plane',
    message: 'Quiero cotizar un paquete turístico a la medida (aéreo o terrestre).',
  },
  {
    id: 'cruceros',
    title: 'Cruceros y circuitos internacionales',
    description: 'Recorre varios destinos en un solo viaje, con acompañamiento y todo organizado.',
    image: '/images/servicio-cruceros-alt.webp',
    icon: 'ship',
    message: 'Quiero información de cruceros y circuitos internacionales.',
  },
  {
    id: 'academicas',
    title: 'Excursiones académicas y corporativas',
    description: 'Viajes grupales para colegios, universidades y empresas, con logística completa.',
    image: '/images/servicio-academicas.webp',
    icon: 'graduation',
    message: 'Quiero cotizar una excursión académica o un viaje corporativo.',
  },
  {
    id: 'transporte',
    title: 'Transporte terrestre grupal',
    description: 'Traslados cómodos y seguros para tu grupo, familia o evento.',
    image: '/images/servicio-transporte.webp',
    icon: 'bus',
    message: 'Quiero cotizar transporte terrestre grupal.',
  },
  {
    id: 'asistencia',
    title: 'Asistencia médica internacional',
    description: 'Viaja tranquilo: cobertura médica en el exterior durante todo tu recorrido.',
    image: '/images/servicio-asistencia.webp',
    icon: 'heart',
    message: 'Quiero cotizar una asistencia médica internacional.',
  },
];
