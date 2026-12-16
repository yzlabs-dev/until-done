import { marked } from 'marked';
import matter from 'gray-matter';

export interface BlogPostSummary {
	slug: string;
	title: string;
	date: string;
	readTime: string;
	tags: string[];
	excerpt: string;
}

export interface BlogPost extends BlogPostSummary {
	html: string;
}

const files = import.meta.glob('/src/content/blog/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
}) as Record<string, string>;

function requireString(data: Record<string, unknown>, key: string, slug: string): string {
	const value = data[key];
	if (typeof value !== 'string' || value.trim() === '') {
		throw new Error(`Blog post "${slug}" is missing required frontmatter field "${key}".`);
	}
	return value;
}

function requireStringArray(data: Record<string, unknown>, key: string, slug: string): string[] {
	const value = data[key];
	if (
		!Array.isArray(value) ||
		value.length === 0 ||
		value.some((item) => typeof item !== 'string' || item.trim() === '')
	) {
		throw new Error(
			`Blog post "${slug}" frontmatter field "${key}" must be a non-empty list of strings.`
		);
	}
	return value.map((item) => item.trim());
}

export const posts: BlogPost[] = Object.entries(files)
	.map(([path, raw]) => {
		const slug = path.split('/').pop()!.replace(/\.md$/, '');
		const { data, content } = matter(raw);

		return {
			slug,
			title: requireString(data, 'title', slug),
			date: requireString(data, 'date', slug),
			readTime: requireString(data, 'readTime', slug),
			tags: requireStringArray(data, 'tags', slug),
			excerpt: requireString(data, 'excerpt', slug),
			html: marked.parse(content, { async: false }) as string
		} satisfies BlogPost;
	})
	.sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));

export const summaries: BlogPostSummary[] = posts.map(({ html: _html, ...summary }) => summary);
