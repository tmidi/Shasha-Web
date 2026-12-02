// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages serves project sites from https://<owner>.github.io/<repo>/.
// The deploy workflow sets SITE_URL and BASE_PATH from actions/configure-pages,
// so a custom domain works without editing this file. The defaults match
// tmidi/Shasha-Web for local builds.
const site = process.env.SITE_URL || 'https://tmidi.github.io';
const base = process.env.BASE_PATH || '/Shasha-Web';
const ogImage = new URL(`${base.replace(/\/$/, '')}/og-image.png`, site).href;

export default defineConfig({
	site,
	base,
	integrations: [
		starlight({
			title: 'Shasha',
			description:
				'Shasha is a self-hosted IPTV hub for your home network: shared provider connections, a TV guide, DVR, movies and series, and an Android TV app.',
			logo: {
				dark: './src/assets/lockup-horizontal-on-dark.svg',
				light: './src/assets/lockup-horizontal-on-light.svg',
				replacesTitle: true,
			},
			favicon: '/favicon.svg',
			head: [
				{ tag: 'link', attrs: { rel: 'icon', href: `${base.replace(/\/$/, '')}/favicon.ico`, sizes: '32x32' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${base.replace(/\/$/, '')}/apple-touch-icon.png` } },
				{ tag: 'meta', attrs: { property: 'og:image', content: ogImage } },
				{ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
			],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/tmidi/Shasha' }],
			editLink: { baseUrl: 'https://github.com/tmidi/Shasha-Web/edit/main/' },
			customCss: ['@fontsource/space-grotesk/700.css', './src/styles/custom.css'],
			sidebar: [
				{
					label: 'Project',
					items: [
						{ label: 'Overview', slug: 'project/overview' },
						{ label: 'Features', slug: 'project/features' },
						{ label: 'Milestones', slug: 'project/milestones' },
					],
				},
				{
					label: 'Guides',
					items: [{ autogenerate: { directory: 'guides' } }],
				},
			],
		}),
	],
});
