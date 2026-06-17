# Viby

Viby — це вебдодаток для музичної медіатеки. У ньому можна завантажувати треки, переглядати бібліотеку, створювати плейлісти, додавати пісні в улюблене та слухати музику через окрему панель плеєра.

## Основний функціонал

- Завантаження MP3-треків з назвою, автором, жанром і обкладинкою.
- Перегляд рекомендацій на головному екрані.
- Живий пошук за назвою або автором.
- Фільтрація за жанрами.
- Додавання треків в улюблене.
- Створення плейлістів.
- Додавання треків у плейлісти.
- Видалення треків з бібліотеки.
- Видалення плейлістів без видалення самих треків.
- Правий висувний плеєр з обкладинкою, прогресом, гучністю і кнопками керування.
- Приховування та показ плеєра.
- Перемикання попереднього і наступного треку з плеєра.
- Автоматичне перемикання музики в плейлістах і рекомендаціях.
- Розумний автопідбір наступної пісні.
- Збереження поточного треку та режиму автопідбору в localStorage.
- Перемикання мови інтерфейсу між українською та англійською.

## Технології

- Frontend: React, Vite, Material UI.
- Backend: Node.js, Express, Multer.
- Database: SQLite через `node:sqlite`.
- File storage: локальне зберігання MP3-файлів і обкладинок.

## Структура проєкту

- `frontend/src/components` — React-компоненти інтерфейсу.
- `frontend/src/context` — глобальний стан додатку.
- `frontend/src/hooks` — логіка аудіоплеєра.
- `frontend/src/i18n` — переклади.
- `frontend/src/services` — запити до API.
- `backend/src/controllers` — обробники HTTP-запитів.
- `backend/src/routes` — маршрути API.
- `backend/src/services` — робота з базою даних.
- `backend/src/config` — налаштування середовища, бази даних і завантажень.
- `backend/uploads` — завантажені аудіо та обкладинки.
- `backend/data` — SQLite-база даних.

## Скрипти

- `npm run dev` — запускає backend і frontend одночасно.
- `npm run start` — запускає тільки backend.
- `npm run build` — збирає frontend для production.
- `npm run db:init` — ініціалізує SQLite-схему.
- `npm run dev --workspace frontend` — запускає тільки Vite frontend.
- `npm run dev --workspace backend` — запускає тільки Express backend через nodemon.

## Локальні адреси

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4000`

## Основні API endpoints

- `GET /api/tracks` — отримати всі треки.
- `POST /api/tracks` — завантажити трек з MP3, обкладинкою і метаданими.
- `PATCH /api/tracks/:id/favorite` — змінити статус улюбленого треку.
- `DELETE /api/tracks/:id` — видалити трек і його файли.
- `GET /api/playlists` — отримати всі плейлісти.
- `POST /api/playlists` — створити плейліст.
- `POST /api/playlists/:id/tracks` — додати трек у плейліст.
- `DELETE /api/playlists/:id/tracks/:trackId` — прибрати трек з плейліста.
- `DELETE /api/playlists/:id` — видалити плейліст.
