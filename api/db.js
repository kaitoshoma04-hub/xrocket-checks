import { createClient } from '@libsql/client';

// ВПИШИ СВОИ ЗНАЧЕНИЯ ТУТ
const TURSO_DATABASE_URL = "libsql://xrocket-kaitoshoma04-hub.aws-eu-west-1.turso.io";
const TURSO_AUTH_TOKEN = "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3OTU5MDc0NzUsImlkIjoiMDFhMjI0NmMtODAwMS03YmQyLWIxYjQtN2FlMTI1NjhlYjFkIiwia2lkIjoidEdwVGlVbzRYWTNDVjJ1ajJYcGhXRzE0d0M1bFFPNWhKLXdySFlFcnNfRSIsInJpZCI6IjJiYWMyNjFmLTE5OWMtNDA4Ny04M2Q1LTU5NmY3YWUzNGRiYyJ9.kQTSySXAO-lZyiO9k31M0JSQNa4t6QpTawRlRyoTpgi2y0FAsnEOBuxN6lVlerFk_qhRka8b8JwfP8ffU51WCw"; // Скопируй из Turso (Create Token -> Never)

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
