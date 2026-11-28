import { createClient } from '@libsql/client';

const db = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
});

// Функция для создания таблицы (вызывается при старте)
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

// Вызываем инициализацию сразу при импорте модуля
initDb();

export default db;
