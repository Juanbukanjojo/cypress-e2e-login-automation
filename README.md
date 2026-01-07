# Cypress E2E Automation Testing

This repository contains end-to-end (E2E) automation tests using **Cypress**.

## 📌 Project Overview
This project is designed to test critical user flows such as:
- Login functionality
- Authentication validation
- Positive and negative test scenarios

The goal of this project is to ensure application stability and reduce regression risk.

## 🛠 Tech Stack
- Cypress
- JavaScript
- Node.js

## 📂 Project Structure
cypress/
├── e2e/
│   └── Auth/
│       └── Login.cy.js
├── fixtures/
│   └── users.json
├── support/
│   ├── commands.js
│   └── e2e.js
cypress.config.js
package.json
README.md

## 🚀 How to Run the Test

### 1️⃣ Install dependencies
```bash
npm install

npx cypress open

🧪 Test Scenarios Covered

Valid login (happy path)

Invalid username

Invalid password

UI validation

📈 Test Strategy

Smoke testing for critical flows

Regression testing for core functionalities

Reusable commands to improve maintainability

⚠️ Notes

node_modules is excluded using .gitignore

Make sure Node.js is installed before running the project

## 🎯 Purpose
This project is part of my QA Automation learning journey and demonstrates:
- E2E automation testing best practices
- Cypress test structuring
- Efficient test execution strategy

👤 Author
Dwiputra Juan Ambadatu