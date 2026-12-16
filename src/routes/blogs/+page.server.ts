import { summaries } from '#lib/server/blog.js';

export const load = () => ({ posts: summaries });
