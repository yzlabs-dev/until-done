import { error } from '@sveltejs/kit';
import { posts } from '#lib/server/blog.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => posts.map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const post = posts.find((item) => item.slug === params.slug);
	if (!post) error(404, 'Post not found');
	return { post };
};
