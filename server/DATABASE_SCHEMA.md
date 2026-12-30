# TaskFlow AI — Database Schema Documentation

## Database

- **Database:** MongoDB
- **ODM:** Mongoose
- **Collections:** users, tasks, aihistories

## 1. Users Collection

Stores registered user information.

| Field | Type | Description |
|---|---|---|
| name | String | User's name |
| email | String | Unique email address |
| password | String | Hashed password |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Update timestamp |

### Important rules

- Email must be unique.
- Password is hashed before storage.
- Password is excluded from normal query results.
- Timestamps are automatically maintained.

## 2. Tasks Collection

Stores tasks created by users.

| Field | Type | Description |
|---|---|---|
| title | String | Task title |
| description | String | Task description |
| priority | String | Task priority |
| status | String | Task status |
| category | String | Task category |
| dueDate | Date | Task deadline |
| user | ObjectId | Reference to User |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Update timestamp |

### Relationships

Each task belongs to one user through the `user` ObjectId reference.

## 3. AIHistory Collection

Stores AI-generated operation history.

| Field | Type | Description |
|---|---|---|
| user | ObjectId | Reference to User |
| type | String | AI operation type |
| input | String / Object | AI request input |
| output | String / Object | AI response |
| provider | String | AI provider |
| createdAt | Date | Creation timestamp |

**Note:** Confirm exact field names, data types, defaults and indexes against the actual Mongoose model before treating this document as final.

## 4. Database Relationships

- One user can have multiple tasks.
- One user can have multiple AI history records.
- Each task belongs to one user.
- Each AI history record belongs to one user.

## 5. Indexing

Indexes can improve query performance.

Examples include:

- Unique index on user email.
- Compound index on task user and status.
- Indexes for frequently queried task and AI history fields.

Only document indexes that are actually defined in the Mongoose models.

## 6. Data Security

- User passwords are stored as hashes.
- Task records are associated with their owner.
- AI history records are associated with their owner.
- Backend queries restrict users to their own records.