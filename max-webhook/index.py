# «Передатчик» заявок сайта в мессенджер MAX.
# Yandex Cloud Function: принимает POST {name, phone, message} от формы сайта
# и пересылает его в MAX от имени вашего бота.
#
# Нужные переменные окружения (задаются в консоли Yandex Cloud, не в коде!):
#   MAX_BOT_TOKEN — токен бота с dev.max.ru
#   MAX_USER_ID   — ваш user_id в MAX (узнаётся через GET /updates бота)
#
# Подробная инструкция — в README.md рядом с этим файлом.

import json
import os
import urllib.request

MAX_TOKEN = os.environ.get("MAX_BOT_TOKEN", "")
MAX_USER_ID = os.environ.get("MAX_USER_ID", "")
API_URL = "https://platform-api2.max.ru/messages?user_id=" + MAX_USER_ID

CORS_HEADERS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
}


def handler(event, context):
    # Ответ на CORS-preflight из браузера
    if event.get("httpMethod") == "OPTIONS":
        return {"statusCode": 200, "headers": CORS_HEADERS, "body": ""}

    try:
        data = json.loads(event.get("body") or "{}")
    except ValueError:
        return {"statusCode": 400, "headers": CORS_HEADERS, "body": "bad json"}

    name = str(data.get("name", "")).strip()
    phone = str(data.get("phone", "")).strip()
    comment = str(data.get("message", "")).strip()

    if len(name) < 2 or sum(c.isdigit() for c in phone) < 10:
        return {"statusCode": 400, "headers": CORS_HEADERS, "body": "invalid"}
    if not MAX_TOKEN or not MAX_USER_ID:
        return {"statusCode": 500, "headers": CORS_HEADERS, "body": "not configured"}

    text = (
        "Новая заявка с сайта «Ритуал»\n"
        "Имя: " + name + "\n"
        "Телефон: " + phone
        + ("\nКомментарий: " + comment if comment else "")
    )

    req = urllib.request.Request(
        API_URL,
        data=json.dumps({"text": text}).encode("utf-8"),
        headers={"Authorization": MAX_TOKEN, "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            sent = resp.status in (200, 201)
    except Exception:
        sent = False

    return {
        "statusCode": 200 if sent else 502,
        "headers": CORS_HEADERS,
        "body": "ok" if sent else "max send failed",
    }
