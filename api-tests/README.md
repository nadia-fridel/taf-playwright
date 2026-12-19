# API Testing Framework

## Overview

This project contains an API testing framework for the [Restful Booker API](https://restful-booker.herokuapp.com/apidoc/index.html), developed as a separate module within the existing Playwright repository.

The framework uses Axios to send HTTP requests, Playwright Test to execute tests and perform assertions, and Joi to validate response schemas.

## Technologies

- **JavaScript (ES Modules)**
- **Node.js**
- **Axios** – HTTP client for API requests.
- **Playwright Test** – Test runner and assertions.
- **Joi** – Response schema validation.

## Project Structure

```text
api-tests/
├── clients/
│   └── ApiClient.js
├── config/
│   ├── apiConfig.js
│   ├── authConfig.js
│   └── bookingData.js
├── helpers/
│   └── bookingTestHelper.js
├── schemas/
│   ├── authSchemas.js
│   └── bookingSchemas.js
├── services/
│   ├── AuthService.js
│   └── BookingService.js
├── tests/
│   ├── auth.spec.js
│   └── booking.spec.js
├── utils/
│   └── assertions.js
└── playwright.config.js
```

## Architecture

The framework follows a layered architecture to separate responsibilities:

- **Clients:** Configure and centralize HTTP communication.
- **Configuration:** Store API settings, authentication configuration, and test data.
- **Helpers:** Provide reusable test setup operations.
- **Services:** Encapsulate API endpoint operations.
- **Schemas:** Define expected response structures using Joi.
- **Tests:** Contain API test scenarios and validate expected behavior.
- **Utilities:** Provide reusable response and schema assertions.

This structure promotes maintainability, reusability, and separation of concerns.

## Test Coverage

The framework covers the following HTTP operations:

| Method | Scenarios |
|---|---|
| GET | Retrieve all booking IDs; filter bookings by name |
| POST | Create a booking; generate an authentication token |
| PUT | Update a booking; verify unauthorized update is rejected |
| PATCH | Partially update a booking; verify unauthorized update is rejected |
| DELETE | Delete a booking; verify unauthorized deletion is rejected |

The tests include validations for:

- HTTP status codes.
- Response headers and content type.
- Response time.
- Response body.
- Response schemas using Joi.
- Basic Authentication for PUT, PATCH, and DELETE operations.

## Installation

From the repository root, install the project dependencies:

```powershell
npm.cmd install
```

## Running API Tests

Run all API tests:

```powershell
npm.cmd run test:api
```

The command executes the API test suite using the dedicated Playwright configuration.

To run a specific test file:

```powershell
npx.cmd playwright test --config=api-tests/playwright.config.js api-tests/tests/booking.spec.js
```

To run the authentication tests only:

```powershell
npx.cmd playwright test --config=api-tests/playwright.config.js api-tests/tests/auth.spec.js
```

## Authentication

The framework uses the public demo credentials provided by Restful Booker, configured in `api-tests/config/authConfig.js`.

The credentials can be overridden using the `API_USERNAME` and `API_PASSWORD` environment variables.

No personal credentials are stored in the repository.


## Test Reporting

The API test suite uses two Playwright reporters:

- **List Reporter:** Displays individual test results and execution summary in the console.
- **HTML Reporter:** Generates a detailed HTML report.

The HTML report is generated in `api-tests/playwright-report-api/`.

To open the report:

```powershell
npx.cmd playwright show-report api-tests/playwright-report-api
```

Generated reports and test result files are excluded from version control through `.gitignore`.