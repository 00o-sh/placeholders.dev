import { cloudflareTest } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';


export default defineConfig({
	plugins: [
		cloudflareTest({
			wrangler: {
				configPath: './wrangler.toml',
			},
		}),
	],
	test: {
		// Snapshots are stored under the full title of each test.
		taskTitleValueFormatTruncate: 0,
		deps: {
			optimizer: {
				ssr: {
					enabled: true,
					include: ['postcss', 'validate-color'],
				},
			},
		},
	},
});
