# Playwright TypeScript Automation Framework

End-to-end UI automation framework built using **Playwright, TypeScript, and Page Object Model (POM)**.

This project is created to practise and demonstrate scalable UI automation practices using the OrangeHRM Open Source Demo application.

## Tech Stack

- **Language:** TypeScript
- **Automation Tool:** Playwright
- **Test Runner:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **Version Control:** Git & GitHub
- **CI/CD:** GitHub Actions

## Project Structure

```text
playwright-typescript-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   └── DashboardPage.ts
│
├── tests/
│   └── login.spec.ts
│
├── test-data/
├── utils/
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

## Application Under Test

**OrangeHRM Open Source Demo**

https://opensource-demo.orangehrmlive.com/

## Framework Design

The framework follows the Page Object Model design pattern.

- **BasePage:** Contains common page-level functionality.
- **LoginPage:** Contains login page locators and login actions.
- **DashboardPage:** Contains dashboard page locators and related actions.
- **Tests:** Contains test scenarios and assertions.
- **Test Data:** Will hold reusable test data as the framework evolves.
- **Utils:** Will contain reusable helper functions when required.

## Current Test Coverage

| Module | Test Scenario     | Status      |
| ------ | ----------------- | ----------- |
| Login  | Successful login  | Implemented |
| Login  | Invalid username  | Planned     |
| Login  | Invalid password  | Planned     |
| Login  | Empty credentials | Planned     |
| Login  | Logout            | Planned     |

## Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Visual Studio Code (recommended)
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/Karthi-QA/playwright-typescript-automation.git
```

Navigate to the project directory:

```bash
cd playwright-typescript-automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Execution

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Open the HTML report:

```bash
npx playwright show-report & Ctrl + c - to quit
```

## Future Enhancements

- Expand login test coverage.
- Implement employee management workflows.
- Improve test data management.
- Add reusable fixtures and utilities.
- Implement API testing.
- Integrate automated execution with GitHub Actions.
- Improve reporting and debugging capabilities.

---

**Note:** This is an ongoing learning and portfolio project. The framework will be enhanced incrementally as new Playwright concepts and automation practices are explored.
