// src/index.ts
import fs from 'fs';
import path from 'path';
import { parseEnv, type EnvObject } from './parser';

export interface LoadEnvOptions {
	path?: string;
	encoding?: BufferEncoding;
	override?: boolean;
	regexMatch?: boolean;
}

export interface ConfigResult {
	parsed: EnvObject;
	error?: Error;
}

export { parseEnv, getStr, getBool, getNum } from './parser';

export function config(options: LoadEnvOptions = {}): ConfigResult {
	const filePath = options.path ?? path.resolve(process.cwd(), '.env');
	const encoding = options.encoding ?? 'utf8';
	const override = options.override ?? false;

	try {
		const raw = fs.readFileSync(filePath, { encoding });
		const parsed = parseEnv(raw);

		for (const [key, value] of Object.entries(parsed)) {
			if (override || process.env[key] === undefined) {
				process.env[key] = value;
			}
		}

		return { parsed };
	} catch (err) {
		const error = err as NodeJS.ErrnoException;
		if (error.code === 'ENOENT') {
			return { parsed: {}, error };
		}

		throw error;
	}
}
