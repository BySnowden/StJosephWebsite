import { animate, inView } from 'motion';

interface AnimateOptions {
	delay?: number;
	duration?: number;
}

export function fadeUp(node: HTMLElement, options: AnimateOptions = {}) {
	const { delay = 0, duration = 0.4 } = options;

	node.style.opacity = '0';
	node.style.transform = 'translateY(20px)';

	const stop = inView(node, () => {
		animate(
			node,
			{ opacity: 1, transform: 'translateY(0px)' },
			{ delay, duration, ease: 'easeOut' }
		);
	});

	return {
		destroy() {
			stop();
		}
	};
}
