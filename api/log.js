import db from './db.js';

export default async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "POST") return res.status(405).end();

    const { event, amount, currency, initData, check_id } = req.body || {};
    
    let userId = "unknown";
    if (initData) {
        try {
            const params = new URLSearchParams(initData);
            const userStr = params.get("user");
            if (userStr) {
                const user = JSON.parse(userStr);
                userId = user.id.toString();
            }
        } catch (e) {}
    }

    try {
        if (check_id) {
            // Проверяем, существует ли чек
            const existing = await db.execute({
                sql: "SELECT * FROM checks WHERE id = ?",
                args: [check_id]
            });

            if (existing.rows.length === 0) {
                // Создаем новый чек
                await db.execute({
                    sql: "INSERT INTO checks (id, user_id, amount, currency) VALUES (?, ?, ?, ?)",
                    args: [check_id, userId, parseFloat(amount) || 0, currency || "USDT"]
                });
            }

            // Если это активация, обновляем статус
            if (event === "activate") {
                await db.execute({
                    sql: "UPDATE checks SET status = 'activated' WHERE id = ?",
                    args: [check_id]
                });
            }
        }

        console.log("EVENT", { event, amount, currency, userId, check_id });
        res.status(200).json({ ok: true });
    } catch (e) {
        console.error("Log error:", e);
        res.status(500).json({ error: e.message });
    }
}
