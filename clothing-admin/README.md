# Админкаи мағозаи либос

Ду папка: `backend` (Express) ва `frontend` (React + TanStack Query).

## Оғоз (ду терминал лозим аст)

**1. Бэкенд**
```
cd backend
npm install
npm run dev
```
Сервер: http://localhost:5000 (файли `.env` аллакай ҳаст, email/парорлро дар он иваз кунед).

**2. Фронтенд**
```
cd frontend
npm install
npm run dev
```
Кушоед: http://localhost:5173

Вуруд: `admin@shop.tj` / `admin123`

## Сохтор
- `backend/src/server.js` — оғози сервер, вуруд
- `backend/src/db.js` — база (файли `data/db.json` худаш сохта мешавад)
- `backend/src/middleware/` — logger, auth, validate, errors
- `backend/src/routes/` — роҳҳои категория, ранг, андоза, маҳсулот
- `frontend/src/hooks/useCrud.js` — TanStack Query (useList, useSave, useRemove)
- `frontend/src/pages/` — саҳифаҳо
