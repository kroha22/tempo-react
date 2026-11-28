# Tempo

Tempo — лёгкий pet project для изучения европейского португальского в мобильном браузере. В приложении есть короткие уроки со связанной практикой спряжений, тематические игры со словами и колоды карточек для повторения.

Интерфейс сделан на русском языке, учебный материал — на португальском. Основной фокус проекта — аккуратная frontend-архитектура, понятное состояние экранов, доступные UI-компоненты и проверяемые пользовательские сценарии.

**[Открыть интерактивное демо](https://kroha22.github.io/tempo-react/)**

GitHub Pages показывает автономную клиентскую витрину: уроки, тренажёр, тематические задания со словами и колоды — 1 000 частотных глаголов с интервальным повторением, «351 базовое слово», школьные инструкции и собственные фразы/спряжения Tempo. В новых коллекциях шесть разговорных тем (48 фраз с русскими переводами) и восемь наборов форм (300 упражнений из существующих данных приложения). Подробнее: [материалы и границы новых колод](features/cards/ORIGINAL-DECKS.md). Прогресс интервального повторения сохраняется только в текущем браузере. Полная версия проекта использует Route Handlers и Cloudflare D1 для пользовательского прогресса; серверная часть намеренно не имитируется на статическом хостинге.

Ссылки «Связано с этой темой» в школьных фразах открываются через hash-навигацию внутри GitHub Pages. `github-pages/RelatedLearning.tsx` показывает существующие `routeLessonExperiences` (правило, примеры, словарь и проверку ответа), а формы открывает в общем `PracticeScreen`. Возврат сохраняет состояние фраз и возвращает фокус к исходной ссылке; браузерные назад/вперёд и прямая ссылка на урок поддерживаются. Серверные URL полной версии остаются прежними. Статические связанные уроки не записывают прохождение маршрута в D1.

![Tempo на мобильном экране](./docs/screenshots/tempo-mobile.png)

## Что есть в проекте

- **Сохранение из наборов** — отдельное добавление подготовленного слова в повторение без оценки SRS, несколько источников у одной карточки и возврат в исходный набор. [Покрытие и границы](plans/CARD-SAVE-COVERAGE.md).
- **Связка урока со словами** — в B01 можно открыть существующий набор U01, потренировать пары и ввод, сохранить слово без оценки, повторить карточки и вернуться к черновику реплики. [Контракт пилота](plans/LESSON-WORD-PRACTICE-B01.md).
- **Дом и расположение** — единый взрослый флоу PT/RU → пачки 6/7/5 → прежние задания → общий SRS. Сохранены результаты и источники, старые адреса дома работают, полная схема остаётся на 24 подписи. [Состав F-12.2](plans/HOME-FLOW-F12-2.md).
- **Слова прежних уроков** — 17 целей в группах 5/2/4/6, ссылки на объяснения и общее повторение. Для старых сохранений без review есть кнопка «Подключить повторение»; просмотр и импорт ничего не подключают автоматически. [Данные A02.1](plans/LEGACY-SRS-A02-1-IMPLEMENTED.md), [интерфейс A02.2](plans/LEGACY-CARDS-A02-2-IMPLEMENTED.md).

- **Тело и самочувствие** — единый урок с объяснениями PT/RU, пачками 8/6/6, готовыми заданиями и общим SRS. Прежние карточки, источники и прогресс сохранены. [Состав F-10.2](plans/BODY-FLOW-F10-2.md).

- **Еда и предпочтения** — единый урок: объяснение PT/RU, готовые карточки, письмо, GOSTAR DE и общее SRS-повторение. Прежние ID, источники и результаты сохранены. [Состав F-08.2](plans/FOOD-FLOW-F08-2.md).
- **Моя семья и близкие** — единый флоу с PT/RU-объяснением, 12 семейными словами и 5 профессиями по желанию, готовыми заданиями и личным SRS. Прежние ID и результаты сохранены. [Состав F-06.2](plans/FAMILY-FLOW-F06-2.md).
- **Время и мой день** — единый флоу часов, месяцев и распорядка: объяснение, 28 слов, готовые задания и личный SRS. Прежние ID и результаты сохранены. [Состав и проверка](plans/TIME-DAY-F04.md).
- **Буквы и чтение** — 10 постоянных тем: алфавит, звуки и сочетания букв. Теория, упражнения и результаты общие с подготовкой к тесту; существующие ID сохранены. [Состав и совместимость](plans/READING-LESSONS-F02.md).
- **Постоянные школьные уроки** — ещё 10 тем времени, порядковых числительных, сотрудничества, тела, здоровья и линии времени. Пункт подготовки убран из каталога; старое продолжение и результаты сохранены. [Карта входов](plans/PERMANENT-LESSONS-F03.md).
- **Learning route** — последовательный маршрут уроков с checkpoint и сохранением прогресса.
- **Lessons + Practice** — каждый урок про формы ведёт в соответствующий тренажёр спряжений, а общий вход «Все спряжения» открывает карту замков в детском режиме или свободную практику во взрослом; все варианты используют те же данные.
- **Words** — тематические наборы с карточками, парами, поиском слов, смысловыми заданиями, фразами и интерактивными иллюстрациями; проверенные слова из базового списка встроены в подходящие темы без повторов.
- **Kids mode** — единое игровое оформление тех же упражнений и той же языковой логики.
- **Cards** — две колоды: 1 000 глаголов с интервальным повторением и «351 базовое слово» для свободного просмотра.
- **Saved study items** — сохранение слов и выражений из уроков в общий карточный поток.
- **Typed content** — учебный контент описан типами и проходит валидацию перед сборкой.

## Стек

| Область | Технологии |
|---|---|
| UI | React 19, React Server Components, React Aria Components |
| Framework/runtime | Next.js App Router через vinext + Vite |
| Язык | TypeScript strict |
| Server boundary | Route Handlers / Backend-for-Frontend |
| Data | Cloudflare D1, Drizzle ORM |
| Async state | TanStack Query |
| Validation | Zod |
| Styling | CSS Modules + global design tokens |
| Tests | Node test runner, Vitest, Testing Library, server handler tests |
| Tooling | ESLint 9, GitHub Actions, Wrangler |

Проект намеренно небольшой: без отдельного backend-сервиса, микросервисов и глобального state manager. Интерактивные сценарии держат локальное состояние рядом с экраном, серверные данные проходят через API-адаптеры и проверяются на границе.

## Архитектура

```text
app/                    страницы, layout и Route Handlers
features/
  app-shell/            shell, навигация, layout-level UI
  learning/             уроки, маршрут, прогресс, lesson flow
  practice/             свободная практика и детское оформление
  cards/                карточки, review session, scheduler, API adapter
  conjugation/          данные и чистые функции спряжений
  content/              типизированный учебный контент
  scenes/               модель интерактивных сцен
shared/
  http/                 безопасный HTTP transport
  query/                общий TanStack Query boundary
  ui/                   базовые UI primitives и tokens
db/                     Drizzle schema и D1 connection
tests/                  domain, component и server tests
```

Ключевые правила архитектуры:

- `app` собирает features и владеет роутингом.
- `features` не импортируют страницы и серверные bindings напрямую.
- `shared` не знает о предметной области.
- UI-компоненты не содержат API-запросов и правил расписания повторения.
- Durable progress хранится через API/D1, а не в browser-only storage.
- Проверка внешних данных выполняется через Zod/DTO перед использованием в React.

## Интересные места в коде

- [PracticeScreen](./features/practice/PracticeScreen.tsx) — coordinator тренажёра спряжений: хранит состояние и собирает feature-компоненты.
- [SunFormExercise](./features/practice/SunFormExercise.tsx) — солнечная схема форм и drag/click-friendly practice flow.
- [RulesDeck](./features/practice/RulesDeck.tsx) — детская шпаргалка по группам глаголов.
- [QuizExercise](./features/practice/QuizExercise.tsx) — режимы выбора формы и обратного задания с CSS Module.
- [BeingGuide](./features/practice/BeingGuide.tsx) — цельный SER/ESTAR flow: правило, солнечная схема и тренировка на одном экране.
- [ActionGuide](./features/practice/ActionGuide.tsx) — цельный flow для `presente` vs `estar a + infinitivo`: правило, смысловая схема, солнечная форма и мини-практика.
- [TerGuide](./features/practice/TerGuide.tsx) — третий irregular-pattern lesson для `ter`: обладание, возраст, частые состояния и форма `têm` через общую солнечную тренировку.
- [Flashcards](./features/cards/components/Flashcards.tsx) — карточки и состояния повторения.
- [VocabularyHub](./features/practice/VocabularyHub.tsx) — единая точка входа в тематические механики; полная базовая подборка остаётся только в карточках.
- [Learning catalog](./features/content/learning-catalog.ts) — общий слой лемм, значений, тем и коллекций с совместимостью прежних ID упражнений.
- [GeneralVocabularyDeck](./features/cards/components/GeneralVocabularyDeck.tsx) — отдельная колода «351 базовое слово» с двусторонними карточками.
- [useReviewSession](./features/cards/hooks/use-review-session.ts) — загрузка, retry и сохранение карточек.
- [review-session](./features/cards/review-session.ts) — reducer без React.
- [scheduler](./features/cards/scheduler.ts) — pure scheduling logic для spaced repetition.
- [progress adapter](./features/cards/api/progress.ts) — проверка server response перед попаданием в UI.

## Запуск локально

Требуется Node.js `22.23.2` или совместимая версия ветки 22. Версия закреплена в [.nvmrc](./.nvmrc).

```bash
nvm use
npm ci
npm run dev
```

Production-like preview после сборки:

```bash
npm run build
npm start -- --port 3101
```

После старта откройте адрес из вывода сервера, например:

```text
http://127.0.0.1:3101/learning
```

## Проверки

| Команда | Что проверяет |
|---|---|
| `npm run lint` | ESLint, React Hooks и import boundaries |
| `npm run typecheck` | TypeScript без emit |
| `npm test` | domain logic, contracts, scheduler, content validation cases |
| `npm run test:components` | React-компоненты, keyboard/click flows, retry и UI states |
| `npm run test:server` | Route handlers, auth boundary и безопасные ошибки |
| `npm run test:visual` | Playwright visual baselines и mobile overflow каталога UI |
| `npm run test:browser` | свежая Pages-сборка; взрослые lesson → word → Cards → SRS → reload, legacy activation, JSON и профили на mobile/desktop |
| `npm run build` | content validation и production build |
| `npm run check` | полный локальный quality gate |
| `npm run test:smoke` | основные HTML routes и anonymous API behavior на запущенном сервере |

Функциональный браузерный gate [Q-03/D-02](plans/LEARNING-BROWSER-Q03-D02.md) использует отдельный loopback preview и синтетические профили. Запуск: `npm run test:browser` (Node из `.nvmrc`, установленные зависимости и Chromium Playwright). В CI это отдельный job `Quality / browser`; существующий `test:visual` сохраняет свой каталог и снимки. Подробности, точечный запуск и артефакты — в отчёте gate.

Исторический прогон базовой архитектуры (текущие результаты — в Quality и отчётах этапов):

```text
npm run check
# domain tests: 57 passed
# component tests: 75 passed
# server tests: 16 passed
# build: passed
```

## UI и дизайн

Tempo использует тёплую визуальную систему: зелёный/жёлтый base palette, Fredoka для выразительных заголовков и Nunito для интерфейсного текста. Детский режим добавляет более игровое оформление и солнечные формы, но использует те же учебные данные и правила проверки, что и взрослый режим.

В проекте уже есть первые общие primitives:

- `Button`
- `Feedback`
- `ChoiceGroup` на React Aria RadioGroup
- дизайн-токены в `shared/ui/tokens.css`
- CSS Modules для изолированных feature-level компонентов

Живой каталог реальных состояний доступен после локального запуска: [Tempo UI Lab](http://127.0.0.1:3101/ui). Отдельные состояния имеют стабильные URL вида `/ui?state=kids-map` и используются Playwright-снимками.

## Что дальше

Ближайший план развития:

1. **Расширить shared UI**
   Добавить `SegmentedControl`, `Surface/Card`, `PageHeader` и единый `IconButton`. React Aria использовать только там, где нужен сложный accessibility behavior, а не ради каждой кнопки.

2. **Добавить ещё один meaning-specific lesson**
   После SER/ESTAR, Action и TER хороший следующий кандидат — `HÁ` как безличное “есть в комнате”, с явным контрастом к TER possession. `dar` оставить как отдельный irregular drill, когда появится понятная мини-ситуация.

4. **Расширять browser regression tests**
   Взрослый lesson → word → Cards → SRS → reload, все 17 legacy targets, JSON и смена профилей закреплены в [Q-03/D-02](plans/LEARNING-BROWSER-Q03-D02.md). Kids mode, переход из lesson summary к солнцам и потеря ответа при Card Save остаются за границей этого browser gate; retry покрыт компонентными тестами.

5. **Усилить demo-readiness**
   Подготовить аккуратные seed/demo states, пустые состояния, loading/error screens и короткий список demo routes для README.

6. **Почистить production story**
   Описать безопасную авторизацию перед публичным деплоем: текущий header-based adapter подходит только за доверенным gateway.

7. **Design polish**
   Свести цвета и spacing в токены, проверить контраст, длинные русские строки, focus states и 390×844 viewport.

## Данные и лицензии

Частотная колода глаголов собрана из открытых источников. Атрибуция для переводов сохранена рядом с исходником данных в [verb-cards.ts](./features/cards/data/verb-cards.ts). Колода «351 базовое слово» перенесена из предоставленного автором проекта учебного списка; это учебный контент, а не персональные данные. Исходное количество и контрольная сумма зафиксированы в [general-vocabulary.generated.ts](./features/content/general-vocabulary.generated.ts), а уже проверенные формы сохранены отдельно в [vocabulary-lessons.ts](./features/content/vocabulary-lessons.ts).
