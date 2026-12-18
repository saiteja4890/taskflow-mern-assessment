# TaskFlow – Personal Task Management App

TaskFlow is a MERN application for managing daily tasks. Users can create, view, edit, delete, complete, search, and filter tasks. Task data is stored in MongoDB.

## Features

- Create tasks with a required title and optional description
- View all tasks and filter by all, pending, or completed
- Search tasks by title or description
- Edit task details and mark tasks complete or pending
- Delete tasks
- Dashboard summary with total, pending, completed, and completion progress
- Server-side validation and error handling

## Technology stack

- MongoDB with Mongoose
- Node.js and Express.js REST API
- React 18 with Vite
- CSS and Lucide React icons

## Project structure

```text
.github/workflows/ci.yml
client/
  src/
    services/taskService.js
    App.jsx
    App.css
    main.jsx
  index.html
  vite.config.js
server/
  config/db.js
  controllers/taskController.js
  middleware/errorMiddleware.js
  models/Task.js
  routes/taskRoutes.js
  tests/taskModel.test.js
  server.js
```

## Run locally in VS Code

### Prerequisites

- Node.js 18 or later
- MongoDB running locally, or a MongoDB Atlas connection string
- Visual Studio Code

### 1. Open the project

Clone the public repository or open the existing project folder in VS Code:

```bash
git clone https://github.com/gjeswanthkumarreddy-wq/taskflow-mern-assessment.git
cd taskflow-mern-assessment
```

### 2. Install backend dependencies

Open a VS Code terminal:

```bash
cd server
npm install
```

Create `server/.env` using `server/.env.example` as a template and configure:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
CLIENT_URL=http://localhost:5173
```

Use your own MongoDB Atlas connection string for `MONGO_URI` if you are using Atlas. Keep credentials private and never commit the real `.env` file.

Start the backend:

```bash
npm run dev
```

The API runs on `http://localhost:5000` by default. Check `http://localhost:5000/api/health` to verify that the API is available.

### 3. Install and start the frontend

Open a second VS Code terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

The frontend uses `http://localhost:5000/api` by default. If you run the API at another address, set `VITE_API_URL` in `client/.env` to the API base URL.

## Environment variables

Backend (`server/.env`):

- `PORT` – API port (default `5000`)
- `MONGO_URI` – MongoDB connection string
- `CLIENT_URL` – allowed frontend origin (normally `http://localhost:5173`)

Frontend (`client/.env`, optional):

- `VITE_API_URL` – API base URL (default `http://localhost:5000/api`)

Never commit real `.env` files or credentials.

## Application architecture

The application follows a simple client-server architecture:

1. React renders the TaskFlow interface and manages UI state.
2. The frontend service sends HTTP requests using `fetch()` to the Express REST API.
3. Express routes requests to the relevant task controller.
4. Controllers use the Mongoose Task model to validate and access task documents.
5. MongoDB stores the task documents.
6. Express returns JSON responses and React refreshes the displayed task data.

The backend is organized into configuration, routes, controllers, models, and middleware to keep responsibilities separate.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

Task fields: `title` (required string), `description` (optional string), and `completed` (boolean).

## Tests and automated checks

Backend model validation tests:

```bash
cd server
npm test
```

Frontend production build:

```bash
cd client
npm run build
```

The GitHub Actions workflow in `.github/workflows/ci.yml` runs the backend test command and frontend production build on pushes and pull requests to `main`. Check the **Actions** tab for the latest run result.

The current automated backend test file covers Task model validation and defaults. Separate automated API integration tests and browser end-to-end tests (for example, Playwright or Cypress) are not currently included.

The application workflows have also been manually exercised: create, edit, delete, mark complete, search, and filter. For a fresh setup, verify the health endpoint, repeat the task workflows, and refresh the page to confirm that saved data remains available.

## Screenshots / demo

### TaskFlow Dashboard

![TaskFlow Dashboard](Screenshot%202026-12-18%20002138.png)

## AI-assisted development (Code0)

The Frigga Cloud assessment required use of the Code0 VS Code extension and documentation of 3–5 development activities. Code0 was used to understand and review the existing TaskFlow codebase. The activities below were analysis/review sessions: Code0 provided explanations and recommendations, and it was not asked to modify the project files during these sessions.

### Activity 1 – Understand the project architecture

- **Prompt/task:** Asked Code0 to explain the MERN architecture, React frontend, Express routes, MongoDB model, and request/data flow without changing files.
- **How Code0 helped:** Explained the route → controller → Mongoose model → MongoDB flow and how the React frontend sends requests and refreshes task data.
- **Independent verification:** Compared the explanation with the existing `client/src` service and UI files, Express routes, controller, Task model, and server setup.
- **Outcome:** Improved understanding of how a task moves from the React interface through the API into MongoDB.

### Activity 2 – Backend code quality review

- **Prompt/task:** Asked Code0 to review backend maintainability, validation, error handling, and API practices without changing files.
- **How Code0 helped:** Identified potential improvements including allowlisting update fields, validating IDs and update payloads, consistent HTTP status codes, safer public error messages, and centralized error handling.
- **Independent verification:** Compared the suggestions with the existing task controller, model, routes, and error middleware.
- **Outcome:** Produced a prioritized list of backend improvements. These suggestions are review findings and should not be interpreted as changes already implemented.

### Activity 3 – React frontend review

- **Prompt/task:** Asked Code0 to review UI quality, component structure, state management, API integration, loading/error states, accessibility, and responsive design without modifying files.
- **How Code0 helped:** Highlighted possible improvements to modal accessibility and keyboard behavior, mutation loading states, reusable components, centralized API handling, and the amount of logic in `App.jsx`.
- **Independent verification:** Compared the review with the existing `App.jsx`, `App.css`, and task service implementation, and manually exercised the main task workflows.
- **Outcome:** Identified frontend enhancements for future iterations while preserving the existing working implementation.

### Activity 4 – Testing strategy review

- **Prompt/task:** Asked Code0 to inspect the testing setup and recommend coverage for model validation, CRUD APIs, React workflows, search/filter behavior, and database failures.
- **How Code0 helped:** Recommended prioritizing model validation, CRUD API integration tests, and React create/edit/delete/complete workflows; it also suggested component-level search/filter tests and optional Playwright or Cypress browser tests.
- **Independent verification:** Checked the repository's existing `server/tests/taskModel.test.js`, backend test script, and GitHub Actions workflow. The current automated suite includes model tests; separate API integration and browser end-to-end suites are not present.
- **Outcome:** Clarified the difference between existing automated checks and additional tests that could be added later.

## Current limitations

- Authentication and multi-user accounts are outside the scope of this small assessment app; tasks are not associated with individual users.
- Automated backend API integration tests and browser end-to-end tests are not currently included.
- A dashboard screenshot is included in the Screenshots / demo section. A separate hosted demonstration link is not currently included.
- Code0 review activities above document analysis and recommendations; they do not claim that suggested code changes were implemented.
