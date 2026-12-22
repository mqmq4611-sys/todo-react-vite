# ToDo 2.0 (React + Vite)

ToDo-застосунок, перенесений з HTML/JavaScript на React. Додавання, зміна статусу, редагування, видалення, фільтри (All, Active, Completed, Urgent), пошук, прогрес, світла й темна тема. Urgent — активні задачі з пріоритетом High або дедлайном сьогодні чи раніше.

![Світла тема](docs/screenshot-light.png)
![Темна тема](docs/screenshot-dark.png)

## Запуск
Потрібен Node.js 20.19+ або 22.12+.

    npm install
    npm run dev

## Структура
- `src/App.jsx` — стан задач, теми, фільтра й пошуку (useState, useMemo); збереження в localStorage (useEffect)
- `src/components/Header.jsx` — шапка, тема, прогрес
- `src/components/TaskForm.jsx` — додавання задачі
- `src/components/TaskFilters.jsx` — фільтри та пошук
- `src/components/TaskList.jsx` — список і порожній стан
- `src/components/TaskItem.jsx` — задача та її редагування
- `src/styles.css` — стилі
- `tests/e2e.py` — браузерні тести

## Використання AI-інструментів
- **Google Gemini**: перенесення застосунку на React-компоненти та хуки, перші виправлення.
- **Claude**: оновлення Vite (усунення вразливостей залежностей), виправлення ARIA-атрибутів фільтрів, збірка, браузерні тести, скріншоти та цей README.

## Перевірка результату
Виконано за допомогою Claude:
- `npm run build` — успішно; `npm audit` — 0 вразливостей на 22.12.2026.
- `tests/e2e.py` (Playwright, Chromium) — 17 перевірок пройдено: додавання та порожня назва, статус, фільтри, пошук, редагування й Esc, видалення, збереження після перезавантаження, темна тема, ширина 375 px, порожній список, відсутність помилок у консолі.

Повторити тести (потрібні Python і Playwright): `npm run build`, `npm run preview`, потім в іншому терміналі `python tests/e2e.py`.
## Відео
[Демонстрація роботи](docs/demo%281%29.mp4) — записано й озвучено мелодією за допомогою Claude.
