import type { CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export function projectSlug(project: Project): string {
  return project.id.replace(/\.md$/, '');
}

export function projectHref(project: Project): string {
  return `/proyectos/${projectSlug(project)}/`;
}

export function projectTypeLabel(type: Project['data']['type']): string {
  const labels = {
    proyecto: 'Proyecto',
    publicacion: 'Publicación',
    campana: 'Campaña',
  };
  return labels[type];
}

export function projectStatusLabel(status: Project['data']['status']): string {
  return status === 'vigente' ? 'Vigente' : 'Archivo';
}
