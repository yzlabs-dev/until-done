import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	TURNSTILE_SITE_KEY: {
		description:
			'Public Turnstile site key for the contact form. Use the always-pass test key locally.',
		public: true,
		static: true,
		// Optional so the site still builds before Turnstile is configured.
		// The contact form renders the widget only when this is non-empty.
		schema: (value) => value ?? ''
	}
});
