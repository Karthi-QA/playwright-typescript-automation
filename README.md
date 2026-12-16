# Playwright TypeScript Automation

A UI test automation project built using **Playwright with TypeScript**, following the Page Object Model (POM) design pattern. This project is part of my hands-on learning journey to develop practical automation framework skills.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Visual Studio Code
- Git & GitHub
- GitHub Actions

## Application Under Test

**OrangeHRM Demo Application**

https://opensource-demo.orangehrmlive.com/

## Project Structure

```text
playwright-typescript-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── auth/
│   └── setup.ts
│
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   └── DashboardPage.ts
│
├── playwright/
│   └── .auth/
│
├── test-data/
│   └── users.ts
│
├── tests/
│   ├── auth/
│   ├── dashboard.spec.ts
│   ├── login.spec.ts
│   └── ...
│
├── fixtures/
│   └── test.fixtures.ts
│
├── playwright.config.ts
├── package.json
└── README.md
```

_The structure above represents the main framework components; additional test files and folders may be added as the project grows._

## Concepts Implemented

### TypeScript Fundamentals

- Variables, data types and functions
- Arrays and objects
- Interfaces and classes
- Arrow functions
- Generics and asynchronous programming
- Promises and async/await

### Playwright UI Automation

- Browser, context and page handling
- Locators and web element interactions
- Assertions
- Page Object Model (POM)
- Reusable methods and BasePage
- Custom fixtures
- Test hooks and execution lifecycle
- Authentication using storage state
- Test annotations and tags
- Test filtering using grep and grepInvert
- Auto-waiting and timeout handling
- Retry mechanisms
- Parallel execution and workers
- Browser projects (Chromium, Firefox and WebKit)
- Test execution and debugging

### Framework Configuration

- Centralized Playwright configuration
- Browser and project configuration
- Test execution settings
- Screenshots on test failure
- Trace collection on retry
- Environment-based execution settings

### GitHub Actions – CI Integration

- GitHub Actions workflow configuration
- Automated test execution on push and pull requests
- Dependency and browser installation
- HTML report generation
- Workflow artifact upload

## Running Tests

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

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

Run tests using a tag:

```bash
npx playwright test --grep "@smoke"
```

Run tests excluding a tag:

```bash
npx playwright test --grep-invert "@smoke"
```

View the HTML report:

```bash
npx playwright show-report
```

## CI Execution

The project uses GitHub Actions to execute automated tests whenever code is pushed to or a pull request is created against the configured branches.

Workflow file:

`.github/workflows/playwright.yml`

Test execution results and HTML reports are uploaded as workflow artifacts.

## Learning Roadmap

The project is continuously evolving.

### Upcoming UI Automation Topics

- Advanced locators and assertions
- Dropdowns and alerts
- Frames and iframes
- Multiple tabs and windows
- File upload and download
- Web tables and date pickers
- Shadow DOM
- Network interception and mocking
- Advanced debugging and reporting

### Upcoming API Automation

- API testing fundamentals
- HTTP methods and status codes
- Playwright APIRequestContext
- GET, POST, PUT, PATCH and DELETE requests
- API response validation
- Reusable API framework
- API and UI integration testing

## Project Goal

To build a maintainable and scalable automation framework using Playwright and TypeScript, gain practical experience in UI and API automation, and strengthen my skills in modern test automation and CI/CD practices.

## Repository

[GitHub – Playwright TypeScript Automation](https://github.com/Karthi-QA/playwright-typescript-automation)
