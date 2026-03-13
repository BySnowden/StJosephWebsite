<script lang="ts">
	let mobileOpen = $state(false);

	const links = [
		{ label: 'About', href: '/about' },
		{ label: 'Sacraments & Rites', href: '/sacraments' },
		{ label: 'Ministries', href: '/ministries' },
		{ label: 'Resources', href: '/resources' },
		{ label: 'Events', href: '/events' },
		{ label: 'Español', href: '/espanol' }
	];
</script>

<nav class="fixed top-0 right-0 left-0 z-50 border-b border-stone-100 bg-white/95 backdrop-blur-sm">
	<div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
		<!-- Logo -->
		<a href="/" class="flex items-center gap-3">
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="36"
				height="36"
				viewBox="0 0 24 24"
				class="text-gold"
			>
				<path fill="currentColor" d="M10.5 2h3v6H19v3h-5.5v11h-3V11H5V8h5.5z" />
			</svg>
			<div>
				<p class="font-serif text-lg leading-tight text-stone-800">St. Joseph Catholic Church</p>
				<p class="text-[10px] tracking-widest text-stone-400 uppercase">Richardson & Garland</p>
			</div>
		</a>

		<!-- Desktop Links -->
		<div class="hidden items-center gap-8 md:flex">
			{#each links as link}
				<a
					href={link.href}
					class="text-sm tracking-wide text-stone-600 uppercase transition-colors hover:text-gold"
				>
					{link.label}
				</a>
			{/each}
			<a
				href="/give"
				class="border border-gold px-4 py-2 text-sm tracking-widest text-gold uppercase transition-colors hover:bg-gold hover:text-white"
			>
				Give
			</a>
		</div>

		<!-- Mobile Toggle -->
		<button onclick={() => (mobileOpen = !mobileOpen)} class="text-stone-600 md:hidden">
			{mobileOpen ? '✕' : '☰'}
		</button>
	</div>

	<!-- Mobile Menu -->
	{#if mobileOpen}
		<div class="flex flex-col gap-4 border-t border-stone-100 bg-white px-6 py-4 md:hidden">
			{#each links as link}
				<a href={link.href} class="text-sm text-stone-600 uppercase hover:text-gold">{link.label}</a
				>
			{/each}
			<a href="/give" class="border border-gold px-4 py-2 text-center text-sm text-gold uppercase"
				>Give</a
			>
		</div>
	{/if}
</nav>
