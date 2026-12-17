const ATTACK_MS = 180;
const RELEASE_MS = 540;
const REACH_PX = 120;
const SMOOTH_EPSILON = 0.0005;

interface OutlinePoint {
	x: number;
	y: number;
	distance: number;
}

/** Nearest point on the rounded-rectangle outline: perpendicular foot on an edge, radial arc at a corner. */
function nearestOutlinePoint(
	width: number,
	height: number,
	rawRadius: number,
	x: number,
	y: number
): OutlinePoint | null {
	const radius = Math.max(0, Math.min(rawRadius || 0, width / 2, height / 2));
	const onHorizontalSpan = x >= radius && x <= width - radius;
	const onVerticalSpan = y >= radius && y <= height - radius;

	if (!onHorizontalSpan && !onVerticalSpan) {
		const cx = x < radius ? radius : width - radius;
		const cy = y < radius ? radius : height - radius;
		const dx = x - cx;
		const dy = y - cy;
		const distance = Math.hypot(dx, dy);

		if (radius === 0 || distance === 0) {
			const px = x < radius ? 0 : width;
			const py = y < radius ? 0 : height;
			return { x: px, y: py, distance: Math.hypot(x - px, y - py) };
		}

		return {
			x: cx + (dx / distance) * radius,
			y: cy + (dy / distance) * radius,
			distance: Math.abs(distance - radius)
		};
	}

	let best: OutlinePoint | null = null;
	const consider = (px: number, py: number) => {
		const distance = Math.hypot(x - px, y - py);
		if (!best || distance < best.distance) {
			best = { x: px, y: py, distance };
		}
	};

	if (onHorizontalSpan) {
		consider(x, 0);
		consider(x, height);
	}
	if (onVerticalSpan) {
		consider(0, y);
		consider(width, y);
	}

	return best;
}

/** Smoothstep falloff: full brightness on the border, zero at the reach limit. */
function brightnessFor(distance: number, reach: number): number {
	const t = Math.min(Math.max(1 - distance / reach, 0), 1);
	return t * t * (3 - 2 * t);
}

/**
 * Adds a glass lamp to a card outline that slides to the nearest point on the border
 * under the pointer. Brightness falls off with distance from the border; position
 * follows the pointer, brightness eases in quickly and releases slowly.
 */
export function cardGlow(node: HTMLElement) {
	const lamp = document.createElement('span');
	lamp.className = 'card-lamp';
	lamp.setAttribute('aria-hidden', 'true');

	const wash = document.createElement('span');
	wash.className = 'card-lamp-wash';
	const bloom = document.createElement('span');
	bloom.className = 'card-lamp-bloom';
	const bloomRing = document.createElement('i');
	bloomRing.className = 'card-lamp-bloom-ring';
	bloom.append(bloomRing);
	const rim = document.createElement('span');
	rim.className = 'card-lamp-rim';
	lamp.append(wash, bloom, rim);
	node.append(lamp);

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let currentLit = 0;
	let targetLit = 0;
	let raf = 0;
	let lastFrame = 0;

	function applyLit() {
		node.style.setProperty('--card-lamp-lit', currentLit.toFixed(4));
	}

	function setActive(active: boolean) {
		node.classList.toggle('is-lamp-active', active);
	}

	function tick(now: number) {
		const dt = lastFrame ? Math.min(now - lastFrame, 64) : 16.67;
		lastFrame = now;

		if (reducedMotion.matches) {
			currentLit = targetLit;
		} else {
			const duration = targetLit > currentLit ? ATTACK_MS : RELEASE_MS;
			currentLit += (targetLit - currentLit) * (1 - Math.exp((-dt * 3) / duration));
			if (Math.abs(targetLit - currentLit) < SMOOTH_EPSILON) currentLit = targetLit;
		}

		applyLit();

		if (currentLit === targetLit) {
			raf = 0;
			lastFrame = 0;
			if (currentLit === 0) setActive(false);
		} else {
			raf = requestAnimationFrame(tick);
		}
	}

	function kick() {
		if (reducedMotion.matches) {
			cancelAnimationFrame(raf);
			raf = 0;
			lastFrame = 0;
			currentLit = targetLit;
			applyLit();
			if (currentLit === 0) setActive(false);
			return;
		}

		if (!raf) {
			lastFrame = 0;
			raf = requestAnimationFrame(tick);
		}
	}

	function updatePosition(event: PointerEvent) {
		const rect = node.getBoundingClientRect();
		if (rect.width === 0 || rect.height === 0) return;

		const radius = parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0;
		const point = nearestOutlinePoint(
			rect.width,
			rect.height,
			radius,
			event.clientX - rect.left,
			event.clientY - rect.top
		);
		if (!point) return;

		node.style.setProperty('--card-lamp-x', `${point.x.toFixed(2)}px`);
		node.style.setProperty('--card-lamp-y', `${point.y.toFixed(2)}px`);
		targetLit = brightnessFor(point.distance, REACH_PX);
		setActive(true);
	}

	function onPointerMove(event: PointerEvent) {
		if (event.pointerType === 'touch') return;
		updatePosition(event);
		kick();
	}

	function onPointerLeave(event: PointerEvent) {
		if (event.pointerType === 'touch') return;
		targetLit = 0;
		kick();
	}

	node.addEventListener('pointermove', onPointerMove);
	node.addEventListener('pointerleave', onPointerLeave);
	node.addEventListener('pointercancel', onPointerLeave);

	return {
		destroy() {
			cancelAnimationFrame(raf);
			node.removeEventListener('pointermove', onPointerMove);
			node.removeEventListener('pointerleave', onPointerLeave);
			node.removeEventListener('pointercancel', onPointerLeave);
			node.classList.remove('is-lamp-active');
			node.style.removeProperty('--card-lamp-x');
			node.style.removeProperty('--card-lamp-y');
			node.style.removeProperty('--card-lamp-lit');
			lamp.remove();
		}
	};
}
