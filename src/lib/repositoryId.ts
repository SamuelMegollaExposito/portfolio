import type { Repository } from '../data/types';

/** Id of the row of a repository in the "More work" list. */
export const repositoryId = (repository: Repository) => `repo-${repository.name}`;
