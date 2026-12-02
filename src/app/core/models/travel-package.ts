export type PackageInclude = 'flight' | 'hotel' | 'meals' | 'assistance' | 'transport' | 'tours';

export interface TravelPackage {
  id: string;
  name: string;
  /** Texto corto sobre la tarjeta (p. ej. "Paga 1, viajan 2"). */
  badge?: string;
  summary: string;
  /** Duración legible: "4 días / 3 noches". */
  duration: string;
  includes: PackageInclude[];
  /** Detalle de lo incluido, como texto. */
  includesText?: string;
  /** Precio "desde". null => "Consultar precio". */
  price: number | null;
  currency: 'COP' | 'USD';
  /** Foto recortada para la tarjeta. */
  image: string;
  /** Flyer completo (se abre en el visor). */
  flyer?: string;
}
