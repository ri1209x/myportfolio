import { D1Database } from '@cloudflare/workers-types';

interface Env {
	DB: D1Database;
}

export async function onRequestPost({ env, request }: { env: Env; request: Request }) {
	try {
		const { name, email, message } = await request.json();

		if (!name || !email || !message) {
			return new Response(
				JSON.stringify({ error: 'Missing required fields' }),
				{
					status: 400,
					headers: { 'content-type': 'application/json' },
				}
			);
		}

		// 【修正箇所】D1 は prepare -> bind -> run のチェーンで実行します
		const stmt = env.DB.prepare(
			'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)'
		).bind(name, email, message);
		
		await stmt.run();

		return new Response(
			JSON.stringify({ success: true }),
			{
				headers: { 'content-type': 'application/json' },
			}
		);
	} catch (err) {
		return new Response(
			JSON.stringify({ error: String(err) }),
			{
				status: 500,
				headers: { 'content-type': 'application/json' },
			}
		);
	}
}