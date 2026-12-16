const CHASE_MS = 4000;
const WIGGLE_MS = 500;
const RETURN_CAP_MS = 1900;
const DOUBLE_CLICK_MS = 550;
const CURSOR_GAP = 26;
const VIEWPORT_PAD = 10;
const MAGNET_RADIUS = 200;
const MAGNET_PULL = 12;

interface Spring {
	stiffness: number;
	damping: number;
}

// Follow lags and overshoots a touch; the return is looser so it settles with a small bounce.
const FOLLOW_SPRING: Spring = { stiffness: 160, damping: 15.5 };
const RETURN_SPRING: Spring = { stiffness: 220, damping: 19.5 };
const MAGNET_SPRING: Spring = { stiffness: 260, damping: 23 };

interface Rest {
	left: number;
	top: number;
	right: number;
	bottom: number;
	cx: number;
	cy: number;
	halfW: number;
	halfH: number;
	valid: boolean;
}

type Phase = 'idle' | 'chasing' | 'wiggling' | 'returning';

/**
 * Hover arms the CTA; leaving it without clicking sends it after the pointer for a few
 * seconds, trailing the cursor's last movement direction. It wiggles, springs home, and
 * rests in an invisible magnetic radius that nudges it toward a nearby pointer.
 */
export function cursorChase(node: HTMLElement) {
	let phase: Phase = 'idle';
	let frame = 0;
	let lastFrame = 0;
	let chaseStart = 0;
	let wiggleStart = 0;
	let returnStart = 0;

	let x = 0;
	let y = 0;
	let vx = 0;
	let vy = 0;
	let goalX = 0;
	let goalY = 0;

	let rest: Rest = {
		left: 0,
		top: 0,
		right: 0,
		bottom: 0,
		cx: 0,
		cy: 0,
		halfW: 0,
		halfH: 0,
		valid: false
	};
	let restDirty = true;

	let pointerX = 0;
	let pointerY = 0;
	let lastPointer = { x: 0, y: 0, valid: false };
	let hovered = false;
	let clickGuard = false;
	let lastPointerType = 'mouse';
	let lastChaseClick = 0;
	let trailX = -1;
	let trailY = 0;
	let trailValid = false;

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	const wide = window.matchMedia('(min-width: 920px)');

	function measureRest() {
		const width = node.offsetWidth;
		const height = node.offsetHeight;
		const parent = node.offsetParent as HTMLElement | null;
		if (!width || !height || !parent) {
			rest.valid = false;
			return;
		}
		const parentRect = parent.getBoundingClientRect();
		const left = parentRect.left + node.offsetLeft;
		const top = parentRect.top + node.offsetTop;
		rest = {
			left,
			top,
			right: left + width,
			bottom: top + height,
			cx: left + width / 2,
			cy: top + height / 2,
			halfW: width / 2,
			halfH: height / 2,
			valid: true
		};
		restDirty = false;
	}

	function applyTranslate() {
		node.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
	}

	function pointerIsInside(px: number, py: number) {
		if (!node.getClientRects().length) return false;
		const rect = node.getBoundingClientRect();
		return px > rect.left + 1 && px < rect.right - 1 && py > rect.top + 1 && py < rect.bottom - 1;
	}

	function springStep(spring: Spring, dt: number, tx: number, ty: number) {
		const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
		const h = dt / steps;
		for (let i = 0; i < steps; i++) {
			vx += (-spring.stiffness * (x - tx) - spring.damping * vx) * h;
			vy += (-spring.stiffness * (y - ty) - spring.damping * vy) * h;
			x += vx * h;
			y += vy * h;
		}
	}

	function schedule() {
		if (frame) return;
		lastFrame = performance.now();
		frame = requestAnimationFrame(tick);
	}

	function resetToIdle() {
		if (frame) cancelAnimationFrame(frame);
		frame = 0;
		phase = 'idle';
		x = 0;
		y = 0;
		vx = 0;
		vy = 0;
		goalX = 0;
		goalY = 0;
		node.style.translate = '';
		node.classList.remove('is-chasing', 'is-wiggling');
	}

	function beginWiggle(now: number) {
		if (phase !== 'chasing') return;
		phase = 'wiggling';
		wiggleStart = now;
		vx = 0;
		vy = 0;
		node.classList.add('is-wiggling');
		applyTranslate();
		schedule();
	}

	function beginReturn(now: number) {
		phase = 'returning';
		returnStart = now;
		goalX = 0;
		goalY = 0;
		vx = 0;
		vy = 0;
		node.classList.remove('is-wiggling');
	}

	function tick(now: number) {
		frame = 0;
		const dt = Math.min(0.04, Math.max(0.001, (now - lastFrame) / 1000));
		lastFrame = now;

		if (phase === 'chasing' && now - chaseStart >= CHASE_MS) beginWiggle(now);
		if (phase === 'wiggling' && now - wiggleStart >= WIGGLE_MS) beginReturn(now);

		if (phase === 'idle') {
			springStep(MAGNET_SPRING, dt, goalX, goalY);
			const settled =
				Math.abs(x - goalX) < 0.06 &&
				Math.abs(y - goalY) < 0.06 &&
				Math.abs(vx) < 0.6 &&
				Math.abs(vy) < 0.6;
			if (settled) {
				x = goalX;
				y = goalY;
				vx = 0;
				vy = 0;
				if (goalX === 0 && goalY === 0) node.style.translate = '';
				else applyTranslate();
				return;
			}
			applyTranslate();
			frame = requestAnimationFrame(tick);
			return;
		}

		if (phase === 'chasing') {
			const reach = Math.abs(trailX) * rest.halfW + Math.abs(trailY) * rest.halfH + CURSOR_GAP;
			const maxX = window.innerWidth - rest.halfW - VIEWPORT_PAD;
			const maxY = window.innerHeight - rest.halfH - VIEWPORT_PAD;
			const centerX = Math.min(maxX, Math.max(rest.halfW + VIEWPORT_PAD, pointerX + trailX * reach));
			const centerY = Math.min(maxY, Math.max(rest.halfH + VIEWPORT_PAD, pointerY + trailY * reach));
			goalX = centerX - rest.cx;
			goalY = centerY - rest.cy;
			springStep(FOLLOW_SPRING, dt, goalX, goalY);
			applyTranslate();
			frame = requestAnimationFrame(tick);
			return;
		}

		if (phase === 'wiggling') {
			frame = requestAnimationFrame(tick);
			return;
		}

		if (phase === 'returning') {
			springStep(RETURN_SPRING, dt, 0, 0);
			const settled =
				Math.abs(x) < 0.08 &&
				Math.abs(y) < 0.08 &&
				Math.abs(vx) < 1 &&
				Math.abs(vy) < 1;
			if (settled || now - returnStart > RETURN_CAP_MS) {
				resetToIdle();
				return;
			}
			applyTranslate();
			frame = requestAnimationFrame(tick);
		}
	}

	function updateTrail(dx: number, dy: number) {
		const length = Math.hypot(dx, dy);
		if (length < 0.001) return;
		const wantX = -dx / length;
		const wantY = -dy / length;
		if (!trailValid) {
			trailX = wantX;
			trailY = wantY;
			trailValid = true;
			return;
		}
		const current = Math.atan2(trailY, trailX);
		const wanted = Math.atan2(wantY, wantX);
		let difference = wanted - current;
		difference = Math.atan2(Math.sin(difference), Math.cos(difference));
		const next = current + difference * 0.3;
		trailX = Math.cos(next);
		trailY = Math.sin(next);
	}

	function updateMagnet() {
		if (phase !== 'idle' || reducedMotion.matches || !wide.matches || !lastPointer.valid) return;
		if (restDirty || !rest.valid) measureRest();

		let tx = 0;
		let ty = 0;
		if (rest.valid) {
			const px = lastPointer.x;
			const py = lastPointer.y;
			const edgeX = Math.max(rest.left - px, 0, px - rest.right);
			const edgeY = Math.max(rest.top - py, 0, py - rest.bottom);
			const distance = Math.hypot(edgeX, edgeY);
			if (distance < MAGNET_RADIUS) {
				const pull = MAGNET_PULL * (1 - distance / MAGNET_RADIUS);
				const dx = px - rest.cx;
				const dy = py - rest.cy;
				const length = Math.hypot(dx, dy);
				if (length > 0.01) {
					tx = (dx / length) * pull;
					ty = (dy / length) * pull;
				}
			}
		}

		if (tx === goalX && ty === goalY) return;
		goalX = tx;
		goalY = ty;
		if (tx !== 0 || ty !== 0 || x !== 0 || y !== 0 || vx !== 0 || vy !== 0) schedule();
	}

	function releaseMagnet() {
		if (phase !== 'idle') return;
		if (goalX === 0 && goalY === 0) return;
		goalX = 0;
		goalY = 0;
		schedule();
	}

	function startChase(px: number, py: number) {
		measureRest();
		if (!rest.valid) return;

		if (!trailValid) {
			const dx = rest.cx - px;
			const dy = rest.cy - py;
			const length = Math.hypot(dx, dy);
			if (length < 1) {
				trailX = -1;
				trailY = 0;
			} else {
				trailX = dx / length;
				trailY = dy / length;
			}
			trailValid = true;
		}

		pointerX = px;
		pointerY = py;
		phase = 'chasing';
		chaseStart = performance.now();
		lastChaseClick = 0;
		node.classList.add('is-chasing');
		schedule();
	}

	function onWindowPointerMove(event: PointerEvent) {
		if (event.pointerType === 'touch') {
			lastPointerType = 'touch';
			return;
		}
		if (event.pointerType) lastPointerType = event.pointerType;
		const px = event.clientX;
		const py = event.clientY;

		if (lastPointer.valid) {
			const dx = px - lastPointer.x;
			const dy = py - lastPointer.y;
			if (Math.hypot(dx, dy) >= 0.75) updateTrail(dx, dy);
		}
		lastPointer = { x: px, y: py, valid: true };

		// View transitions can fire a synthetic leave/enter while the pointer never moved.
		// Keep the click guard until the pointer is genuinely outside the button.
		if (clickGuard && !pointerIsInside(px, py)) {
			clickGuard = false;
			hovered = false;
		}

		if (phase === 'chasing') {
			pointerX = px;
			pointerY = py;
		} else if (phase === 'idle') {
			updateMagnet();
		}
	}

	function onEnter(event: PointerEvent) {
		if (event.pointerType === 'touch') return;
		lastPointer = { x: event.clientX, y: event.clientY, valid: true };
		if (phase !== 'idle' || clickGuard) return;
		hovered = true;
	}

	function onLeave(event: PointerEvent) {
		if (clickGuard) {
			// Only a genuine exit clears the guard; spurious leaves report coordinates
			// still inside the button during route transitions.
			if (event.pointerType === 'touch' || !pointerIsInside(event.clientX, event.clientY)) {
				clickGuard = false;
			}
			hovered = false;
			return;
		}
		if (!hovered || phase !== 'idle') {
			hovered = false;
			return;
		}
		hovered = false;

		if (
			event.pointerType === 'touch' ||
			reducedMotion.matches ||
			!wide.matches ||
			!node.getClientRects().length
		) {
			return;
		}

		const blankEvent = event.clientX === 0 && event.clientY === 0;
		const px = blankEvent && lastPointer.valid ? lastPointer.x : event.clientX;
		const py = blankEvent && lastPointer.valid ? lastPointer.y : event.clientY;
		startChase(px, py);
	}

	function onClick() {
		if (lastPointerType !== 'touch') clickGuard = true;
		hovered = false;
		resetToIdle();
	}

	function onWindowPointerDown(event: PointerEvent) {
		if (event.pointerType) lastPointerType = event.pointerType;
		if (phase !== 'chasing' || event.pointerType === 'touch' || event.button !== 0) return;
		const now = performance.now();
		if (now - lastChaseClick <= DOUBLE_CLICK_MS) {
			lastChaseClick = 0;
			beginWiggle(now);
		} else {
			lastChaseClick = now;
		}
	}

	function onViewportLeave() {
		lastPointer.valid = false;
		clickGuard = false;
		hovered = false;
		releaseMagnet();
	}

	function onReducedChange() {
		if (reducedMotion.matches) {
			lastPointer.valid = false;
			clickGuard = false;
			hovered = false;
			resetToIdle();
		}
	}

	function onWideChange() {
		restDirty = true;
		if (!wide.matches) {
			lastPointer.valid = false;
			clickGuard = false;
			hovered = false;
			resetToIdle();
		} else {
			releaseMagnet();
		}
	}

	function onResize() {
		restDirty = true;
		if (phase !== 'idle') resetToIdle();
		else releaseMagnet();
	}

	const resizeObserver = new ResizeObserver(() => {
		restDirty = true;
	});

	reducedMotion.addEventListener('change', onReducedChange);
	wide.addEventListener('change', onWideChange);
	resizeObserver.observe(node);
	window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
	window.addEventListener('pointerdown', onWindowPointerDown, true);
	window.addEventListener('resize', onResize);
	window.addEventListener('blur', onViewportLeave);
	document.documentElement.addEventListener('pointerleave', onViewportLeave);
	node.addEventListener('pointerenter', onEnter);
	node.addEventListener('pointerleave', onLeave);
	node.addEventListener('click', onClick);

	return {
		destroy() {
			resetToIdle();
			resizeObserver.disconnect();
			reducedMotion.removeEventListener('change', onReducedChange);
			wide.removeEventListener('change', onWideChange);
			window.removeEventListener('pointermove', onWindowPointerMove);
			window.removeEventListener('pointerdown', onWindowPointerDown, true);
			window.removeEventListener('resize', onResize);
			window.removeEventListener('blur', onViewportLeave);
			document.documentElement.removeEventListener('pointerleave', onViewportLeave);
			node.removeEventListener('pointerenter', onEnter);
			node.removeEventListener('pointerleave', onLeave);
			node.removeEventListener('click', onClick);
		}
	};
}
