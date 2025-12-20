// esbuild.config.mts
import esbuild from 'esbuild';

const shared = {
	entryPoints: ['src/index.ts'],
	bundle: true,
	minify: true,
	sourcemap: true,
	platform: 'node',
	target: ['node18'],
	external: [],
};

esbuild
	.build({
		...shared,
		format: 'cjs',
		outfile: 'dist/index.cjs',
	})
	.catch((err) => console.error(err));
// await Promise.all([
// 	build({
// 		...shared,
// 		format: 'cjs',
// 		outfile: 'dist/index.cjs',
// 	}),
// 	build({
// 		...shared,
// 		format: 'esm',
// 		outfile: 'dist/index.mjs',
// 	}),
// ]);
