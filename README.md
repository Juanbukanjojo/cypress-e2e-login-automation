# Cypress E2E Automation – Login Flow

This repository contains an End-to-End (E2E) automation testing project built using **Cypress**.  
The main purpose of this project is to demonstrate QA automation best practices for **portfolio purposes**.

---

## 📌 Project Overview

- **Testing Type:** End-to-End (E2E)
- **Framework:** Cypress
- **Target Application:** https://the-internet.herokuapp.com/login
- **Feature Covered:** User Login

The test is designed using a **single `it` flow** to optimize execution speed by avoiding unnecessary browser reloads between tests.

---

## 🧪 Test Scenario Covered

The login flow covers the following scenarios in sequence:

### 1️⃣ Visual Validation
- Login form visibility
- Username input field
- Password input field
- Login button

### 2️⃣ Negative Test Cases
- Login with empty username and password
- Login with empty username
- Login with empty password
- Login with invalid username
- Login with invalid password

### 3️⃣ Happy Path
- Login with valid credentials
- Successful redirection to secure page
- Success message validation

---

## ⚙️ Project Structure

```text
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


## How to run the project

1️⃣ Install Dependencies
npm install

2️⃣ Open Cypress Test Runner
npx cypress open

## Testing Approach:
- Single 'it' block for faster execution
- Logical test flow: visual → negative → happy path
- Reusable custom command for login
- Clear logging using 'cy.log()' for readability

This approach is suitable for smoke and functional E2E testing, especially when execution speed is prioritized.

## 👤 Author

**Dwiputra Juan Ambadatu**
Intern QA Engineer | Manual & Automation Testing
Tech Stack: Cypress, JavaScript, Git, GitHub

📎 Notes

This project is created as part of a QA Automation learning journey and portfolio showcase.