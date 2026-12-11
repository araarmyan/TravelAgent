require("dotenv").config();

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
    console.log("ERROR: TELEGRAM_BOT_TOKEN не загружен");
    process.exit(1);
}

async function check() {
    for (const method of ["getMe", "getWebhookInfo"]) {
        try {
            const response = await fetch(`https://api.telegram.org/bot${token}/${method}`);
            const data = await response.json();

            console.log(`\n${method}: HTTP ${response.status}`);

            if (data.ok) {
                if (method === "getMe") {
                    console.log("Бот:", data.result.username);
                    console.log("Имя:", data.result.first_name);
                } else {
                    console.log("Webhook URL:", data.result.url || "(не установлен)");
                    console.log("Ожидают доставки:", data.result.pending_update_count);
                    console.log("Последняя ошибка:", data.result.last_error_message || "нет");
                }
            } else {
                console.log("Ошибка Telegram:", data.description);
            }
        } catch (error) {
            console.log(`${method}: ОШИБКА СОЕДИНЕНИЯ — ${error.message}`);
        }
    }
}

check();
