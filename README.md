# Dream Restaurant Simulator

Интерактивный учебный симулятор «Ресторан мечты: от идеи к реализации».

## Где что находится
- simulator/ — исходный SCORM 1.2-пакет: приложение, сценарии, стили, изображения и аудио.
- missions/ — сценарии и учебные спецификации. Восемь safety-миссий Module 1 — вложенная учебная последовательность, а не восемь кейсов кампании.
- docs/ — архитектура, матрицы соответствия и контроль качества. Целевая архитектура: [docs/approved-architecture-v2.md](docs/approved-architecture-v2.md).

## Кампания
Каноническая кампания содержит **восемь последовательных кейсов**:
1. Restaurant Concept & Business Plan
2. Purchasing & Supply Chain
3. Menu & Recipe Development
4. Restaurant Opening & First Service
5. Safety, Quality & Emergency Response
6. Catering, Events & Delivery
7. Full Restaurant Operation & Critical Review
8. Michelin Celebration & Franchise

Восьмой кейс — полноценный самостоятельный этап: подготовка и проведение гала-банкета в честь получения звёзд Michelin, работа с VIP-гостями и прессой, затем анализ готовности ресторана к франчайзингу. Это не пост-игровой бонус.

## Сборка и публикация
Готовый SCORM ZIP автоматически собирается GitHub Actions при публикации тега вида v*. Релиз содержит ZIP для импорта в Moodle. Исходники остаются в simulator/.

## Архитектурная миграция v2
Целевая модель — единый компьютерный рабочий стол ресторана с приложениями Kitchen, Dining Room, Bar, Purchasing, Inventory, People & Training, Finance, Guest Relations, Marketing и Reports. Все восемь кейсов развивают один ресторан и используют единое состояние заказов, запасов, персонала, финансов, инцидентов и восьми KPI. См. [Approved Architecture v2](docs/approved-architecture-v2.md). Документ фиксирует утверждённое направление; текущие приложения не считаются мигрированными до прохождения регрессионной проверки.

## Техническая модель v2
- [Approved Architecture v2](docs/approved-architecture-v2.md) — утверждённая целевая архитектура.
- [Canonical State & Event Model v1](docs/canonical-state-event-model-v1.md) — единое состояние кампании, жизненный цикл заказа/тикетов, события, инварианты и приёмочные тесты сквозного сценария.
- [Runtime Red-Team Baseline](docs/runtime-v2-red-team-baseline.md) — фактические расхождения текущего runtime с целевой архитектурой и безопасный план миграции.

Эти документы описывают целевую модель. Они не означают, что текущий runtime уже реализует её.
