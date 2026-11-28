import { createClient } from '@libsql/client';

// ВПИШИ СВОИ ЗНАЧЕНИЯ ТУТ
const TURSO_DATABASE_URL = "libsql://xrocket-kaitoshoma04-hub.aws-eu-west-1.turso.io";
const TURSO_AUTH_TOKEN = "ТВОЙ_ТОКЕН_ИЗ_TURSO"; // Скопируй из Turso (Create Token -> Never)

const db = createClient({
    url: TURSO_DATABASE_URL,
    authToken: TURSO_AUTH_TOKEN,
});

export async function initDb() {
    try {
        await db.execute(`
            CREATE TABLE IF NOT EXISTS checks (
                id TEXT PRIMARY KEY,
                user_id TEXT,
                amount REAL,
                currency TEXT,
                status TEXT DEFAULT 'created',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log("DB initialized");
    } catch (e) {
        console.error("DB init error:", e);
    }
}

initDb();

export default db;
