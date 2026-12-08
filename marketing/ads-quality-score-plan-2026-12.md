# Google Ads — план повышения Quality Score (декабрь 2026)

Основа: выгрузка ключевых слов от 2026-12-08. Цель: слова, на которые уходит бюджет, с 3–5/10 до 7–8/10.
Это не гарантия: QS считает Google. Список ниже убирает известные причины низкой оценки.

## 1. Gutter Cleaning (сейчас 3–5/10)

Сейчас всё в одной группе. Разбить так (слова без кавычек = broad, убрать, если есть phrase/exact):

| Новая группа | Ключевые слова | Посадочная страница |
|---|---|---|
| Gutter – Core | [gutter cleaning], "gutter cleaning", "gutter cleaning service", [gutter cleaning services], "professional gutter cleaning", "house gutter cleaning", "clean out gutters" | /gutter-cleaning-chicago |
| Gutter – Downspouts & clogs | "gutter and downspout cleaning", "clogged gutters" | /gutter-cleaning-chicago |
| Gutter – Near me | [gutter cleaning near me], "gutter cleaning near me", "gutter cleaners near me", "gutter cleaning services near me", "roof gutter cleaning near me" | /gutter-cleaning-chicago |
| Gutter – Chicago | [gutter cleaners chicago] | /gutter-cleaning-chicago (сейчас ведёт на /services/gutter-services — заменить) |
| Gutter – Companies / licensed | "gutter cleaning companies", "licensed gutter cleaners" | /gutter-cleaning-chicago (блок licensed & insured уже есть) |
| Gutter – Roof | "roof gutter cleaning", [roof gutter cleaning], "roof and gutter cleaning" | /gutter-cleaning-chicago или /roof-cleaning-chicago |
| Gutter – Window + gutter | [window and gutter cleaning] | /gutter-cleaning-chicago (блок «Window + Gutter» уже есть) |
| Gutter – Repair | "gutter cleaning and repair near me" | /gutter-cleaning-chicago |
| Gutter – Aurora | [gutter cleaning aurora il] | нет страницы; проверить, что Aurora входит в зону обслуживания. Иначе приостановить |

В каждой группе: 1 тема, заголовки объявления содержат фразу из слова (например, «Gutter Cleaning Near Me»).

## 2. Pressure / Soft Washing (сейчас 3–5/10)

- Слова: "power washing" (самый заметный по показам), [power washing services], [power washing company near me], [powerwashing near me], [house washing], [house washing services], [driveway pressure washing], [chicago pressure washing], [pressure washing chicago].
- Страница `/pressure-washing-chicago` называет услугу «Pressure & Soft Washing», но фраз «power washing» и «house washing» в заголовке и подзаголовке нет. Добавить их в `pageTitle`/`heroSubtitle` или отдельный блок на странице (например, «Power Washing & House Washing»).
- Разбить на группы: Power washing / House washing / Driveway / Chicago.
- Есть готовый план: `marketing/pressure-washing-ad-groups-plan.xlsx` — сверить с этим списком.

## 3. Window cleaning (сейчас 4–7/10)

- [window cleaning crystal lake] → `/window-cleaning/crystal-lake/` (сейчас страница не указана).
- Все слова про города из `citiesData.ts` → соответствующая `/window-cleaning/<город>/`.
- Слова про Chicago и «near me» → `/window-cleaning-chicago`.
- Есть готовый план: `marketing/window-cleaning-ad-groups-plan.xlsx`.

## 4. Holiday lighting (5–8/10)

- Уже хорошо. Не трогать группу «christmas lighting». Слова с оценкой 5/10 ("permanent christmas lighting", "christmas lighting" при 73 показах) проверять после сезона.

## 5. Общее

1. Для слов, где есть phrase и exact, отключить broad-дубль.
2. Паузить слова с 0 показов и оценкой «Below average».
3. Добавить sitelinks, callouts, звонок, цену «от $…» только из `servicesData.ts`.
4. Скорость страниц на телефоне (PageSpeed Insights) и форма заявки на первом экране.
5. Через 2–4 недели после правок сравнить QS и цену клика.

## Страницы, уже подготовленные под слова

- `/gutter-cleaning-chicago`: H1 «Professional Gutter Cleaning services in Chicago», блок про maintenance, window + gutter, licensed & insured.
- `/window-cleaning/<город>/`: title «<Город> Window Cleaning | EcoTouch Service».
