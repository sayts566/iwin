// Countdown timer (1 minute)
(function () {
	const minutesEl = document.getElementById('m');
	const secondsEl = document.getElementById('s');
	const timerEl = document.getElementById('timer');
	if (!minutesEl || !secondsEl) return;

	const endTs = Date.now() + 1 * 60 * 1000;
	const tick = () => {
		const remaining = Math.max(0, endTs - Date.now());
		const m = Math.floor(remaining / 60000);
		const s = Math.floor((remaining % 60000) / 1000);
		minutesEl.textContent = String(m).padStart(2, '0');
		secondsEl.textContent = String(s).padStart(2, '0');
		if (timerEl) {
			if (remaining <= 10_000 && remaining > 0) {
				timerEl.classList.add('urgent');
			} else {
				timerEl.classList.remove('urgent');
			}
		}
		if (remaining <= 0) clearInterval(timerId);
	};
	const timerId = setInterval(tick, 250);
	tick();
})();

// Global redirect to Telegram on any click
(function () {
	const TG_URL = 'https://t.me/iwinabuz';
	let suppress = false;
	// Avoid multiple windows; simple debounce
	let lastTs = 0;
	document.addEventListener('click', (e) => {
		// If a link already clicked, allow its default
		const path = e.composedPath ? e.composedPath() : [];
		const hasAnchor = path.some((el) => el && el.tagName === 'A');
		if (hasAnchor) return;
		const now = Date.now();
		if (suppress && now - lastTs < 600) return;
		lastTs = now;
		suppress = true;
		window.open(TG_URL, '_blank', 'noopener');
		setTimeout(() => { suppress = false; }, 700);
	}, { capture: true });
})();

// Lightweight confetti effect
// Confetti removed for cleaner mobile experience

// CTA click tracking placeholder
(function () {
	const btn = document.getElementById('ctaBtn');
	if (!btn) return;
	btn.addEventListener('click', () => {
		// Place for analytics if needed
		// console.log('CTA clicked');
	});
})();


