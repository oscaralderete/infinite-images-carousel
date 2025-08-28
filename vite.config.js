import { defineConfig } from "vite";

const src = "wpe-images-carousel";

export default defineConfig({
	build: {
		lib: {
			entry: `src/${src}.js`,
			name: "WpeImagesCarousel",
			fileName: `${src}.min`,
			formats: ["cjs"],
		},
		terserOptions: {
			compress: {
				drop_console: true, // Remove console logs
				drop_debugger: true, // Remove debugger statements
			},
			mangle: {
				toplevel: true,
			},
			output: {
				comments: /@preserve|@license|@cc_on|^!/,
			},
		},
		rollupOptions: {
			output: {
				globals: {},
				banner: `/*!
Developed by Oscar Alderete for Web+apps Para Emprendedores
@author: Oscar Alderete <oscaralderete@gmail.com>
@website: https://oscaralderete.com
@version: 1.0.0
*/`,
			},
		},
		minify: "terser",
	},
});
