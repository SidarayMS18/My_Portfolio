import type { Project } from './data/projects';
export const PROJECT_OPEN_EVENT = 'portfolio:open-project';
export type OpenProjectDetail = {
  id: Project['id'];
  opener: HTMLElement | null;
};
export function openProject(id: Project['id'], opener: HTMLElement | null) {
  window.dispatchEvent(
    new CustomEvent<OpenProjectDetail>(PROJECT_OPEN_EVENT, {
      detail: { id, opener },
    }),
  );
}
