import { Hono } from 'hono';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import {
	BUDGET_LABELS,
	PROJECT_TYPE_LABELS,
	isBudget,
	isProjectType,
	type Budget,
	type ProjectType
} from '../shared/contact';

interface EmailSender {
	send(message: EmailMessageBuilder): Promise<EmailSendResult>;
}

export interface AppBindings
	extends Pick<
		Env,
		'CONTACT_TO' | 'CONTACT_FROM' | 'TURNSTILE_HOSTNAMES' | 'TURNSTILE_SECRET_KEY'
	> {
	EMAIL: EmailSender;
}

export const app = new Hono<{ Bindings: AppBindings }>();

const MAX_BODY_BYTES = 16 * 1024;
const MAX_TURNSTILE_TOKEN_LENGTH = 2048;
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
// Cloudflare's always-pass test secret. Only accepts Cloudflare's dummy test tokens.
const TURNSTILE_TEST_SECRET = '1x0000000000000000000000000000000AA';
const TURNSTILE_ACTION = 'contact';

type FieldName = 'name' | 'email' | 'projectType' | 'budget' | 'message' | 'turnstile';
type FieldErrors = Partial<Record<FieldName, string>>;

interface ContactPayload {
	name: string;
	email: string;
	projectType: ProjectType;
	budget: Budget;
	message: string;
	turnstileToken: string;
}

type ContactContent = Omit<ContactPayload, 'turnstileToken'>;

const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;

export function parseContactPayload(
	body: Record<string, unknown>
): { data: ContactPayload } | { fields: FieldErrors } {
	const fields: FieldErrors = {};

	const name = typeof body.name === 'string' ? body.name.trim() : '';
	if (!name) {
		fields.name = 'Enter your name.';
	} else if (name.length > 100) {
		fields.name = 'Keep your name under 100 characters.';
	} else if (CONTROL_CHARS.test(name)) {
		fields.name = 'Remove line breaks or control characters from your name.';
	}

	const email = typeof body.email === 'string' ? body.email.trim() : '';
	if (!email) {
		fields.email = 'Enter your email address.';
	} else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
		fields.email = 'Enter an email address in the format you@example.com.';
	}

	const projectType = typeof body.projectType === 'string' ? body.projectType : '';
	if (!isProjectType(projectType)) {
		fields.projectType = 'Choose a project type.';
	}

	const budget = typeof body.budget === 'string' ? body.budget : '';
	if (!isBudget(budget)) {
		fields.budget = 'Choose a budget range.';
	}

	const message = typeof body.message === 'string' ? body.message.trim() : '';
	if (!message) {
		fields.message = 'Tell us about your project.';
	} else if (message.length < 10) {
		fields.message = 'Add a little more detail (at least 10 characters).';
	} else if (message.length > 5000) {
		fields.message = 'Keep your message under 5,000 characters.';
	}

	const turnstileToken = typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';
	if (!turnstileToken) {
		fields.turnstile = 'Complete the verification and try again.';
	} else if (turnstileToken.length > MAX_TURNSTILE_TOKEN_LENGTH) {
		fields.turnstile = 'Verification failed. Please try again.';
	}

	if (Object.keys(fields).length > 0) return { fields };

	return {
		data: {
			name,
			email,
			projectType: projectType as ProjectType,
			budget: budget as Budget,
			message,
			turnstileToken
		}
	};
}

async function verifyTurnstile(
	token: string,
	secret: string,
	hostnames: string[],
	remoteIp: string | undefined
): Promise<boolean> {
	try {
		const body = new URLSearchParams({ secret, response: token });
		if (remoteIp) body.set('remoteip', remoteIp);

		const response = await fetch(TURNSTILE_VERIFY_URL, {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body,
			signal: AbortSignal.timeout(10_000)
		});
		if (!response.ok) return false;

		const result = (await response.json()) as {
			success?: unknown;
			action?: unknown;
			hostname?: unknown;
		};
		if (result.success !== true) return false;

		// Test keys always return hostname "example.com" and omit action.
		if (secret === TURNSTILE_TEST_SECRET) return true;

		return (
			result.action === TURNSTILE_ACTION &&
			typeof result.hostname === 'string' &&
			hostnames.includes(result.hostname)
		);
	} catch {
		return false;
	}
}

function escapeHtml(value: string): string {
	const entities: Record<string, string> = {
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&#39;'
	};
	return value.replace(/[&<>"']/g, (character) => entities[character] ?? character);
}

function buildContactEmail(
	data: ContactContent,
	env: Pick<AppBindings, 'CONTACT_TO' | 'CONTACT_FROM'>
) {
	const projectLabel = PROJECT_TYPE_LABELS[data.projectType];
	const budgetLabel = BUDGET_LABELS[data.budget];
	const subject = `New inquiry — ${data.name} · ${projectLabel}`;

	const text = [
		'New project inquiry from untildone.yzlabs.dev',
		'',
		`Name: ${data.name}`,
		`Email: ${data.email}`,
		`Project: ${projectLabel}`,
		`Budget: ${budgetLabel}`,
		'',
		'Message:',
		data.message,
		'',
		'Reply directly to this email to answer.'
	].join('\n');

	const safeName = escapeHtml(data.name);
	const safeEmail = escapeHtml(data.email);
	const safeProject = escapeHtml(projectLabel);
	const safeBudget = escapeHtml(budgetLabel);
	const safeMessage = escapeHtml(data.message).replace(/\r?\n/g, '<br>');

	const html = `<!doctype html>
<html lang="en">
<body style="margin:0;background:#0a0a0b;color:#f5f2ea;font-family:Arial,Helvetica,sans-serif;">
	<div style="max-width:560px;margin:0 auto;padding:32px 24px;">
		<p style="margin:0 0 10px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#d8ff3e;">Until Done · New inquiry</p>
		<h1 style="margin:0 0 24px;font-size:22px;line-height:1.35;font-weight:700;color:#f5f2ea;">${safeName} wants to talk about a ${safeProject.toLowerCase()}</h1>
		<table role="presentation" style="width:100%;border-collapse:collapse;margin:0 0 24px;font-size:15px;line-height:1.6;">
			<tr><td style="padding:6px 0;color:#a6a39b;width:92px;">Name</td><td style="padding:6px 0;color:#f5f2ea;">${safeName}</td></tr>
			<tr><td style="padding:6px 0;color:#a6a39b;">Email</td><td style="padding:6px 0;"><a href="mailto:${safeEmail}" style="color:#d8ff3e;">${safeEmail}</a></td></tr>
			<tr><td style="padding:6px 0;color:#a6a39b;">Project</td><td style="padding:6px 0;color:#f5f2ea;">${safeProject}</td></tr>
			<tr><td style="padding:6px 0;color:#a6a39b;">Budget</td><td style="padding:6px 0;color:#f5f2ea;">${safeBudget}</td></tr>
		</table>
		<div style="padding:18px 20px;border:1px solid #2a2a2e;border-radius:12px;background:#121214;font-size:15px;line-height:1.65;color:#f5f2ea;">${safeMessage}</div>
		<p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#a6a39b;">Reply directly to this email to respond to ${safeName}.</p>
	</div>
</body>
</html>`;

	return {
		to: env.CONTACT_TO,
		from: { email: env.CONTACT_FROM, name: 'Until Done' },
		replyTo: data.email,
		subject,
		text,
		html
	};
}

function errorStatusCode(code: string): { status: ContentfulStatusCode; error: string } {
	if (code === 'E_RATE_LIMIT_EXCEEDED' || code === 'E_DAILY_LIMIT_EXCEEDED') {
		return {
			status: 429,
			error: 'We cannot send messages right now. Please try again shortly or email us directly.'
		};
	}
	return {
		status: 502,
		error: 'Your message could not be sent. Please try again or email us directly.'
	};
}

app.use('*', async (c, next) => {
	await next();
	c.header('Cache-Control', 'no-store');
	c.header('X-Content-Type-Options', 'nosniff');
});

app.get('/api/health', (c) => c.json({ ok: true }));

app.post('/api/contact', async (c) => {
	const contentType = c.req.header('content-type') ?? '';
	if (!contentType.toLowerCase().startsWith('application/json')) {
		return c.json({ ok: false, error: 'Unsupported content type.' }, 415);
	}

	const declaredLength = Number(c.req.header('content-length') ?? '0');
	if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
		return c.json({ ok: false, error: 'Request is too large.' }, 413);
	}

	const raw = await c.req.text();
	if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
		return c.json({ ok: false, error: 'Request is too large.' }, 413);
	}

	let parsed: unknown;
	try {
		parsed = JSON.parse(raw);
	} catch {
		return c.json({ ok: false, error: 'Invalid request body.' }, 400);
	}
	if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
		return c.json({ ok: false, error: 'Invalid request body.' }, 400);
	}

	const body = parsed as Record<string, unknown>;

	// Honeypot: silently accept so bots learn nothing, but never send email.
	if (typeof body.website === 'string' && body.website.trim() !== '') {
		return c.json({ ok: true });
	}

	const result = parseContactPayload(body);
	if ('fields' in result) {
		return c.json(
			{ ok: false, error: 'Please check the highlighted fields.', fields: result.fields },
			400
		);
	}
	const { data } = result;

	const secret = c.env.TURNSTILE_SECRET_KEY;
	const hostnames = c.env.TURNSTILE_HOSTNAMES.split(',')
		.map((hostname) => hostname.trim())
		.filter(Boolean);

	if (!secret || (secret !== TURNSTILE_TEST_SECRET && hostnames.length === 0)) {
		console.error(
			JSON.stringify({
				event: 'contact_config_error',
				reason: secret ? 'missing_turnstile_hostnames' : 'missing_turnstile_secret'
			})
		);
		return c.json(
			{ ok: false, error: 'The contact form is temporarily unavailable. Please email us directly.' },
			503
		);
	}

	const verified = await verifyTurnstile(
		data.turnstileToken,
		secret,
		hostnames,
		c.req.header('cf-connecting-ip')
	);
	if (!verified) {
		return c.json(
			{
				ok: false,
				error: 'We could not verify that you are human. Please try again.',
				fields: { turnstile: 'Verification failed. Please try again.' }
			},
			403
		);
	}

	const { turnstileToken: _token, ...content } = data;
	const message = buildContactEmail(content, c.env);

	try {
		const sent = await c.env.EMAIL.send(message);
		console.log(JSON.stringify({ event: 'contact_email_sent', messageId: sent.messageId }));
		return c.json({ ok: true });
	} catch (error) {
		const code =
			error instanceof Error && 'code' in error && typeof error.code === 'string'
				? error.code
				: 'unknown';
		console.error(
			JSON.stringify({
				event: 'contact_email_failed',
				code,
				message: error instanceof Error ? error.message : String(error)
			})
		);
		const failure = errorStatusCode(code);
		return c.json({ ok: false, error: failure.error }, failure.status);
	}
});

app.on(['GET', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'], '/api/contact', (c) => {
	c.header('Allow', 'POST');
	return c.json({ ok: false, error: 'Method not allowed.' }, 405);
});

app.notFound((c) => c.json({ ok: false, error: 'Not found.' }, 404));

app.onError((error, c) => {
	console.error(
		JSON.stringify({
			event: 'unhandled_error',
			message: error instanceof Error ? error.message : String(error)
		})
	);
	return c.json({ ok: false, error: 'Internal server error.' }, 500);
});

export default app;
