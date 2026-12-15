<script lang="ts">
	interface Props {
		visual: 'checkout' | 'whatsapp' | 'ops';
	}

	let { visual }: Props = $props();
</script>

<div
	class={[
		'demo-visual',
		{ checkout: visual === 'checkout', whatsapp: visual === 'whatsapp', ops: visual === 'ops' }
	]}
	aria-hidden="true"
>
	{#if visual === 'checkout'}
		<div class="window">
			<div class="window-bar">
				<span class="dots"><i></i><i></i><i></i></span>
				<span class="url-pill">order.untildone.dev/checkout</span>
			</div>
			<div class="checkout-body">
				<div class="checkout-summary">
					<p class="mini-label">Order summary</p>
					<div class="line"><span>Booking · 2 hrs</span><strong>₹1,800</strong></div>
					<div class="line"><span>Deposit · 50%</span><strong>₹900</strong></div>
					<div class="line total"><span>Total</span><strong>₹2,700</strong></div>
					<span class="mini-pill">Payment received</span>
				</div>
				<div class="checkout-pay">
					<p class="mini-label">Payment</p>
					<div class="card-row"><span class="card-chip"></span><span>•••• 4242</span></div>
					<div class="fake-btn">Pay ₹2,700.00</div>
					<span class="tiny">Secured by payment gateway</span>
				</div>
			</div>
		</div>
	{:else if visual === 'whatsapp'}
		<div class="window">
			<div class="window-bar">
				<span class="avatar"></span>
				<span class="chat-name">Order desk</span>
				<span class="status-dot"></span>
			</div>
			<div class="chat-body">
				<div class="bubble in">Hi! Do you have the 6-seat package this weekend?</div>
				<div class="bubble out">Yes — two slots left. Want me to book it?</div>
				<div class="bubble in">Yes please, Saturday morning.</div>
				<div class="auto-chip"><span class="auto-dot"></span>Order #1042 created automatically</div>
			</div>
		</div>
	{:else}
		<div class="window">
			<div class="window-bar">
				<span class="dots"><i></i><i></i><i></i></span>
				<span class="url-pill">ops.untildone.dev</span>
			</div>
			<div class="ops-body">
				<div class="ops-side">
					<span class="side-item active"></span>
					<span class="side-item"></span>
					<span class="side-item"></span>
					<span class="side-item"></span>
				</div>
				<div class="ops-main">
					<div class="ops-tiles">
						<div class="ops-tile">
							<span class="tile-k">Open jobs</span>
							<strong>14</strong>
							<span class="tile-bar"><i class="bar-68"></i></span>
						</div>
						<div class="ops-tile">
							<span class="tile-k">Done today</span>
							<strong>9</strong>
							<span class="tile-bar"><i class="bar-52"></i></span>
						</div>
					</div>
					<div class="ops-rows">
						<div class="ops-row">
							<span class="row-check"></span>
							<span class="row-text"></span>
							<span class="row-status">Done</span>
						</div>
						<div class="ops-row">
							<span class="row-check"></span>
							<span class="row-text short"></span>
							<span class="row-status accent">Active</span>
						</div>
						<div class="ops-row">
							<span class="row-check"></span>
							<span class="row-text"></span>
							<span class="row-status">Queued</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	{/if}
</div>

<style>
	.demo-visual {
		container-type: inline-size;
		position: relative;
		overflow: hidden;
		display: flex;
		aspect-ratio: 16 / 10;
		padding: clamp(0.6rem, 1.8vw, 1rem);
		border: 1px solid var(--border);
		border-radius: 18px;
		background:
			radial-gradient(120% 90% at 85% 0%, rgba(216, 255, 62, 0.1), transparent 55%),
			linear-gradient(180deg, #131315, #0b0b0d);
	}

	.demo-visual::before {
		content: '';
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(245, 242, 234, 0.05) 1px, transparent 1px),
			linear-gradient(90deg, rgba(245, 242, 234, 0.05) 1px, transparent 1px);
		background-size: 28px 28px;
		-webkit-mask-image: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.7), transparent 78%);
		mask-image: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.7), transparent 78%);
		pointer-events: none;
	}

	.window {
		position: relative;
		z-index: 1;
		display: flex;
		flex: 1 1 auto;
		flex-direction: column;
		overflow: hidden;
		inline-size: 100%;
		min-inline-size: 0;
		border: 1px solid var(--border-strong);
		border-radius: 2.6cqw;
		background: var(--surface);
		box-shadow: 0 2.5cqw 5cqw rgba(0, 0, 0, 0.45);
	}

	.window-bar {
		display: flex;
		align-items: center;
		gap: 1.5cqw;
		block-size: 6.8cqw;
		padding-inline: 2.4cqw;
		border-block-end: 1px solid var(--border);
		background: rgba(245, 242, 234, 0.03);
		flex-shrink: 0;
	}

	.dots {
		display: inline-flex;
		gap: 0.8cqw;
		flex-shrink: 0;
	}

	.dots i {
		inline-size: 1.1cqw;
		block-size: 1.1cqw;
		border-radius: 50%;
		background: rgba(245, 242, 234, 0.22);
	}

	.dots i:first-child {
		background: rgba(216, 255, 62, 0.75);
	}

	.url-pill {
		flex: 1;
		max-inline-size: 62%;
		padding: 0.65cqw 1.5cqw;
		border-radius: 99px;
		background: rgba(245, 242, 234, 0.06);
		font-family: var(--font-mono);
		font-size: 1.55cqw;
		color: var(--text-faint);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* Checkout scene */
	.checkout-body {
		flex: 1;
		display: grid;
		grid-template-columns: 1.1fr 1fr;
		gap: 2.4cqw;
		padding: 3.2cqw;
		align-content: center;
		min-block-size: 0;
	}

	.checkout-summary,
	.checkout-pay {
		display: flex;
		flex-direction: column;
		gap: 1.5cqw;
		padding: 2.4cqw;
		border: 1px solid var(--border);
		border-radius: 2cqw;
		background: rgba(245, 242, 234, 0.02);
		min-inline-size: 0;
	}

	.checkout-pay {
		justify-content: space-between;
		border-color: rgba(216, 255, 62, 0.28);
		background: var(--accent-soft);
	}

	.mini-label {
		font-family: var(--font-mono);
		font-size: 1.75cqw;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-faint);
	}

	.line {
		display: flex;
		justify-content: space-between;
		gap: 1.5cqw;
		font-size: 2.4cqw;
		color: var(--text-muted);
		white-space: nowrap;
	}

	.line strong {
		color: var(--text);
		font-weight: 600;
	}

	.line.total {
		padding-block-start: 1.4cqw;
		border-block-start: 1px solid var(--border);
		color: var(--text);
		font-weight: 600;
	}

	.line.total strong {
		color: var(--accent);
	}

	.mini-pill {
		align-self: flex-start;
		display: inline-flex;
		align-items: center;
		gap: 0.8cqw;
		margin-block-start: auto;
		padding: 0.7cqw 1.4cqw;
		border-radius: 99px;
		background: rgba(147, 229, 127, 0.14);
		color: var(--success);
		font-family: var(--font-mono);
		font-size: 1.65cqw;
		letter-spacing: 0.04em;
		white-space: nowrap;
	}

	.mini-pill::before {
		content: '';
		inline-size: 1.05cqw;
		block-size: 1.05cqw;
		border-radius: 50%;
		background: currentColor;
	}

	.card-row {
		display: flex;
		align-items: center;
		gap: 1.3cqw;
		padding: 1.3cqw 1.6cqw;
		border: 1px solid var(--border-strong);
		border-radius: 1.4cqw;
		background: rgba(9, 9, 10, 0.45);
		font-family: var(--font-mono);
		font-size: 2cqw;
		color: var(--text);
		white-space: nowrap;
	}

	.card-chip {
		inline-size: 2.9cqw;
		block-size: 2.1cqw;
		border-radius: 0.5cqw;
		background: linear-gradient(135deg, var(--accent), #8fae1e);
		flex-shrink: 0;
	}

	.fake-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		min-block-size: 5cqw;
		border-radius: 1.4cqw;
		background: var(--accent);
		color: var(--accent-ink);
		font-size: 2.4cqw;
		font-weight: 650;
	}

	.tiny {
		font-size: 1.6cqw;
		color: var(--text-faint);
		text-align: center;
	}

	/* WhatsApp scene */
	.avatar {
		inline-size: 3.6cqw;
		block-size: 3.6cqw;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--accent), #6f8a14);
		flex-shrink: 0;
	}

	.chat-name {
		font-size: 2.4cqw;
		font-weight: 600;
	}

	.status-dot {
		margin-inline-start: auto;
		inline-size: 1.3cqw;
		block-size: 1.3cqw;
		border-radius: 50%;
		background: var(--success);
		box-shadow: 0 0 0 0.6cqw rgba(147, 229, 127, 0.16);
		flex-shrink: 0;
	}

	.chat-body {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 1.4cqw;
		padding: 3.2cqw;
		min-block-size: 0;
		overflow: hidden;
	}

	.bubble {
		max-inline-size: 74%;
		padding: 1.5cqw 2cqw;
		border-radius: 2.2cqw;
		font-size: 2.35cqw;
		line-height: 1.35;
	}

	.bubble.in {
		align-self: flex-start;
		border: 1px solid var(--border);
		border-end-start-radius: 0.7cqw;
		background: var(--surface-2);
		color: var(--text);
	}

	.bubble.out {
		align-self: flex-end;
		border-end-end-radius: 0.7cqw;
		background: var(--accent);
		color: var(--accent-ink);
		font-weight: 550;
	}

	.auto-chip {
		align-self: center;
		display: inline-flex;
		align-items: center;
		gap: 1cqw;
		margin-block-start: 0.7cqw;
		padding: 1cqw 1.7cqw;
		border: 1px solid rgba(216, 255, 62, 0.35);
		border-radius: 99px;
		background: var(--accent-soft);
		color: var(--accent);
		font-family: var(--font-mono);
		font-size: 1.75cqw;
		letter-spacing: 0.04em;
		white-space: nowrap;
	}

	.auto-dot {
		inline-size: 1.05cqw;
		block-size: 1.05cqw;
		border-radius: 50%;
		background: var(--accent);
		flex-shrink: 0;
	}

	/* Ops scene */
	.ops-body {
		flex: 1;
		display: grid;
		grid-template-columns: 8.5cqw minmax(0, 1fr);
		min-block-size: 0;
	}

	.ops-side {
		display: flex;
		flex-direction: column;
		gap: 1.4cqw;
		padding: 2.4cqw 1.7cqw;
		border-inline-end: 1px solid var(--border);
	}

	.side-item {
		display: block;
		block-size: 1.7cqw;
		border-radius: 99px;
		background: rgba(245, 242, 234, 0.12);
	}

	.side-item.active {
		background: var(--accent);
	}

	.side-item:nth-child(2) {
		inline-size: 70%;
	}

	.side-item:nth-child(3) {
		inline-size: 84%;
	}

	.side-item:nth-child(4) {
		inline-size: 60%;
	}

	.ops-main {
		display: flex;
		flex-direction: column;
		gap: 1.9cqw;
		padding: 2.8cqw;
		min-inline-size: 0;
	}

	.ops-tiles {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.7cqw;
	}

	.ops-tile {
		display: grid;
		gap: 0.7cqw;
		padding: 1.7cqw;
		border: 1px solid var(--border);
		border-radius: 1.6cqw;
		background: rgba(245, 242, 234, 0.025);
	}

	.tile-k {
		font-family: var(--font-mono);
		font-size: 1.6cqw;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-faint);
		white-space: nowrap;
	}

	.ops-tile strong {
		font-size: 3.8cqw;
		font-weight: 700;
		line-height: 1;
		color: var(--text);
	}

	.ops-tile:first-child strong {
		color: var(--accent);
	}

	.tile-bar {
		display: block;
		block-size: 0.75cqw;
		border-radius: 99px;
		background: rgba(245, 242, 234, 0.1);
		overflow: hidden;
	}

	.tile-bar i {
		display: block;
		block-size: 100%;
		border-radius: inherit;
		background: var(--accent);
	}

	.tile-bar .bar-68 {
		inline-size: 68%;
	}

	.tile-bar .bar-52 {
		inline-size: 52%;
	}

	.ops-rows {
		display: flex;
		flex-direction: column;
		gap: 1.1cqw;
	}

	.ops-row {
		display: flex;
		align-items: center;
		gap: 1.4cqw;
		padding: 1.25cqw 1.6cqw;
		border: 1px solid var(--border);
		border-radius: 1.4cqw;
		background: rgba(245, 242, 234, 0.02);
	}

	.row-check {
		inline-size: 1.8cqw;
		block-size: 1.8cqw;
		border: 1px solid var(--border-strong);
		border-radius: 0.5cqw;
		flex-shrink: 0;
	}

	.ops-row:first-child .row-check {
		border-color: var(--accent);
		background: var(--accent);
	}

	.row-text {
		flex: 1;
		max-inline-size: 42%;
		block-size: 1.35cqw;
		border-radius: 99px;
		background: rgba(245, 242, 234, 0.18);
	}

	.row-text.short {
		max-inline-size: 28%;
	}

	.row-status {
		margin-inline-start: auto;
		font-family: var(--font-mono);
		font-size: 1.55cqw;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text-faint);
		white-space: nowrap;
	}

	.row-status.accent {
		color: var(--accent);
	}
</style>
