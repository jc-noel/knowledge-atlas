<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { resolve } from '$app/paths';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header>
	<div>
		Knowledge Atlas
	</div>
	<nav>
		<a href="{resolve('/')}">Concepts</a>
		<a href="{resolve('/bookshelf')}">Bookshelf</a>
	</nav>
</header>

{@render children()}
