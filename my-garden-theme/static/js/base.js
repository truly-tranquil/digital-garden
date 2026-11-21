/* The site can be mounted under a sub-path (e.g. /digital-garden on Pages). */
export const GARDEN_BASE = new URL("..", import.meta.url).pathname;
