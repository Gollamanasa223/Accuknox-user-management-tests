# AccuKnox User Management Tests

## Project Description
This project automates the User Management E2E workflow on OrangeHRM using Playwright with JavaScript.

The automation covers:
- Login
- Add User
- Search User
- Edit User
- Delete User

## Tech Stack
- Playwright 1.52.0
- JavaScript (CommonJS)
- Node.js

## Prerequisites
- Node.js v18 or above
- npm

## Project Structure

AccuKnox-user-management-tests/
├── global-setup.js
├── playwright.config.js
├── package.json
├── .gitignore
├── AccuKnox_Test_Cases.xlsx
└── tests/
├── 01-loginuser.spec.js
├── 02-adduser.spec.js
├── 03-searchuser.spec.js
├── 04-edituser.spec.js
└── 05-deleteuser.spec.js

## Installation

1. Clone the repository
git clone <repository-link>
cd AccuKnox-user-management-tests

2. Install dependencies
npm install

3. Install Playwright browsers
npx playwright install

## Running Tests

Run all tests (headless):
npm test

Run with browser visible:
npm run test:headed

Run in debug mode (step by step):
npm run test:debug

## Test Report

View the HTML report after running tests:
npm run report

## CI/CD

Tests are automatically triggered on every push via GitHub Actions.
The workflow file is located at `.github/workflows/playwright.yml`.

## Manual Test Cases

The project includes a manual test case document:

`AccuKnox_Test_Cases.xlsx`

Covers all 5 test scenarios with test data, expected results, and actual results.


## Note

The Delete User scenario showed intermittent failures due to dynamic behavior and restrictions in the OrangeHRM demo environment.
