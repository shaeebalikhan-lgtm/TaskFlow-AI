# TaskFlow AI — AI-Powered Task & Productivity Management System

**TaskFlow AI** is a full-stack task and productivity management application built using the MERN stack. It helps users organize daily tasks, manage deadlines, track productivity, and improve their workflow using AI-powered assistance.

The application combines task management, productivity analytics, secure authentication, and AI-driven task planning in a single platform.

---

## Table of Contents

1. Project Overview
2. Features
3. Technology Stack
4. Project Architecture
5. Project Structure
6. Installation and Setup
7. Environment Variables
8. Application Workflow
9. API Documentation
10. Authentication and Security
11. AI Integration
12. Database Design
13. Testing
14. Project Development Status
15. Screenshots
16. Deployment
17. Future Improvements
18. AI Tools Used
19. Independent Implementation Confirmation
20. Author
21. License

---

## 1. Project Overview

TaskFlow AI was developed to solve common productivity challenges, including:

- Managing multiple tasks.
- Tracking task progress.
- Organizing work according to priority.
- Managing deadlines.
- Understanding productivity through analytics.
- Breaking large tasks into smaller actionable steps.

The application provides an intuitive dashboard where users can manage their work and receive AI-powered assistance.

### Project Goals

- Build a complete MERN stack application.
- Implement secure authentication using JWT and HTTP-only cookies.
- Develop RESTful APIs using Express.js.
- Store application data using MongoDB and Mongoose.
- Implement task management with CRUD operations.
- Create productivity analytics and dashboard visualizations.
- Integrate OpenAI for intelligent task assistance.
- Apply backend security and input validation practices.

---

## 2. Features

### Authentication and User Management

- User registration.
- User login and logout.
- Password hashing using bcryptjs.
- JWT-based authentication.
- HTTP-only cookie authentication.
- Protected routes.
- User-specific task management.

### Task Management

- Create new tasks.
- Retrieve tasks.
- Update existing tasks.
- Delete tasks.
- Manage task priorities.
- Track task status.
- Search tasks.
- Filter tasks.
- Sort tasks.
- Manage task deadlines.

### Dashboard and Productivity Analytics

- Task overview.
- Total task statistics.
- Completed task tracking.
- Pending task tracking.
- Productivity visualization.
- Charts using Recharts.

### AI Assistant

- AI-powered task description generation.
- Automatic task breakdown into actionable subtasks.
- AI-powered productivity suggestions.
- AI generation history.
- OpenAI API integration.
- Mock AI fallback for development and testing.

### User Interface

- Responsive user interface.
- React Router navigation.
- Reusable components.
- Tailwind CSS styling.
- Lucide React icons.
- Axios-based API communication.

---

## 3. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| Vite | Frontend development and build tooling |
| React Router | Client-side navigation |
| Axios | HTTP requests to backend APIs |
| Tailwind CSS | Responsive UI styling |
| Recharts | Productivity analytics and charts |
| Lucide React | Icons |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication tokens |
| bcryptjs | Password hashing |
| Zod | Request validation |
| Helmet | HTTP security headers |
| express-rate-limit | API rate limiting |

### AI Integration

| Technology | Purpose |
|---|---|
| OpenAI API | AI-powered task assistance |
| Mock AI fallback | Development and fallback responses |

---

## 4. Project Architecture

TaskFlow AI follows a client-server architecture.

### Frontend Architecture

The React frontend handles:

- User interaction.
- Authentication screens.
- Dashboard rendering.
- Task management.
- AI assistant interface.
- API communication.
- Productivity charts.

### Backend Architecture

The Express backend handles:

- HTTP requests.
- Authentication and authorization.
- Task CRUD operations.
- Input validation.
- Business logic.
- Database operations.
- AI service integration.
- Security middleware.

### Database Architecture

MongoDB stores application data, while Mongoose manages database models, schemas, validation, and queries.

### AI Architecture

The AI service processes user requests and communicates with the OpenAI API. A mock fallback is available when the configured AI service is unavailable and fallback is enabled.

### Application Request Flow

Browser → React Frontend → Axios → Express API → Middleware → Controller → Service/Model → MongoDB

For AI requests:

React Frontend → Express API → AI Controller → AI Service → OpenAI API / Mock Fallback → Response

---

## 5. Project Structure

```text
TaskFlow-AI/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatCard.jsx
│   │   │   └── ProductivityChart.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Tasks.jsx
│   │   │   └── AI.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── taskService.js
│   │   │   └── aiService.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── cookieOptions.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── taskController.js
│   │   └── aiController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Task.js
│   │   └── AIHistory.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── aiRoutes.js
│   │
│   ├── services/
│   │   └── aiService.js
│   │
│   ├── validators/
│   │   ├── authValidator.js
│   │   ├── taskValidator.js
│   │   └── aiValidator.js
│   │
│   ├── utils/
│   │   └── validateObjectId.js
│   │
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md

```

---

## 6. Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Git
- OpenAI API key (optional when using mock fallback)

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL

cd TaskFlow-AI
```

### Step 2: Backend Setup

```bash
cd server

npm install
```

Create a `.env` file inside the server directory.

Configure the backend environment variables using Section 7.

Start the backend development server:

```bash
npm run dev
```

The backend should run at:

```text
http://localhost:5000
```

### Step 3: Frontend Setup

Open another terminal:

```bash
cd client

npm install
```

Create a `.env` file inside the client directory.

Add:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend should run at:

```text
http://localhost:5173
```

### Step 4: Access the Application

Open the following address in your browser:

```text
http://localhost:5173
```

---

## 7. Environment Variables

### Backend Environment Variables

Create `server/.env`:

```env
PORT=5000

NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_strong_jwt_secret

JWT_EXPIRES_IN=7d

COOKIE_EXPIRES_IN=604800000

CLIENT_URL=http://localhost:5173

OPENAI_API_KEY=your_openai_api_key

OPENAI_MODEL=your_available_model

AI_MOCK_FALLBACK=true
```

### Frontend Environment Variables

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### Important Security Notes

- Never upload `.env` files to GitHub.
- Never expose JWT secrets.
- Never expose OpenAI API keys in frontend code.
- Keep database credentials private.
- Use appropriate environment variables in production.

---

## 8. Application Workflow

### Authentication Workflow

1. User registers with the application.
2. Backend validates registration data.
3. Password is hashed using bcryptjs.
4. User information is stored in MongoDB.
5. User logs in using credentials.
6. Backend verifies credentials.
7. JWT authentication is established.
8. Authentication token is stored in an HTTP-only cookie.
9. Protected APIs verify authentication before allowing access.

### Task Management Workflow

1. Authenticated user opens the dashboard.
2. User creates a task.
3. Backend validates the task information.
4. Task is stored in MongoDB.
5. User can retrieve, update, delete, search, filter, and sort tasks.
6. Task ownership ensures users access only their own tasks.

### AI Assistant Workflow

1. User submits an AI request.
2. Frontend sends the request to the backend.
3. Backend validates the input.
4. AI service processes the request.
5. OpenAI API generates the response when available.
6. Mock fallback can provide development responses when configured.
7. Generated results are returned to the frontend.
8. AI generation history can be retrieved.

---

## 9. API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate user |
| POST | `/auth/logout` | Logout user |

### Task Management APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Retrieve tasks |
| GET | `/tasks/:id` | Retrieve a specific task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/tasks/stats` | Retrieve task statistics |

### AI Assistant APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/ai/description` | Generate task descriptions |
| POST | `/ai/breakdown` | Break tasks into subtasks |
| POST | `/ai/suggestions` | Generate productivity suggestions |
| GET | `/ai/history` | Retrieve AI generation history |

All protected endpoints require valid authentication according to the application's authentication middleware.

---

## 10. Authentication and Security

Security is an important part of TaskFlow AI.

The application uses the following security mechanisms:

### Password Hashing

bcryptjs is used to hash passwords before storing them in MongoDB.

### JWT Authentication

JSON Web Tokens are used to verify authenticated users.

### HTTP-only Cookies

Authentication cookies are configured with security options such as:

- `httpOnly`
- `secure`
- `sameSite`
- `maxAge`
- `path`

Production cookie configuration must support HTTPS and the frontend/backend deployment arrangement.

### Input Validation

Zod is used to validate incoming request data.

### HTTP Security Headers

Helmet helps protect the Express application by configuring HTTP security headers.

### Rate Limiting

express-rate-limit helps control excessive API requests.

### CORS Configuration

CORS is configured to allow requests from the authorized frontend origin.

---

## 11. AI Integration

TaskFlow AI includes AI-powered productivity features.

### AI Task Description Generator

Generates meaningful task descriptions based on the user's task title or input.

### AI Task Breakdown

Converts larger tasks into smaller, manageable subtasks.

### AI Productivity Suggestions

Provides suggestions to help users organize their workload and improve task management.

### AI Generation History

Provides access to previously generated AI content.

### Mock AI Fallback

A mock AI service is available for development and fallback scenarios.

This allows development and testing without requiring every request to use the external OpenAI service.

---

## 12. Database Design

MongoDB is used as the primary database.

Mongoose manages database schemas and models.

The application includes the following logical data entities:

### User

Stores user account information and authentication-related data.

### Task

Stores task information, including:

- Task title.
- Description.
- Priority.
- Status.
- Due date.
- User ownership.

### AI Generation History

Stores generated AI content and associated generation information according to the implemented history schema.

The exact fields and relationships are defined by the corresponding Mongoose models.

---

## 13. Testing

Testing is performed to verify application functionality and identify potential errors.

### Testing Areas

- Backend server startup.
- Frontend server startup.
- User registration.
- User login and logout.
- Authentication middleware.
- Protected routes.
- Task creation.
- Task retrieval.
- Task updates.
- Task deletion.
- Input validation.
- Task ownership.
- AI generation endpoints.
- Mock AI fallback.
- Error handling.
- Security configurations.

### Testing Status

Core development testing has been performed during the implementation phases.

Security-focused testing and final end-to-end verification remain part of the project completion process.

Detailed test results should be documented here after the final test suite is completed.

---

## 14. Project Development Status

The project is being developed in structured phases.

| Phase | Development Area | Status |
|---|---|---|
| Phase 1 | Project planning and setup | Completed |
| Phase 2 | Frontend and backend setup | Completed |
| Phase 3 | Authentication implementation | Completed |
| Phase 4 | Dashboard interface | Completed |
| Phase 5 | Task management and CRUD | Completed |
| Phase 6 | Productivity analytics | Completed |
| Phase 7 | AI assistant integration | Completed |
| Phase 8 | Security and testing | In Progress |
| Phase 9 | Documentation and GitHub preparation | In Progress |
| Phase 10 | Production deployment | Pending |

**Note:** Phase completion refers to the development progress recorded during the project. Final release readiness requires completing the remaining verification and deployment tasks.

---

## 15. Project Screenshots

Screenshots will be added after final UI verification.

### Login Page

`Add login screenshot here`

### Registration Page

`Add registration screenshot here`

### Dashboard

`Add dashboard screenshot here`

### Task Management

`Add task management screenshot here`

### AI Assistant

`Add AI assistant screenshot here`

### Productivity Analytics

`Add analytics screenshot here`

---

## 16. Deployment

Production deployment is planned.

The deployment process will include:

1. Prepare production environment variables.
2. Configure MongoDB Atlas or another production MongoDB instance.
3. Configure the backend hosting service.
4. Configure the frontend hosting service.
5. Set the production frontend URL in backend CORS configuration.
6. Configure secure authentication cookies.
7. Configure the OpenAI API key securely.
8. Test authentication and API communication.
9. Verify all application features.
10. Publish the live application URL.

### Live Demo

Coming soon.

`YOUR_DEPLOYED_APPLICATION_URL`

### GitHub Repository

`YOUR_GITHUB_REPOSITORY_URL`

---

## 17. Future Improvements

Potential improvements include:

- Email and push notifications.
- Calendar integration.
- Recurring tasks.
- Team collaboration.
- Task sharing.
- Advanced productivity reports.
- Custom task categories.
- Drag-and-drop task organization.
- AI-powered scheduling.
- Mobile application support.

These are planned enhancements and are not claimed as currently implemented features.

---

## 18. AI Tools Used

AI tools were used as development assistance during the project.

### ChatGPT

Used for:

- Understanding technical concepts.
- Planning application architecture.
- Learning backend and frontend implementation.
- Debugging development issues.
- Understanding API integration.
- Reviewing code and implementation approaches.
- Preparing technical documentation.

### OpenAI API

Integrated into the application to support:

- Task description generation.
- Task breakdown.
- Productivity suggestions.

**Important distinction:** ChatGPT was used as a development assistant, while the OpenAI API is an application integration used by TaskFlow AI.

---

## 19. Independent Implementation Confirmation

TaskFlow AI was developed as a practical full-stack learning and implementation project.

The development process involved:

- Planning the application architecture.
- Setting up the React frontend and Express backend.
- Implementing MongoDB integration.
- Developing authentication and authorization functionality.
- Creating task management APIs.
- Building dashboard and productivity analytics.
- Integrating AI-powered functionality.
- Testing application workflows.
- Debugging implementation issues.
- Learning and applying backend security practices.

AI assistance was used to support learning, debugging, implementation decisions, and documentation.

The project implementation, code execution, testing, and verification are the responsibility of the developer. Any functionality described as completed should be supported by the actual source code and test results.

---

## 20. Author

**Shaeeb Ali Khan**

Full-Stack Developer | Python, Django, React.js, Next.js, Node.js and Express.js

GitHub: `YOUR_GITHUB_PROFILE_URL`

LinkedIn: `YOUR_LINKEDIN_PROFILE_URL`

---

## 21. License

This project currently has no declared open-source license.

An appropriate license, such as the MIT License, can be added if the project is intended for public distribution.

---

## Final Note

TaskFlow AI demonstrates practical full-stack development using the MERN stack, including authentication, REST API development, database management, productivity analytics, and AI integration.

The project is being developed with an emphasis on clean architecture, secure backend implementation, maintainable code, and practical application development.