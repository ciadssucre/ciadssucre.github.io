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

/*
 * Crédito del sitio. Cuando el portafolio esté publicado, basta con completar
 * `url` y el nombre pasará a ser un enlace automáticamente.
 */
export const developer = {
  label: 'Built by',
  name: 'dev.pablosc',
  url: '',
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

/*
 * Texto general y contextual: explica el papel de las organizaciones civiles y
 * el trabajo socioambiental sin atribuir cifras ni logros institucionales.
 */
export const contextNotes = [
  {
    icon: 'users',
    accent: 'clay' as const,
    label: 'Sociedad civil',
    title: 'Organizarse también es una forma de cuidar',
    body:
      'Una organización no gubernamental es una asociación de personas que decide actuar fuera del Estado y sin fines de lucro. Su papel es abrir preguntas, acompañar procesos y mantener los derechos y el territorio en la conversación pública.',
  },
  {
    icon: 'leaf',
    accent: 'forest' as const,
    label: 'Medio ambiente',
    title: 'Lo ambiental es lo cotidiano',
    body:
      'El agua, el suelo, los bosques y la biodiversidad no son un tema aparte: sostienen la alimentación, la salud y la economía de las comunidades. Cuidarlos exige mirar juntas la ciudad y el campo.',
  },
  {
    icon: 'sprout',
    accent: 'ochre' as const,
    label: 'Territorio',
    title: 'Ningún cambio es obra de una sola persona',
    body:
      'Los procesos que duran surgen de alianzas entre vecinos, productores, escuelas, jóvenes y autoridades. Escuchar, compartir información y decidir en conjunto es parte del trabajo.',
  },
];

export const contextSteps = [
  { title: 'Escuchar', body: 'Partir de lo que la comunidad ya sabe y necesita.' },
  { title: 'Documentar', body: 'Convertir la experiencia en información compartible.' },
  { title: 'Acompañar', body: 'Formar y articular con quienes ya trabajan en el territorio.' },
  { title: 'Incidir', body: 'Llevar esos aprendizajes a decisiones y políticas.' },
];
