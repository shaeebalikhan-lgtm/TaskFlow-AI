# TaskFlow AI — REST API Documentation

## Base URL

```text
http://localhost:5000/api
```

## Authentication

TaskFlow AI uses JWT authentication through HTTP-only cookies.

Protected endpoints require a valid authentication cookie.

## 1. Authentication APIs

### Register User

- **Method:** POST
- **Endpoint:** `/auth/register`
- **Authentication:** Not required
- **Purpose:** Register a new user.

### Login User

- **Method:** POST
- **Endpoint:** `/auth/login`
- **Authentication:** Not required
- **Purpose:** Authenticate a registered user and establish a session.

### Logout User

- **Method:** POST
- **Endpoint:** `/auth/logout`
- **Authentication:** Required
- **Purpose:** Clear the authentication cookie.

## 2. Task APIs

### Create Task

- **Method:** POST
- **Endpoint:** `/tasks`
- **Authentication:** Required
- **Purpose:** Create a task for the authenticated user.

### Get All Tasks

- **Method:** GET
- **Endpoint:** `/tasks`
- **Authentication:** Required
- **Purpose:** Retrieve tasks belonging to the authenticated user.
- **Query parameters:** Search, status, priority and sorting options supported by the backend.

### Get Single Task

- **Method:** GET
- **Endpoint:** `/tasks/:id`
- **Authentication:** Required
- **Purpose:** Retrieve a specific task belonging to the authenticated user.

### Update Task

- **Method:** PUT
- **Endpoint:** `/tasks/:id`
- **Authentication:** Required
- **Purpose:** Update an existing task.

### Delete Task

- **Method:** DELETE
- **Endpoint:** `/tasks/:id`
- **Authentication:** Required
- **Purpose:** Delete a task belonging to the authenticated user.

### Get Task Statistics

- **Method:** GET
- **Endpoint:** `/tasks/stats`
- **Authentication:** Required
- **Purpose:** Retrieve task statistics for the dashboard.

## 3. AI APIs

### Generate Task Description

- **Method:** POST
- **Endpoint:** `/ai/description`
- **Authentication:** Required
- **Purpose:** Generate an AI-powered task description.

### Break Down Task

- **Method:** POST
- **Endpoint:** `/ai/breakdown`
- **Authentication:** Required
- **Purpose:** Divide a large task into smaller subtasks.

### Generate Productivity Suggestions

- **Method:** POST
- **Endpoint:** `/ai/suggestions`
- **Authentication:** Required
- **Purpose:** Generate productivity recommendations.

### Get AI History

- **Method:** GET
- **Endpoint:** `/ai/history`
- **Authentication:** Required
- **Purpose:** Retrieve the authenticated user's AI history.

## Error Handling

Common HTTP status codes:

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Validation error |
| 401 | Authentication required or invalid |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict, such as duplicate email |
| 429 | Too many requests |
| 500 | Internal server error |

**Note:** Request body fields and exact response examples should be documented from the actual route validators and controller responses.