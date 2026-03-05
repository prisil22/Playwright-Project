# SDET Automation Framework

[![Playwright Tests](https://img.shields.io/badge/tested%20with-Playwright-2EAD33)](https://playwright.dev/)
[![Language](https://img.shields.io/badge/language-TypeScript-blue)](https://www.typescriptlang.org/)
[![Design Pattern](https://img.shields.io/badge/pattern-POM-orange)](https://playwright.dev/docs/pom)



## Overview
This project is a performance **SDET (Software Development Engineer in Test)** automation framework. It is designed to streamline QA processes through robust, scalable, and maintainable end-to-end testing.



## Key Architecture
The framework implements the **Page Object Model (POM)** pattern by leveraging Playwright's **Test Fixtures**. This allows:
* **Dependency Injection:** Direct injection of page classes into tests.
* **Clean Code:** Elimination of repetitive setup (`new Page()`) in every test.
* **Maintainability:** Separation of selectors from test logic.



## Features
- **Comprehensive E2E Testing:** Cobertura total de flujos positivos y negativos para procesos de autenticación.
- **Extended Test Fixtures:** Uso de una función `test` personalizada en `fixture.ts` para un acceso simplificado a las páginas.
- **Security & Session Validation:** Verificación de protección de rutas y redirecciones automáticas ante accesos no autorizados.
- **Usability & Accessibility:** Validación de navegación por teclado mediante pruebas de `Tab focus` en elementos críticos.
- **Cross-browser Support:** Suite validada para ejecución consistente en los motores Chromium, Firefox y WebKit.


## Tech Stack
- **Framework:** [Playwright](https://playwright.dev/)
- **Language:** TypeScript / [Node.js](https://nodejs.org/)
- **Design Pattern:** Page Object Model (POM)




## Project Structure
```text
PLAYWRIGHT-PROJECT
├── .github/                   # CI/CD Workflows (GitHub Actions)
├── fixture/                   # Extensiones de Playwright
│   └── fixture.ts             # Inyección de dependencias para POM
├── pages/                     # Page Object Model classes
│   ├── login-page.ts          # Selectors y métodos de Login
│   └── securearea-page.ts     # Selectors y métodos del área segura
├── tests/                     # Suites de pruebas (Spec files)
│   ├── features/              # Flujos principales de usuario
│   │   ├── login.spec.ts      # Login exitoso y validaciones negativas
│   │   └── logout.spec.ts     # Cierre de sesión exitoso
│   ├── sessions/              # Validación de seguridad
│   │   └── sessions.spec.ts   # Acceso directo a URL segura sin login
│   └── usability/             # Pruebas de UI/UX
│       └── usability.spec.ts  # Validación de foco (Tab focus)
├── utils/                     # Funciones auxiliares y constantes
├── playwright.config.ts       # Configuración global del framework
├── package.json               # Scripts y dependencias
└── README.md
```


## Getting Started
Follow these steps to set up the project locally and start running tests.



## Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [Git](https://git-scm.com)



## Installation
1. **Clone the repository:**
   Open your terminal and run the following command to download the project:
    ```bash
    git clone https://github.com/prisil22/Playwright-Project.git
    ```

2. **Navigate to the project directory:**
    ```bash
    cd PLAYWRIGHT-PROJECT
    ```

3. **Install dependencies:**
Install all the required packages listed in `package.json`:
    ```bash
    npm install
    ```

4. **Install Playwright Browsers:**
Download the necessary browser binaries (Chromium, Firefox, and WebKit):
    ```bash
    npx playwright install
    ```



## Running Tests

### Command Line Execution

| Action | Command |
| :--- | :--- |
| **Run all tests** | `npx playwright test` |
| **Run with UI Mode** | `npx playwright test --ui` |
| **Headed mode** | `npx playwright test --headed` |
| **Debug tests** | `npx playwright test --debug` |



## Reporting
After the tests complete, a detailed HTML report is generated. To view it, run:
```bash
npx playwright show-report
```