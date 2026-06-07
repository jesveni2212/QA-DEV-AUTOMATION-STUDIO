# QA - DEV Automation Studio

QA - DEV Automation Studio is a public portfolio project for designing mock API responses and generating frontend automation test examples from a visual workspace.

The project combines QA criteria, API contract thinking, JSON validation, UI workflows, and Playwright-oriented test generation in a safe browser-based demo.

## Overview

The application includes two main work areas:

- **API Builder:** configure a mock endpoint, edit a JSON response, validate the payload, and generate implementation snippets.
- **Automation Builder:** choose a common QA scenario, review the test steps, run a visual simulation, and generate a Playwright test example.

All interactions run in the browser. The project does not execute external code, connect to private services, or automate third-party websites.

## Features

- Responsive landing page.
- Studio workspace available at `/studio`.
- Mock API route editor.
- `GET` and `POST` method selection.
- Editable JSON response body.
- JSON validation with user-facing feedback.
- Code generation for `fetch`, `curl`, and Next.js route handlers.
- Automation scenarios for login and contact-form flows.
- Playwright test generation.
- Copy-to-clipboard support.
- Browser-only request and automation simulation.
- Clear separation between UI, validation, scenario data, and code generators.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Zod
- lucide-react

## Getting Started

Clone the repository:

```bash
git clone https://github.com/jesveni2212/QA-DEV-AUTOMATION-STUDIO.git
cd QA-DEV-AUTOMATION-STUDIO
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app locally:

```txt
http://localhost:3000
```

## Available Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Starts the production server after building.

```bash
npm run lint
```

Runs the project lint checks.

## Project Structure

```txt
src/app
Application routes, layout, global styles, and pages.

src/components
Reusable UI components.

src/data
Static content used by the landing page.

src/features/api-builder
API Builder types, validation, workspace UI, and code generators.

src/features/automation-builder
Automation scenarios, domain types, and Playwright generator.

src/lib
Shared helper functions.
```

## Safety Notes

- No authentication layer is included.
- No database connection is required.
- No private keys or environment variables are needed.
- Generated snippets are examples for review and learning.
- Simulations are limited to the local browser UI.

## Purpose

This project was built to demonstrate practical QA and frontend development skills in one product experience: API contracts, validation, test-case thinking, UI behavior, and automation-oriented code generation.

## Author

Jesus Venialgo  
QA Tester and Web Developer from Asuncion, Paraguay.
