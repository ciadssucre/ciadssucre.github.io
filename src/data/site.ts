export const site = {
  name: 'CIADS',
  legalName: 'Centro de Iniciativas y Acción para el Desarrollo Sostenible',
  description:
    'Organización sin fines de lucro de Sucre, Bolivia. Trabajamos en medio ambiente, derechos humanos, agroecología y género junto a comunidades de Chuquisaca.',
  url: 'https://ciadssucre.github.io',
  email: 'ciads.directorio@gmail.com',
  phone: '+591 72885353',
  phoneHref: '+59172885353',
  campaignPhone: '+591 71169220',
  whatsapp:
    'https://wa.me/59172885353?text=Hola%2C%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20sobre%20CIADS.',
  address: {
    street: 'Calle J. Prudencio #590',
    city: 'Sucre',
    country: 'Bolivia',
  },
  facebook: 'https://www.facebook.com/share/P3NsTUiu7vyQkkhb/?mibextid=A7sQZp',
  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'Proyectos', href: '/proyectos/' },
    { label: 'Acerca de', href: '/acerca-de/' },
    { label: 'Contacto', href: '/contacto/' },
  ],
};

export const mission =
  'Accionar rescatando iniciativas de desarrollo sostenible, valores étnico-culturales con criterio de preservación de los recursos naturales, justicia de género generacional y uso de tecnologías adecuadas, con gestión gerencial de programas y proyectos.';

export const vision =
  'Ser una entidad emancipadora de iniciativas, con capacidad técnico-científica, que interactúa en el desarrollo sostenible y en la operativización de derechos, trabajando en reciprocidad con jóvenes, pueblos indígenas y mujeres.';

export const areas = [
  {
    icon: 'leaf',
    title: 'Medio ambiente',
    description:
      'Conservación de ecosistemas, cuidado del agua y protección de la biodiversidad de Chuquisaca.',
  },
  {
    icon: 'users',
    title: 'Derechos humanos',
    description:
      'Acompañamiento a pueblos indígenas y comunidades rurales en el ejercicio de sus derechos.',
  },
  {
    icon: 'sprout',
    title: 'Agroecología',
    description:
      'Investigación, conservación de semillas nativas y producción sostenible para la seguridad alimentaria.',
  },
  {
    icon: 'book',
    title: 'Género y juventud',
    description:
      'Participación de mujeres y jóvenes en la vida comunitaria, con justicia de género generacional.',
  },
];

export const projectTypes = {
  proyecto: 'Proyecto',
  publicacion: 'Publicación',
  campana: 'Campaña',
} as const;
