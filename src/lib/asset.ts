/** Resolves a file from `public/` under the base path of the current deployment. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`;
