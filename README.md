# TutorHub
![CI](https://github.com/drobotdaria/tutor-hub/actions/workflows/ci.yml/badge.svg)

Система обліку занять, розкладу та оплат для репетиторів.
Web platform for tutoring schedule management, lesson tracking, homework notes, and payment balance accounting.

## Project Documentation (`docs/`)
- `01_Project_Brief.docx` — Project Brief
- `02_Vision_Document.docx` — Vision Document
- `03_Specification_v0.1.docx` — Product Specification v0.1
- `04_Team.docx` — Team Composition
## Бізнес-процеси (BPMN 2.0)

Діаграма процесу обліку уроків, оплат та списання занять у системі **TutorHub**:

![BPMN-діаграма процесу TutorHub](docs/diagrams/tutorhub-lesson-process.png)

Вихідний файл діаграми: [tutorhub-lesson-process.drawio](docs/diagrams/tutorhub-lesson-process.drawio)
## Architecture

UML architecture models for **TutorHub** (stored in `docs/diagrams/`):

- **Use Case Diagram:** [use_case.puml](docs/diagrams/use_case.puml) | ![Use Case Diagram](docs/diagrams/use_case.png)
- **Class Diagram:** [class.puml](docs/diagrams/class.puml) | ![Class Diagram](docs/diagrams/class.png)
- **Sequence Diagram (Lesson Billing & Status):** [sequence_lesson_billing.puml](docs/diagrams/sequence_lesson_billing.puml) | ![Sequence Diagram](docs/diagrams/sequence_lesson_billing.png)
Add-Content -Path README.md -Value "`n## CI/CD`nАвтоматичне тестування налаштовано через GitHub Actions."