# Playwright API Automation Framework

A REST API automation framework built using **Playwright, TypeScript and Node.js**, covering HTTP methods, data-driven testing, authentication, schema validation, API mocking and HTML reporting.

## Project Overview

This project demonstrates API automation using Playwright's built-in `request` fixture. It includes positive and negative API scenarios, reusable test data, environment configuration and API mocking techniques.

## Technology Stack

- **Language:** TypeScript
- **Automation Tool:** Playwright
- **Runtime:** Node.js
- **Schema Validation:** AJV
- **Environment Configuration:** dotenv
- **Test Data:** JSON
- **Version Control:** Git and GitHub
- **Reporting:** Playwright HTML Reporter

## Features Implemented

### 1. HTTP Methods
- GET – Retrieve resource details.
- POST – Create resources.
- PUT – Update complete resource details.
- PATCH – Partially update resources.
- DELETE – Delete resources.

### 2. Data-Driven Testing
- External test data maintained in JSON files.
- Multiple test cases generated from data records.
- Separate test data and test logic.

### 3. Authentication and Authorization
- Login and access token generation.
- Bearer token authentication.
- Positive and negative authentication scenarios.
- Validation of missing and invalid tokens.

### 4. Query Parameters
- Product filtering using `limit` and `skip`.
- Product search using query parameters.
- Response validation.

### 5. Custom Headers
- Custom `Content-Type` and `Accept` headers.
- Response header validation.

### 6. JSON Schema Validation
- AJV integration.
- Positive schema validation.
- Negative schema validation.
- Response structure and data type validation.

### 7. API Mocking

Two approaches are implemented:

**Local Node.js Mock Server**
- Custom mock API server.
- Simulated HTTP responses: 200, 400, 401, 404 and 500.
- Automated using Playwright's `request` fixture.

**Playwright Network Mocking**
- `page.route()` to intercept browser requests.
- `route.fulfill()` to return predefined responses.

### 8. Reporting
- Playwright List Reporter.
- Playwright HTML Reporter.
- Test execution details and failure diagnostics.

## Project Structure

```text
Playwright-API-Framework/
│
├── test-data/
│   ├── createUsers.json
│   ├── patchUsers.json
│   ├── updateUsers.json
│   ├── userSchema.json
│   └── users.json
│
├── tests/
│   ├── delete/
│   ├── get/
│   ├── patch/
│   ├── post/
│   └── put/
│
├── utils/
│   └── mockServer.ts
│
├── playwright.config.ts
├── tsconfig.json
├── package.json
├── package-lock.json
└── .gitignore
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/rupavchaudhari/Playwright-API-Framework.git
```

### 2. Navigate to the project

```bash
cd Playwright-API-Framework
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Chromium

```bash
npx playwright install chromium
```

## Environment Configuration

The framework uses dotenv to load environment-specific configuration.

Create the required environment file in the project root, for example `.env.qa`:

```env
BASE_URL=https://jsonplaceholder.typicode.com
```

The configuration currently defaults to the QA environment.

Run tests using QA:

```powershell
$env:TEST_ENV="qa"; npx playwright test
```

For staging configuration, create `.env.staging` with the appropriate base URL and run:

```powershell
$env:TEST_ENV="staging"; npx playwright test
```

The environment files are excluded from Git.

## Execution Commands

Run the complete test suite:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/get/getUser.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Generate and open the HTML report:

```bash
npx playwright show-report
```

## Running the Local Mock Server

Start the mock server in a separate terminal:

```bash
npx tsx utils/mockServer.ts
```

The mock server runs locally on port `3001`.

Example endpoints:

| Endpoint | HTTP Status |
|---|---:|
| GET /users/1 | 200 |
| GET /users/invalid | 400 |
| GET /users/unauthorized | 401 |
| GET /users/server-error | 500 |

Run the mock API tests in another terminal while the server is running.

## Test Coverage

The framework currently includes:

- HTTP methods
- Data-driven API tests
- Authentication and authorization
- Query parameters
- Custom headers
- JSON Schema validation
- API mocking
- HTML reporting

## Author

**Playwright API Automation Framework**

GitHub Repository:  
https://github.com/rupavchaudhari/Playwright-API-Framework
