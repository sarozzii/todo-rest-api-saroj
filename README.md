# To-Do REST API

A RESTful API for a collaborative To-Do List application, developed using Node.js, Express.js, MongoDB Atlas, and Mongoose.

## Project Overview

The To-Do REST API provides backend functionality for managing tasks through standard HTTP methods. It supports creating, retrieving, updating, deleting, and filtering tasks while maintaining persistent data storage using MongoDB Atlas.

This project demonstrates RESTful architecture, modular backend development, request validation, HTTP status codes, middleware implementation, and database persistence.

## Features

- Create new tasks.
- Retrieve all available tasks.
- Retrieve individual tasks using their unique ID.
- Update existing tasks.
- Delete tasks.
- Filter tasks by completion status.
- Validate incoming request data.
- Handle invalid requests and unexpected server errors.
- Store task records persistently in MongoDB Atlas.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| Postman | API testing |
| Git and GitHub | Version control and hosting |

## Task Data Model

Each task contains the following attributes:

| Attribute | Data Type | Description |
|---|---|---|
| _id | ObjectId | Unique task identifier |
| title | String | Required task title, maximum 100 characters |
| description | String | Optional task description |
| isCompleted | Boolean | Task completion status |
| dueDate | Date | Optional task deadline |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last modification timestamp |

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks?completed=true | Retrieve completed tasks |
| GET | /api/tasks?completed=false | Retrieve pending tasks |
| GET | /api/tasks/:id | Retrieve an individual task |
| PUT | /api/tasks/:id | Update an existing task |
| DELETE | /api/tasks/:id | Delete a task |

## HTTP Status Codes

- 200 OK: Request completed successfully.
- 201 Created: Task successfully created.
- 400 Bad Request: Invalid request data.
- 404 Not Found: Requested resource does not exist.
- 500 Internal Server Error: Unexpected server-side error.

## Project Structure

```text
Todo-REST-API/
│
├── config/
│   └── database.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── postman/
│   └── Todo_REST_API_Collection.json
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── README.md
└── DATABASE_SETUP.md
```

## Installation and Execution

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- Postman

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Todo-REST-API
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

### 4. Start the Server

```bash
npm run dev
```

The server should start on port 5000 after successfully connecting to MongoDB Atlas.

### 5. Test the API

Import the Postman collection located at:

`postman/Todo_REST_API_Collection.json`

Use the requests provided in the collection to test the available endpoints.

## Error Handling

The application implements centralized error-handling middleware to manage invalid JSON, Mongoose validation errors, invalid identifiers, and unexpected server errors.

Sensitive internal error details are not exposed in API responses.

## Database Setup

For detailed MongoDB Atlas configuration, environment variables, and connection instructions, refer to [DATABASE_SETUP.md](DATABASE_SETUP.md).

## API Testing

All five primary CRUD operations and additional validation scenarios were tested using Postman.

The exported Postman collection is included in the project repository.

## Author

Developed as an academic REST API assignment.

**GitHub Repository:** YOUR_GITHUB_REPOSITORY_URL

---

*This project was developed for educational purposes to demonstrate REST API design and backend development concepts.*