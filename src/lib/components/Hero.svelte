<script lang="ts">
	import { animate } from 'motion';
	import { onMount } from 'svelte';

	onMount(() => {
		const elements = [
			{ el: '#hero-location', delay: 0.1 },
			{ el: '#hero-heading', delay: 0.25 },
			{ el: '#hero-divider', delay: 0.4 },
			{ el: '#hero-quote', delay: 0.5 },
			{ el: '#hero-citation', delay: 0.6 },
			{ el: '#hero-buttons', delay: 0.7 },
			{ el: '#hero-scroll', delay: 0.9 }
		];

		elements.forEach(({ el, delay }) => {
			const node = document.querySelector(el) as HTMLElement;
			if (!node) return;
			node.style.opacity = '0';
			node.style.transform = 'translateY(16px)';
			animate(
				node,
				{ opacity: 1, transform: 'translateY(0px)' },
				{ delay, duration: 0.4, ease: 'easeOut' }
			);
		});
	});
</script>

<section
	class="relative flex h-screen items-center justify-center overflow-hidden text-center"
	style="background: url('src/lib/assets/church-interior.jpeg') 50% 50% / cover no-repeat fixed;"
>
	<!-- Dark overlay -->
	<div class="absolute inset-0 bg-black/55"></div>

	<!-- Content -->
	<div class="relative z-10 max-w-3xl px-6">
		<p id="hero-location" class="mb-6 text-xs tracking-[0.3em] text-gold uppercase">
			Richardson & Garland, Texas
		</p>
		<h1 id="hero-heading" class="mb-4 font-serif text-6xl leading-tight text-white md:text-7xl">
			God's Home<br /><em>and Yours</em>
		</h1>
		<div id="hero-divider" class="my-6 flex w-full items-center justify-center gap-4">
			<span class="block h-px flex-1 bg-gold"></span>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="24"
				height="24"
				viewBox="0 0 24 24"
				class="shrink-0 text-gold"
			>
				<path fill="currentColor" d="M18 14h-4v4h-4v-4H6v-4h4V6h4v4h4" />
			</svg>
			<span class="block h-px flex-1 bg-gold"></span>
		</div>
		<p id="hero-quote" class="mb-2 text-lg text-stone-200 italic">
			"This is none other than the house of God, and this is the gate of heaven."
		</p>
		<p id="hero-citation" class="text-sm tracking-widest text-gold">— Genesis 28:17</p>
		<div id="hero-buttons" class="mt-10 flex justify-center gap-4">
			<a
				href="/mass-times"
				class="bg-gold px-8 py-3 text-sm tracking-widest text-white uppercase transition-colors hover:opacity-90"
			>
				Mass Times
			</a>
			<a
				href="/about"
				class="border border-white px-8 py-3 text-sm tracking-widest text-white uppercase transition-colors hover:bg-white hover:text-stone-900"
			>
				Learn More
			</a>
		</div>
	</div>

	<!-- Scroll indicator -->
	<div
		id="hero-scroll"
		class="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-widest text-stone-400"
	>
		SCROLL
		<span class="block h-8 w-px bg-stone-400"></span>
	</div>
</section>
