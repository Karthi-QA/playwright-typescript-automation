# Playwright TypeScript Automation

A hands-on UI and API automation testing project built using **Playwright with TypeScript**. This project focuses on developing a maintainable automation framework using Page Object Model, custom fixtures, API testing, authentication handling, and CI/CD integration.

The project uses [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com/) for UI automation and API + UI integration, and [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for basic REST API testing.

## Tech Stack

- **Language:** TypeScript
- **Automation Tool:** Playwright
- **Test Framework:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **API Testing:** Playwright APIRequestContext
- **Test Runner:** Playwright Test Runner
- **CI/CD:** GitHub Actions
- **Version Control:** Git & GitHub
- **IDE:** Visual Studio Code

## Project Structure

```text
playwright-typescript-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── api/
│   └── UserAPI.ts
│
├── auth/
│   └── setup.ts
│
├── fixtures/
│   ├── test.fixtures.ts
│   └── api.fixtures.ts
│
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   └── DashboardPage.ts
│
├── test-data/
│   └── users/
│
├── tests/
│   ├── api/
│   │   ├── getUsers.spec.ts
│   │   ├── postUsers.spec.ts
│   │   ├── putUsers.spec.ts
│   │   ├── patchUsers.spec.ts
│   │   ├── deleteUsers.spec.ts
│   │   ├── responseValidation.spec.ts
│   │   └── org_get_Emp.spec.ts
│   │
│   ├── auth/
│   ├── dashboard.spec.ts
│   └── login.spec.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

_The structure above represents the main framework components; additional test files may be added as the project grows._

## Features Implemented

### 1. UI Test Automation

- Automated login and logout functionality.
- Dashboard validation.
- Page Object Model implementation.
- Reusable page classes and methods.
- Locator strategies and web element interactions.
- Test assertions and validations.
- Test data management.

### 2. Playwright Test Framework

- Test hooks (`beforeEach`, `afterEach`, `beforeAll`, `afterAll`).
- Custom fixtures and fixture dependencies.
- Authentication using storage state.
- Test annotations and tags.
- Test filtering and execution.
- Parallel execution and worker management.
- Retries and timeout configuration.
- Browser projects and device configuration.
- Headed and headless execution.
- Automatic logging and test execution details.

### 3. API Test Automation

Implemented basic REST API testing using Playwright's built-in API request capabilities.

**HTTP methods covered:**

- GET – Retrieve user information.
- POST – Create a user.
- PUT – Update a complete user resource.
- PATCH – Update specific user fields.
- DELETE – Delete a user resource.

**Additional API testing capabilities:**

- Request body validation.
- HTTP status code validation.
- Response body validation.
- Nested JSON field validation.
- Response header validation.
- Basic response time validation.
- Reusable API methods using `UserAPI.ts`.
- Custom API fixtures for API request reuse.
- Base URL configuration through Playwright configuration.

### 4. API + UI Integration

Implemented an API and UI integration scenario using OrangeHRM.

- Authenticate through the OrangeHRM UI.
- Reuse the authenticated browser context for API requests.
- Retrieve employee details through the API.
- Validate employee response data.
- Handle authentication through custom fixtures.

### 5. CI/CD Integration

Integrated Playwright tests with GitHub Actions.

- Automated test execution through GitHub Actions.
- Workflow configuration using YAML.
- Browser installation in the CI environment.
- Automated test discovery and execution.
- HTML report generation.
- Test report artifact upload.

## Getting Started

### Prerequisites

- Node.js
- Visual Studio Code
- Git

### Installation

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

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.ts
```

Run API tests:

```bash
npx playwright test tests/api/
```

Run a specific API test:

```bash
npx playwright test tests/api/getUsers.spec.ts
```

Run tests using a specific number of workers:

```bash
npx playwright test --workers=1
```

Run tests repeatedly:

```bash
npx playwright test --repeat-each=5 --workers=1
```

View the HTML report:

```bash
npx playwright show-report
```

## Learning Roadmap

### Completed

- TypeScript fundamentals.
- Playwright fundamentals.
- UI automation using POM.
- Custom fixtures and hooks.
- Authentication and storage state.
- Test execution and configuration.
- Parallel execution and retries.
- GitHub Actions integration.
- Basic REST API testing.
- Reusable API methods and fixtures.
- API + UI integration.

### Upcoming

- Advanced locator strategies.
- Dropdown handling.
- Alerts and dialogs.
- Frames and iframes.
- Multiple tabs and windows.
- File upload and download.
- Web table handling.
- Date picker handling.
- Shadow DOM automation.
- Network interception and mocking.
- Debugging and tracing.
- Environment-based configuration.

## Project Goal

The goal of this project is to strengthen practical skills in Playwright with TypeScript by building a structured, reusable, and maintainable automation framework.

It also serves as a personal learning portfolio demonstrating UI automation, API testing, framework design, and CI/CD integration.

## Repository

[GitHub – Playwright TypeScript Automation](https://github.com/Karthi-QA/playwright-typescript-automation)

---

**This is an ongoing learning project.** New automation scenarios and framework improvements will be added as learning progresses.
