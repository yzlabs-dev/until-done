import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { app, type AppBindings } from './index';

const validPayload = {
	name: 'Ada Lovelace',
	email: 'ada@example.com',
	projectType: 'web-app',
	budget: '200000-500000',
	message: 'We need a booking site with online payments.',
	turnstileToken: 'token-123'
};

function makeEnv(overrides: Partial<AppBindings> = {}) {
	const send = vi
		.fn<(message: EmailMessageBuilder) => Promise<EmailSendResult>>()
		.mockResolvedValue({ messageId: 'msg_test' });
	const env: AppBindings = {
		EMAIL: { send },
		CONTACT_TO: 'thinkuntildone@gmail.com',
		CONTACT_FROM: 'hello@untildone.yzlabs.dev',
		TURNSTILE_HOSTNAMES: 'untildone.yzlabs.dev',
		TURNSTILE_SECRET_KEY: 'real-turnstile-secret',
		...overrides
	};
	return { env, send };
}

function stubTurnstile(result: Record<string, unknown>, status = 200) {
	const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
		new Response(JSON.stringify(result), {
			status,
			headers: { 'Content-Type': 'application/json' }
		})
	);
	vi.stubGlobal('fetch', fetchMock);
	return fetchMock;
}

function postContact(
	env: AppBindings,
	body: Record<string, unknown> = validPayload,
	init: { headers?: Record<string, string>; raw?: string } = {}
) {
	return app.request(
		'/api/contact',
		{
			method: 'POST',
			headers: { 'Content-Type': 'application/json', ...init.headers },
			body: init.raw ?? JSON.stringify(body)
		},
		env
	);
}

const successfulTurnstile = {
	success: true,
	action: 'contact',
	hostname: 'untildone.yzlabs.dev'
};

beforeEach(() => {
	vi.spyOn(console, 'log').mockImplementation(() => {});
	vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});

describe('GET /api/health', () => {
	it('returns ok', async () => {
		const { env } = makeEnv();
		const response = await app.request('/api/health', {}, env);
		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({ ok: true });
		expect(response.headers.get('cache-control')).toBe('no-store');
	});
});

describe('POST /api/contact', () => {
	it('sends an email when the request is valid', async () => {
		const { env, send } = makeEnv();
		const fetchMock = stubTurnstile(successfulTurnstile);

		const response = await postContact(env, {
			...validPayload,
			name: 'Ada & Co <script>',
			message: 'Hello <b>there</b>\nWe need a booking site.'
		});

		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({ ok: true });
		expect(send).toHaveBeenCalledTimes(1);

		const message = send.mock.calls[0]![0];
		expect(message).toBeTypeOf('object');
		if (typeof message === 'string' || !('subject' in message)) {
			throw new Error('expected a structured email');
		}
		expect(message.to).toBe('thinkuntildone@gmail.com');
		expect(message.from).toEqual({ email: 'hello@untildone.yzlabs.dev', name: 'Until Done' });
		expect(message.replyTo).toBe('ada@example.com');
		expect(message.subject).toContain('Ada & Co <script>');
		expect(message.subject).not.toContain('\n');
		expect(message.text).toContain('Hello <b>there</b>');
		expect(message.html).toContain('&lt;b&gt;there&lt;/b&gt;');
		expect(message.html).not.toContain('<b>there</b>');
		expect(message.html).toContain('&lt;script&gt;');

		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0]!;
		expect(url).toBe('https://challenges.cloudflare.com/turnstile/v0/siteverify');
		expect(init?.method).toBe('POST');
		const sentBody = init?.body as URLSearchParams;
		expect(sentBody.get('secret')).toBe('real-turnstile-secret');
		expect(sentBody.get('response')).toBe('token-123');
	});

	it('silently accepts honeypot submissions without sending anything', async () => {
		const { env, send } = makeEnv();
		const fetchMock = stubTurnstile(successfulTurnstile);

		const response = await postContact(env, { ...validPayload, website: 'https://spam.example' });

		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({ ok: true });
		expect(send).not.toHaveBeenCalled();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('returns field errors for empty input', async () => {
		const { env, send } = makeEnv();
		const fetchMock = stubTurnstile(successfulTurnstile);

		const response = await postContact(env, {});
		const body = (await response.json()) as {
			ok: boolean;
			fields: Record<string, string>;
		};

		expect(response.status).toBe(400);
		expect(body.ok).toBe(false);
		expect(Object.keys(body.fields).sort()).toEqual([
			'budget',
			'email',
			'message',
			'name',
			'projectType',
			'turnstile'
		]);
		expect(send).not.toHaveBeenCalled();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it.each([
		['not-an-email', 'ada@'],
		['too long', `${'a'.repeat(250)}@example.com`],
		['newline injection', 'ada@example.com\nBcc: x@y.z']
	])('rejects invalid email (%s)', async (_label, email) => {
		const { env, send } = makeEnv();
		stubTurnstile(successfulTurnstile);

		const response = await postContact(env, { ...validPayload, email });
		const body = (await response.json()) as { fields: Record<string, string> };

		expect(response.status).toBe(400);
		expect(body.fields.email).toBeTruthy();
		expect(send).not.toHaveBeenCalled();
	});

	it('rejects unknown project types and budgets', async () => {
		const { env } = makeEnv();
		stubTurnstile(successfulTurnstile);

		const response = await postContact(env, {
			...validPayload,
			projectType: 'toString',
			budget: '__proto__'
		});
		const body = (await response.json()) as { fields: Record<string, string> };

		expect(response.status).toBe(400);
		expect(body.fields.projectType).toBeTruthy();
		expect(body.fields.budget).toBeTruthy();
	});

	it('rejects control characters in names', async () => {
		const { env } = makeEnv();
		stubTurnstile(successfulTurnstile);

		const response = await postContact(env, { ...validPayload, name: 'Ada\nBcc: x@y.z' });
		const body = (await response.json()) as { fields: Record<string, string> };

		expect(response.status).toBe(400);
		expect(body.fields.name).toBeTruthy();
	});

	it('rejects too-short and too-long messages', async () => {
		const { env } = makeEnv();
		stubTurnstile(successfulTurnstile);

		const short = await postContact(env, { ...validPayload, message: 'short' });
		const long = await postContact(env, { ...validPayload, message: 'x'.repeat(5001) });

		expect(short.status).toBe(400);
		expect(long.status).toBe(400);
	});

	it('requires JSON content type', async () => {
		const { env, send } = makeEnv();
		stubTurnstile(successfulTurnstile);

		const response = await postContact(env, validPayload, {
			headers: { 'Content-Type': 'text/plain' }
		});

		expect(response.status).toBe(415);
		expect(send).not.toHaveBeenCalled();
	});

	it('rejects malformed or non-object JSON', async () => {
		const { env } = makeEnv();
		stubTurnstile(successfulTurnstile);

		const malformed = await postContact(env, validPayload, { raw: '{"name":' });
		const array = await postContact(env, validPayload, { raw: '[]' });

		expect(malformed.status).toBe(400);
		expect(array.status).toBe(400);
	});

	it('rejects oversized bodies', async () => {
		const { env, send } = makeEnv();
		stubTurnstile(successfulTurnstile);

		const response = await postContact(env, {
			...validPayload,
			message: 'x'.repeat(17_000)
		});

		expect(response.status).toBe(413);
		expect(response.headers.get('content-type')).toContain('application/json');
		expect(send).not.toHaveBeenCalled();
	});

	it('rejects a missing Turnstile token before calling siteverify', async () => {
		const { env, send } = makeEnv();
		const fetchMock = stubTurnstile(successfulTurnstile);

		const response = await postContact(env, { ...validPayload, turnstileToken: '' });
		const body = (await response.json()) as { fields: Record<string, string> };

		expect(response.status).toBe(400);
		expect(body.fields.turnstile).toBeTruthy();
		expect(fetchMock).not.toHaveBeenCalled();
		expect(send).not.toHaveBeenCalled();
	});

	it.each([
		['failure result', { success: false, 'error-codes': ['invalid-input-response'] }, 200],
		['wrong action', { ...successfulTurnstile, action: 'signup' }, 200],
		['wrong hostname', { ...successfulTurnstile, hostname: 'evil.example' }, 200],
		['siteverify 500', successfulTurnstile, 500]
	])('fails closed on %s', async (_label, result, status) => {
		const { env, send } = makeEnv();
		stubTurnstile(result, status);

		const response = await postContact(env);
		const body = (await response.json()) as { fields?: Record<string, string> };

		expect(response.status).toBe(403);
		expect(body.fields?.turnstile).toBeTruthy();
		expect(send).not.toHaveBeenCalled();
	});

	it('fails closed when siteverify is unreachable', async () => {
		const { env, send } = makeEnv();
		vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockRejectedValue(new Error('network down')));

		const response = await postContact(env);

		expect(response.status).toBe(403);
		expect(send).not.toHaveBeenCalled();
	});

	it('returns 503 when the Turnstile secret is not configured', async () => {
		const { env, send } = makeEnv({ TURNSTILE_SECRET_KEY: '' });
		const fetchMock = stubTurnstile(successfulTurnstile);

		const response = await postContact(env);

		expect(response.status).toBe(503);
		expect(fetchMock).not.toHaveBeenCalled();
		expect(send).not.toHaveBeenCalled();
	});

	it('returns 503 when no hostnames are configured for a real secret', async () => {
		const { env, send } = makeEnv({ TURNSTILE_HOSTNAMES: ' , ' });
		const fetchMock = stubTurnstile(successfulTurnstile);

		const response = await postContact(env);

		expect(response.status).toBe(503);
		expect(fetchMock).not.toHaveBeenCalled();
		expect(send).not.toHaveBeenCalled();
	});

	it('accepts the always-pass Turnstile test secret response without action or hostname', async () => {
		const { env, send } = makeEnv({
			TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA'
		});
		stubTurnstile({ success: true, hostname: 'example.com' });

		const response = await postContact(env);

		expect(response.status).toBe(200);
		expect(send).toHaveBeenCalledTimes(1);
	});

	it('does not let the test secret bypass a failed verification', async () => {
		const { env, send } = makeEnv({
			TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA'
		});
		stubTurnstile({ success: false, 'error-codes': ['invalid-input-response'] });

		const response = await postContact(env);

		expect(response.status).toBe(403);
		expect(send).not.toHaveBeenCalled();
	});

	it('maps rate limit errors to 429 without leaking internals', async () => {
		const { env, send } = makeEnv();
		stubTurnstile(successfulTurnstile);
		send.mockRejectedValue(
			Object.assign(new Error('rate limit exceeded for account'), { code: 'E_RATE_LIMIT_EXCEEDED' })
		);

		const response = await postContact(env);
		const body = (await response.json()) as { error: string };

		expect(response.status).toBe(429);
		expect(body.error).not.toContain('rate limit exceeded for account');
	});

	it('returns a generic 502 when email sending fails', async () => {
		const { env, send } = makeEnv();
		stubTurnstile(successfulTurnstile);
		send.mockRejectedValue(
			Object.assign(new Error('E_SENDER_DOMAIN_NOT_AVAILABLE'), {
				code: 'E_SENDER_DOMAIN_NOT_AVAILABLE'
			})
		);

		const response = await postContact(env);
		const body = (await response.json()) as { error: string };

		expect(response.status).toBe(502);
		expect(body.error).toContain('email us directly');
		expect(body.error).not.toContain('E_SENDER_DOMAIN_NOT_AVAILABLE');
	});
});

describe('routing', () => {
	it('returns 405 for unsupported methods on /api/contact', async () => {
		const { env } = makeEnv();
		const response = await app.request('/api/contact', { method: 'GET' }, env);
		expect(response.status).toBe(405);
		expect(response.headers.get('allow')).toBe('POST');
	});

	it('returns JSON 404 for unknown API routes', async () => {
		const { env } = makeEnv();
		const response = await app.request('/api/nope', {}, env);
		expect(response.status).toBe(404);
		expect(await response.json()).toEqual({ ok: false, error: 'Not found.' });
	});
});
