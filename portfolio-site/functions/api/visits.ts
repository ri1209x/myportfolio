import { D1Database } from '@cloudflare/workers-types';

interface Env {
 DB: D1Database;
}

export async function onRequest({ env }: { env: Env }) {
 try {
  // 1. アクセスログを記録 (INSERT)
  // prepare -> bind -> run のチェーンで使用します
  const insertStmt = env.DB.prepare(
   'INSERT INTO access_logs (ip_address, user_agent) VALUES (?, ?)'
  ).bind('unknown', 'bot');
  
  await insertStmt.run();

  // 2. カウントを取得 (SELECT)
  // 【修正点】env.DB.select(...) ではなく env.DB.prepare(...).first() を使用
  const statement = env.DB.prepare('SELECT COUNT(*) as count FROM access_logs');
  const result = await statement.first<{ count: number }>();
  
  // result が null の場合（レコードが1件もない等）は 0 を返す
  const count = result?.count || 0;

  return new Response(
   JSON.stringify({ visits: count }),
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