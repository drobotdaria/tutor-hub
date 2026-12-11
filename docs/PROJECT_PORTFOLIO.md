# Project Portfolio: TutorHub

## Команда
| Учасник | Роль |
|---------|------|
| Дробот Дар'я Сергіївна | Автор проєкту / Бізнес-аналітик / Розробник |

## Репозиторій
- GitHub: https://github.com/drobotdaria/tutor-hub
- CI Status: ![CI](https://github.com/drobotdaria/tutor-hub/actions/workflows/ci.yml/badge.svg)

## Артефакти за лабораторними роботами
| ЛР | Тема | Документи/Артефакти | Посилання |
|----|------|---------------------|-----------|
| ЛР1 | Ідея та середовище | Бріф, Бачення, Специфікація v0.1 | [docs/](https://github.com/drobotdaria/tutor-hub/tree/main/docs) |
| ЛР2 | Вимоги (SRS) | SRS, User Stories, GitHub Issues | [Issues tab](https://github.com/drobotdaria/tutor-hub/issues) |
| ЛР3 | Планування (Agile) | GitHub Projects, Kanban / план робіт | [Projects tab](https://github.com/drobotdaria/tutor-hub/projects) |
| ЛР4 | BPMN | BPMN-діаграма бізнес-процесів | [docs/diagrams/](https://github.com/drobotdaria/tutor-hub/tree/main/docs) |
| ЛР5 | Архітектура (UML) | Use Case, Class, Sequence діаграми | [docs/diagrams/](https://github.com/drobotdaria/tutor-hub/tree/main/docs) |
| ЛР6 | Розробка (Git) | Гілки, Merged PRs, історія комітів, бізнес-логіка | [PRs tab](https://github.com/drobotdaria/tutor-hub/pulls?q=is%3Apr+is%3Amerged) |
| ЛР7 | Метрики та рефакторинг | Оцінка якості коду та рефакторинг модулів | [src/](https://github.com/drobotdaria/tutor-hub/tree/main/src) |
| ЛР8 | Тестування | Тест-план (`test_plan.docx`), 8 unit-тестів на Jest (100% coverage) | [tests/](https://github.com/drobotdaria/tutor-hub/tree/main/tests) |
| ЛР9 | CI/CD та презентація | GitHub Actions CI, Status Badge, Project Portfolio | [.github/workflows/ci.yml](https://github.com/drobotdaria/tutor-hub/blob/main/.github/workflows/ci.yml) |

## Ключові рішення проєкту
- Розділено логіку предметної області на незалежні модулі: валідацію вхідних даних платежу (`src/utils/paymentValidation.js`) та сервіс обліку оплат і балансу занять (`src/services/billingService.js`).
- Побудовано модульне тестування на базі **Jest** за патерном **AAA** (*Arrange–Act–Assert*) з досягненням **100%** покриття за всіма метриками (`Statements`, `Branches`, `Functions`, `Lines`).
- Налаштовано автоматичний CI-конвеєр у **GitHub Actions** (`.github/workflows/ci.yml`), який при кожному `push` та `pull_request` виконує `npm ci`, `npm test`, `npx jest --coverage` та зберігає артефакт `test-results`.

## Використання ШІ у проєкті
- **ЛР1:** Генерація та структурування ідей продукту, проєктного бріфу, бачення та специфікації.
- **ЛР2:** Деталізація функціональних і нефункціональних вимог та формулювання User Stories.
- **ЛР3–ЛР5:** Уточнення Agile-декомпозиції задач, перевірка структури BPMN та UML-діаграм.
- **ЛР6–ЛР7:** Аналіз коду, винесення валідації в окрему утиліту та рефакторинг для зменшення складності.
- **ЛР8:** Генерація додаткових сценаріїв unit-тестів з подальшою ручною верифікацією та усуненням false positive перевірок.
- **ЛР9:** Підготовка YAML-конфігурації GitHub Actions workflow, структурування `PROJECT_PORTFOLIO.md` та матеріалів презентації.