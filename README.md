# 🍽️ Calorie-counter-Ai – AI-интеграция Telegram-бота для анализа калорий по фото еды

**Calorie-counter-Ai** — это умный Telegram-бот, который использует Open Web UI (LLM-интерфейс) для анализа фотографий еды и автоматического подсчета калорий, БЖУ и примерного веса блюда.

---

## 🚀 Возможности

- 📸 Принимает фотографии еды прямо в Telegram
- 🧠 Отправляет изображения в LLM через Open Web UI
- 🔍 Распознаёт блюда и возвращает JSON с:
  - Калориями
  - Белками
  - Жирами
  - Углеводами
  - Примерным весом
- 📊 Отображает результат в Telegram в виде форматированного ответа
- 💬 Полностью локальная или self-hosted AI-инфраструктура через Open Web UI

---

## 🛠️ Используемые технологии

- **NestJS** – бекенд и бот-логика
- **Telegraf** – интеграция Telegram Bot API
- **Open Web UI** – взаимодействие с LLM (например, Gemma, LLaMA, Mistral)
- **class-validator / class-transformer** – строгая типизация и валидация данных
- **Buffer/Image Parser** – загрузка и преобразование изображения в Base64

---

## ⚡ Быстрый старт

```bash
git clone https://github.com/your-username/сalorie-counter-Ai.git
cd сalorie-counter-Ai
Создай .env файл с параметрами для Telegram-бота и Open Web UI API.
npm install
npm run start:dev
