(function initNavbar() {
	const nav = document.querySelector('nav');
	if (!nav) return;
	window.addEventListener(
		'scroll',
		() => {
			nav.classList.toggle('scrolled', window.scrollY > 16);
		},
		{ passive: true },
	);
})();

(function initMobileNav() {
	const toggle = document.querySelector('[data-nav-toggle]');
	const drawer = document.getElementById('mobile-drawer');
	const backdrop = document.querySelector('.nav-backdrop');
	if (!toggle || !drawer || !backdrop) return;

	const closeButtons = drawer.querySelectorAll('[data-nav-close]');
	const interactiveItems = drawer.querySelectorAll('a, button');

	function setOpen(isOpen) {
		document.body.classList.toggle('nav-open', isOpen);
		toggle.setAttribute('aria-expanded', String(isOpen));
		drawer.setAttribute('aria-hidden', String(!isOpen));
		if (!isOpen) {
			return;
		}
		const closeButton = drawer.querySelector('.nav-drawer-close');
		if (closeButton) {
			closeButton.focus();
		}
	}

	toggle.addEventListener('click', () => {
		setOpen(!document.body.classList.contains('nav-open'));
	});

	closeButtons.forEach(button => {
		button.addEventListener('click', () => setOpen(false));
	});

	interactiveItems.forEach(item => {
		item.addEventListener('click', () => setOpen(false));
	});

	window.addEventListener('keydown', event => {
		if (event.key === 'Escape') {
			setOpen(false);
		}
	});

	window.addEventListener('resize', () => {
		if (window.innerWidth > 900) {
			setOpen(false);
		}
	});

	backdrop.addEventListener('click', () => setOpen(false));
})();

(function initScrollReveal() {
	const observer = new IntersectionObserver(
		entries => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
	);

	document
		.querySelectorAll(
			'.reveal, .circle-outer, .circle-mid, .circle-inner, .stat-value',
		)
		.forEach(el => {
			observer.observe(el);
		});
})();

(function initCounters() {
	const counterMap = {
		2026: { end: 2026, prefix: '', suffix: '' },
		'100%': { end: 100, prefix: '', suffix: '%' },
		0: { end: 0, prefix: '', suffix: '' },
		'∞': { end: null, prefix: '', suffix: '∞' },
	};

	const counterObserver = new IntersectionObserver(
		entries => {
			entries.forEach(entry => {
				if (!entry.isIntersecting) return;
				const el = entry.target;
				const raw = el.dataset.target;
				const cfg = counterMap[raw];
				if (!cfg) return;

				counterObserver.unobserve(el);

				if (cfg.end === null) {
					el.classList.add('is-visible');
					return;
				}

				el.classList.add('is-visible');

				const duration = 1200;
				const start = performance.now();
				const from = cfg.end > 10 ? Math.round(cfg.end * 0.4) : 0;

				function tick(now) {
					const elapsed = now - start;
					const progress = Math.min(elapsed / duration, 1);
					const eased = 1 - Math.pow(1 - progress, 3);
					const value = Math.round(from + (cfg.end - from) * eased);
					el.textContent = cfg.prefix + value + cfg.suffix;
					if (progress < 1) requestAnimationFrame(tick);
				}

				requestAnimationFrame(tick);
			});
		},
		{ threshold: 0.5 },
	);

	document.querySelectorAll('.stat-value[data-target]').forEach(el => {
		counterObserver.observe(el);
	});
})();

const config = {
	size: 'Medium',
	color: 'White',
	light: 'Warm',
	finish: 'Matte',
};

function selectOption(btn, group) {
	document
		.querySelectorAll(`[data-group="${group}"]`)
		.forEach(b => b.classList.remove('active'));
	btn.classList.add('active');
	config[group] = btn.dataset.value;
	updateProduct();
}

function updateProduct() {
	const badge = document.getElementById('sizeBadge');
	if (badge) {
		badge.textContent = `Size: ${config.size}`;
	}

	// Update image size
	const img = document.querySelector('#productViewer img');
	if (img) {
		const sizeMap = { Small: '55%', Medium: '75%', Large: '92%' };
		img.style.width = sizeMap[config.size] || '75%';
		img.style.height = sizeMap[config.size] || '75%';
	}

	// Update viewer background color
	const viewer = document.getElementById('productViewer');
	if (viewer) {
		const colorBtn = document.querySelector(
			`[data-group="color"][data-value="${config.color}"]`,
		);
		const bgColor = colorBtn ? colorBtn.dataset.color : null;
		if (bgColor) {
			viewer.style.background = bgColor;
			// Adjust badge contrast for light backgrounds
			const badge = document.getElementById('sizeBadge');
			if (badge) {
				badge.style.background = 'rgba(20,33,61,0.12)';
				badge.style.color = '#14213d';
			}
		}
	}
}

document.addEventListener('DOMContentLoaded', () => {
	updateProduct();

	document.querySelectorAll('[data-scroll-to]').forEach(el => {
		el.addEventListener('click', () => {
			const target = document.getElementById(el.dataset.scrollTo);
			if (target) target.scrollIntoView({ behavior: 'smooth' });
		});
	});
});
