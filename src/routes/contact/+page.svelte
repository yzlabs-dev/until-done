<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { cardGlow } from '#lib/actions/cardGlow.js';
	import Seo from '#lib/components/Seo.svelte';
	import PageHero from '#lib/components/PageHero.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { site } from '#lib/content.js';
	import { TURNSTILE_SITE_KEY } from '$app/env/public';
	import { BUDGETS, PROJECT_TYPES } from '../../../shared/contact';

	type Status = 'idle' | 'submitting' | 'error' | 'success';
	type FieldKey = 'name' | 'email' | 'projectType' | 'budget' | 'message' | 'turnstile';

	const siteKey = TURNSTILE_SITE_KEY;

	let formEl: HTMLFormElement | undefined = $state();
	let turnstileSlot: HTMLDivElement | undefined = $state();
	let statusEl: HTMLParagraphElement | undefined = $state();
	let successHeading: HTMLHeadingElement | undefined = $state();

	let turnstileWidgetId: string | undefined;
	let turnstileToken = '';
	let status: Status = $state('idle');
	let statusMessage = $state('');
	let fieldErrors: Record<string, string> = $state({});

	onMount(() => {
		if (!siteKey || !turnstileSlot) return;

		let cancelled = false;

		const renderWidget = () => {
			if (cancelled || !turnstileSlot || !window.turnstile) return;
			turnstileWidgetId = window.turnstile.render(turnstileSlot, {
				sitekey: siteKey,
				action: 'contact',
				theme: 'dark',
				callback: (token) => {
					turnstileToken = token;
					clearError('turnstile');
				},
				'expired-callback': () => {
					turnstileToken = '';
				},
				'error-callback': () => {
					turnstileToken = '';
					fieldErrors = {
						...fieldErrors,
						turnstile: 'Verification failed. Please try again.'
					};
				}
			});
		};

		if (window.turnstile) {
			renderWidget();
		} else {
			const script = document.createElement('script');
			script.src =
				'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad';
			script.async = true;
			script.addEventListener('error', () => {
				fieldErrors = {
					...fieldErrors,
					turnstile: 'Verification could not load. Check your connection and reload the page.'
				};
			});
			window.onTurnstileLoad = renderWidget;
			document.head.appendChild(script);
		}

		return () => {
			cancelled = true;
			delete window.onTurnstileLoad;
			if (turnstileWidgetId && window.turnstile) {
				window.turnstile.remove(turnstileWidgetId);
				turnstileWidgetId = undefined;
			}
		};
	});

	function clearError(key: string) {
		if (!(key in fieldErrors)) return;
		const next = { ...fieldErrors };
		delete next[key];
		fieldErrors = next;
	}

	function resetWidget() {
		if (turnstileWidgetId && window.turnstile) {
			window.turnstile.reset(turnstileWidgetId);
		}
		turnstileToken = '';
	}

	async function focusFirstError(errors: Record<string, string>) {
		const order: FieldKey[] = ['name', 'email', 'projectType', 'budget', 'message', 'turnstile'];
		const first = order.find((key) => errors[key]);
		if (!first) return;

		await tick();
		if (first === 'turnstile') {
			(statusEl ?? turnstileSlot)?.focus();
			return;
		}
		formEl?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (status === 'submitting' || !formEl) return;

		const data = new FormData(formEl);
		const payload = {
			name: String(data.get('name') ?? ''),
			email: String(data.get('email') ?? ''),
			projectType: String(data.get('projectType') ?? ''),
			budget: String(data.get('budget') ?? ''),
			message: String(data.get('message') ?? ''),
			website: String(data.get('website') ?? ''),
			turnstileToken
		};

		if (siteKey && !turnstileToken) {
			const errors = { turnstile: 'Complete the verification before sending.' };
			fieldErrors = errors;
			status = 'error';
			statusMessage = 'Please complete the verification before sending your message.';
			await focusFirstError(errors);
			return;
		}

		fieldErrors = {};
		status = 'submitting';
		statusMessage = 'Sending your message…';

		let succeeded = false;
		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload)
			});
			const result = (await response.json().catch(() => null)) as {
				ok?: boolean;
				error?: string;
				fields?: Record<string, string>;
			} | null;

			if (response.ok && result?.ok === true) {
				succeeded = true;
				status = 'success';
				statusMessage = 'Message sent.';
				fieldErrors = {};
				formEl.reset();
				await tick();
				successHeading?.focus();
				return;
			}

			const errors = result?.fields ?? {};
			fieldErrors = errors;
			status = 'error';
			statusMessage =
				result?.error ?? 'Your message could not be sent. Please try again or email us directly.';

			if (Object.keys(errors).length > 0) {
				await focusFirstError(errors);
			} else {
				await tick();
				statusEl?.focus();
			}
		} catch {
			status = 'error';
			statusMessage =
				'Network error — please check your connection and try again, or email us directly.';
			await tick();
			statusEl?.focus();
		} finally {
			if (!succeeded) {
				resetWidget();
			}
		}
	}

	async function sendAnother() {
		status = 'idle';
		statusMessage = '';
		fieldErrors = {};
		await tick();
		resetWidget();
		formEl?.querySelector<HTMLElement>('[name="name"]')?.focus();
	}
</script>

<Seo
	title="Contact"
	path="/contact"
	description="Tell Until Done about your project — custom web apps, payment gateways, WhatsApp and workflow automation, or internal tools."
/>

<PageHero
	index="Contact"
	eyebrow="Start a conversation"
	lede="Share a little about what you're trying to build or fix. We'll reply by email with questions or a clear next step."
>
	{#snippet title()}Tell us your <em class="serif">“what if.”</em>{/snippet}
</PageHero>

<section class="section contact-section">
	<div class="container contact-grid">
		<aside class="contact-aside">
			<div class="card contact-card reveal" use:cardGlow>
				<p class="eyebrow">Prefer email?</p>
				<a class="contact-mail" href={`mailto:${site.email}`}>{site.email}</a>
				<p class="contact-aside-copy">
					Send a note directly and we'll reply from there. No forms, no scheduler.
				</p>
			</div>

			<div class="contact-steps reveal">
				<p class="eyebrow">What happens next</p>
				<ol class="next-steps">
					<li>
						<span class="step-index" aria-hidden="true">01</span>
						<div>
							<strong>We read your note.</strong>
							<p>We look at what you're trying to build or fix, and what “done” means.</p>
						</div>
					</li>
					<li>
						<span class="step-index" aria-hidden="true">02</span>
						<div>
							<strong>We reply by email.</strong>
							<p>Usually with a few sharp questions or a suggested next step.</p>
						</div>
					</li>
					<li>
						<span class="step-index" aria-hidden="true">03</span>
						<div>
							<strong>If it's a fit, we scope it.</strong>
							<p>Clear scope, fixed price, then we get to work — until done.</p>
						</div>
					</li>
				</ol>
			</div>
		</aside>

		<div class="card form-card reveal" use:cardGlow>
			{#if status === 'success'}
				<div class="success-panel" role="status">
					<span class="success-icon"><Icon name="check" size={26} /></span>
					<h2 bind:this={successHeading} tabindex="-1" class="success-title">Message sent.</h2>
					<p class="success-copy">
						Thanks — we'll reply by email. If you want to add anything, email us directly at
						<a href={`mailto:${site.email}`}>{site.email}</a>.
					</p>
					<button class="btn btn-ghost" type="button" onclick={sendAnother}>
						Send another message
					</button>
				</div>
			{/if}

			<form
				bind:this={formEl}
				class="contact-form"
				hidden={status === 'success'}
				onsubmit={handleSubmit}
			>
				<div class="form-head">
					<h2 class="form-title">Tell us about the project</h2>
					<p class="form-intro">
						A few lines is enough. The more context, the better the first reply.
					</p>
				</div>

				<div class="form-row">
					<div class="field">
						<label class="field-label" for="name">Name <span class="req" aria-hidden="true">*</span></label>
						<input
							class="field-input"
							id="name"
							name="name"
							type="text"
							autocomplete="name"
							required
							maxlength="100"
							aria-invalid={fieldErrors.name ? 'true' : undefined}
							aria-describedby={fieldErrors.name ? 'name-error' : undefined}
							oninput={() => clearError('name')}
						/>
						{#if fieldErrors.name}
							<p class="field-error" id="name-error">{fieldErrors.name}</p>
						{/if}
					</div>

					<div class="field">
						<label class="field-label" for="email">Email <span class="req" aria-hidden="true">*</span></label>
						<input
							class="field-input"
							id="email"
							name="email"
							type="email"
							autocomplete="email"
							autocapitalize="none"
							spellcheck="false"
							required
							maxlength="254"
							aria-invalid={fieldErrors.email ? 'true' : undefined}
							aria-describedby={fieldErrors.email ? 'email-error' : undefined}
							oninput={() => clearError('email')}
						/>
						{#if fieldErrors.email}
							<p class="field-error" id="email-error">{fieldErrors.email}</p>
						{/if}
					</div>
				</div>

				<div class="form-row">
					<div class="field">
						<label class="field-label" for="projectType">
							Project type <span class="req" aria-hidden="true">*</span>
						</label>
						<select
							class="field-input"
							id="projectType"
							name="projectType"
							required
							aria-invalid={fieldErrors.projectType ? 'true' : undefined}
							aria-describedby={fieldErrors.projectType ? 'projectType-error' : undefined}
							onchange={() => clearError('projectType')}
						>
							<option value="" disabled selected>Choose one…</option>
							{#each PROJECT_TYPES as option (option.value)}
								<option value={option.value}>{option.label}</option>
							{/each}
						</select>
						{#if fieldErrors.projectType}
							<p class="field-error" id="projectType-error">{fieldErrors.projectType}</p>
						{/if}
					</div>

					<div class="field">
						<label class="field-label" for="budget">
							Budget range <span class="req" aria-hidden="true">*</span>
						</label>
						<select
							class="field-input"
							id="budget"
							name="budget"
							required
							aria-invalid={fieldErrors.budget ? 'true' : undefined}
							aria-describedby={fieldErrors.budget ? 'budget-error' : undefined}
							onchange={() => clearError('budget')}
						>
							<option value="" disabled selected>Choose one…</option>
							{#each BUDGETS as option (option.value)}
								<option value={option.value}>{option.label}</option>
							{/each}
						</select>
						{#if fieldErrors.budget}
							<p class="field-error" id="budget-error">{fieldErrors.budget}</p>
						{/if}
					</div>
				</div>

				<div class="field">
					<label class="field-label" for="message">
						What are you trying to build or fix? <span class="req" aria-hidden="true">*</span>
					</label>
					<p class="field-hint" id="message-hint">
						A few sentences is plenty. Links, timelines or tools you already use all help.
					</p>
					<textarea
						class="field-input"
						id="message"
						name="message"
						rows="5"
						required
						minlength="10"
						maxlength="5000"
						aria-invalid={fieldErrors.message ? 'true' : undefined}
						aria-describedby={`message-hint${fieldErrors.message ? ' message-error' : ''}`}
						oninput={() => clearError('message')}
					></textarea>
					{#if fieldErrors.message}
						<p class="field-error" id="message-error">{fieldErrors.message}</p>
					{/if}
				</div>

				<div class="hp-field" aria-hidden="true">
					<label for="website">Website</label>
					<input id="website" name="website" type="text" tabindex="-1" autocomplete="off" />
				</div>

				{#if siteKey}
					<div class="field">
						<span class="field-label">Verification <span class="req" aria-hidden="true">*</span></span>
						<div class="turnstile-wrap">
							<div
								bind:this={turnstileSlot}
								id="turnstile-slot"
								class="turnstile-slot"
								tabindex="-1"
								aria-describedby={fieldErrors.turnstile ? 'turnstile-error' : undefined}
							></div>
						</div>
						{#if fieldErrors.turnstile}
							<p class="field-error" id="turnstile-error">{fieldErrors.turnstile}</p>
						{/if}
					</div>
				{/if}

				{#if status === 'submitting' || status === 'error'}
					<p
						bind:this={statusEl}
						class="form-status"
						role="status"
						aria-live="polite"
						tabindex="-1"
					>
						{statusMessage}
					</p>
				{/if}

				<div class="form-actions">
					<button class="btn btn-primary" type="submit" disabled={status === 'submitting'}>
						{status === 'submitting' ? 'Sending…' : 'Send message'}
						{#if status !== 'submitting'}
							<Icon name="arrow" class="icon-arrow" size={17} />
						{/if}
					</button>
					<p class="form-privacy">No newsletters, no spam. Just a reply about your project.</p>
				</div>
			</form>
		</div>
	</div>
</section>

<style>
	.contact-grid {
		display: grid;
		gap: clamp(2rem, 4vw, 3.25rem);
		align-items: start;
	}

	@media (min-width: 920px) {
		.contact-grid {
			grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
		}
	}

	.contact-aside {
		display: grid;
		gap: 1.5rem;
	}

	.contact-card {
		gap: 0.8rem;
		padding: clamp(1.35rem, 2.5vw, 1.75rem);
	}

	.contact-mail {
		font-size: clamp(1.1rem, 2vw, 1.35rem);
		font-weight: 600;
		letter-spacing: -0.015em;
		color: var(--text);
		text-decoration: underline;
		text-decoration-color: rgba(216, 255, 62, 0.45);
		text-underline-offset: 5px;
		overflow-wrap: anywhere;
		transition:
			color 160ms ease,
			text-decoration-color 160ms ease;
	}

	.contact-mail:hover {
		color: var(--accent);
		text-decoration-color: var(--accent);
	}

	.contact-aside-copy {
		color: var(--text-muted);
		font-size: 0.94rem;
		line-height: 1.6;
		text-wrap: pretty;
	}

	.contact-steps {
		display: grid;
		gap: 0.25rem;
	}

	.next-steps {
		display: grid;
		margin-block-start: 0.3rem;
	}

	.next-steps li {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: 0.85rem;
		padding-block: 0.95rem;
		border-block-start: 1px solid var(--border);
	}

	.next-steps li:last-child {
		border-block-end: 1px solid var(--border);
	}

	.step-index {
		padding-block-start: 0.2rem;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.08em;
		color: var(--accent);
	}

	.next-steps strong {
		display: block;
		font-size: 0.98rem;
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.next-steps p {
		margin-block-start: 0.2rem;
		color: var(--text-muted);
		font-size: 0.9rem;
		line-height: 1.55;
		text-wrap: pretty;
	}

	.form-card {
		padding: clamp(1.35rem, 2.8vw, 2.25rem);
	}

	.form-card form[hidden] {
		display: none;
	}

	.contact-form {
		display: grid;
		gap: 1.15rem;
	}

	.form-head {
		display: grid;
		gap: 0.3rem;
		margin-block-end: 0.15rem;
	}

	.form-title {
		font-size: clamp(1.45rem, 2.4vw, 1.85rem);
		font-weight: 680;
		letter-spacing: -0.03em;
		line-height: 1.1;
	}

	.form-intro {
		color: var(--text-muted);
		font-size: 0.94rem;
		line-height: 1.55;
	}

	.form-row {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	@media (max-width: 620px) {
		.form-row {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.hp-field {
		position: absolute;
		inset-inline-start: -10000px;
		inset-block-start: auto;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
	}

	.turnstile-wrap {
		display: flex;
		align-items: center;
		min-block-size: 65px;
	}

	.turnstile-slot {
		min-block-size: 65px;
	}

	.form-status {
		padding: 0.75rem 0.9rem;
		border: 1px solid rgba(255, 143, 122, 0.42);
		border-radius: 10px;
		background: rgba(255, 143, 122, 0.1);
		color: var(--error);
		font-size: 0.9rem;
		line-height: 1.5;
	}

	.form-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.9rem 1.2rem;
	}

	.form-privacy {
		color: var(--text-faint);
		font-size: 0.8rem;
		line-height: 1.45;
	}

	.success-panel {
		display: grid;
		justify-items: start;
		gap: 0.8rem;
		padding-block: 0.5rem;
	}

	.success-icon {
		display: grid;
		place-items: center;
		inline-size: 52px;
		block-size: 52px;
		border-radius: 50%;
		background: var(--accent);
		color: var(--accent-ink);
	}

	.success-title {
		font-size: clamp(1.9rem, 3vw, 2.4rem);
		font-weight: 700;
		letter-spacing: -0.035em;
		line-height: 1.05;
	}

	.success-copy {
		max-inline-size: 46ch;
		color: var(--text-muted);
		font-size: 0.98rem;
		line-height: 1.6;
		text-wrap: pretty;
	}

	.success-copy a {
		color: var(--accent);
		text-decoration: underline;
		text-underline-offset: 3px;
		overflow-wrap: anywhere;
	}

	.success-panel .btn {
		margin-block-start: 0.4rem;
	}
</style>
