// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	interface TurnstileRenderOptions {
		sitekey: string;
		action?: string;
		theme?: 'light' | 'dark' | 'auto';
		callback?: (token: string) => void;
		'expired-callback'?: () => void;
		'error-callback'?: () => void;
		'timeout-callback'?: () => void;
	}

	interface Window {
		turnstile?: {
			render(container: HTMLElement, options: TurnstileRenderOptions): string;
			reset(widgetId?: string): void;
			remove(widgetId?: string): void;
		};
		onTurnstileLoad?: () => void;
	}

	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
