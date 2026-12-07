export interface NavItem {
  label: string;
  href: string;
}

export type CategoryIconId =
  | 'landmark'
  | 'graduation-cap'
  | 'church'
  | 'heart-pulse'
  | 'trees'
  | 'route';

export interface InterestCategory {
  id: string;
  title: string;
  description: string;
  icon: CategoryIconId;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspectLabel: string;
}

export interface ProjectPillar {
  index: string;
  title: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Mapa interactivo', href: '#mapa-interactivo' },
  { label: 'Lugares de interés', href: '#lugares-interes' },
  { label: 'Conoce San Agustín', href: '#conoce-san-agustin' },
  { label: 'Acerca del proyecto', href: '#acerca-del-proyecto' },
];

export const HERO_IMAGE = {
  src: '/assets/aistudio/San_Agustin_Portada_df085412.jpg',
  alt: 'Vista aérea del distrito de San Agustín en Usulután Oeste, El Salvador',
};

export const INTEREST_CATEGORIES: InterestCategory[] = [
  {
    id: 'instituciones-publicas',
    title: 'Instituciones públicas',
    description:
      'Sedes destinadas a la atención ciudadana, gestión local y servicios administrativos del distrito.',
    icon: 'landmark',
  },
  {
    id: 'centros-escolares',
    title: 'Centros escolares',
    description:
      'Escuelas e instituciones de enseñanza que impulsan la formación académica en la comunidad.',
    icon: 'graduation-cap',
  },
  {
    id: 'espacios-publicos',
    title: 'Espacios públicos',
    description:
      'Parque y espacios abiertos para el encuentro vecinal y recreación.',
    icon: 'trees',
  },
  {
    id: 'calles-y-avenidas',
    title: 'Calles y avenidas',
    description:
      'Trazado vial urbano y rutas principales que facilitan el desplazamiento dentro del distrito.',
    icon: 'route',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'parque-central',
    src: '/src/assets/images/galeria_parque_central_1796674254544.jpg',
    alt: 'Parque en el centro del distrito',
    caption: 'Espacio de convivencia ciudadana en el casco urbano.',
    aspectLabel: 'Vida comunitaria',
  },
  {
    id: 'iglesia-municipal',
    src: '/src/assets/images/galeria_iglesia_municipal_1796674255532.jpg',
    alt: 'Fachada de iglesia parroquial',
    caption: 'Arquitectura y entorno parroquial.',
    aspectLabel: 'Patrimonio local',
  },
  {
    id: 'entorno-usulutan',
    src: '/src/assets/images/galeria_paisaje_usulutan_1796674255207.jpg',
    alt: 'Usulután, El Salvador',
    caption: 'Paisaje natural de San Agustín, Usulután Oeste.',
    aspectLabel: 'Entorno natural',
  },
  {
    id: 'calles-tradicionales',
    src: '/src/assets/images/galeria_calles_pueblo_1796674256644.jpg',
    alt: 'Calle tranquila con arquitectura tradicional',
    caption: 'Vías locales y arquitectura tradicional que definen la identidad urbana.',
    aspectLabel: 'Traza urbana',
  },
];

export const PROJECT_PILLARS: ProjectPillar[] = [
  {
    index: '01.',
    title: 'Acceso abierto a la información territorial',
    description:
      'Reúne en un solo portal digital los puntos de referencia clave del distrito para consulta rápida desde cualquier dispositivo.',
  },
  {
    index: '02.',
    title: 'Herramientas digitales gratuitas',
    description:
      'Construido sobre plataformas abiertas y colaborativas como OpenStreetMap y uMap, sin costos de licencia ni barreras de registro.',
  },
  {
    index: '03.',
    title: 'Orientación para vecinos y visitantes',
    description:
      'Facilita la ubicación visual de servicios, espacios de encuentro y vías de comunicación dentro de San Agustín.',
  },
];
