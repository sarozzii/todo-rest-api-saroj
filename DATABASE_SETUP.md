# MongoDB Atlas Database Setup Guide

This document explains how to configure MongoDB Atlas and connect the To-Do REST API application to a persistent cloud database.

## 1. Create a MongoDB Atlas Account

1. Visit https://www.mongodb.com/atlas.
2. Create an account or sign in.
3. Create a new project.
4. Create a free-tier database deployment if available.

## 2. Configure Database Access

1. Navigate to Database Access.
2. Create a database user.
3. Set a username and strong password.
4. Assign the necessary database permissions.

Keep these credentials private.

## 3. Configure Network Access

1. Navigate to Network Access.
2. Add the IP address from which your application will connect.
3. For development, use your current public IP address.

Avoid allowing unrestricted access from all IP addresses in production.

## 4. Obtain the MongoDB Connection String

1. Open your database deployment.
2. Select Connect.
3. Choose Drivers.
4. Select Node.js.
5. Copy the provided connection string.

Replace the username, password, and database name with your actual values.

## 5. Configure Environment Variables

In the root directory of the project, create a `.env` file.

Add:

```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@YOUR_CLUSTER.mongodb.net/todo_database?retryWrites=true&w=majority
```

Replace the placeholders with your actual MongoDB Atlas credentials and cluster address.

Do not upload the `.env` file to GitHub.

## 6. Install Project Dependencies

Open the project directory in VS Code and execute:

```bash
npm install
```

## 7. Start the Application

Run:

```bash
npm run dev
```

If the configuration is correct, the terminal should display messages indicating that MongoDB has connected successfully and the Express server is running.

## 8. Test the API

Open Postman and import:

`postman/Todo_REST_API_Collection.json`

The collection includes requests for creating, retrieving, updating, deleting, and filtering tasks.

The default local API address is:

`http://localhost:5000`

## 9. Database Persistence

Task records are stored in MongoDB Atlas.

Data remains available after restarting the Node.js server because records are persisted in the database rather than stored only in application memory.

## Security Notes

- Never commit `.env` to GitHub.
- Never share database passwords publicly.
- Use appropriate MongoDB database permissions.
- Restrict network access to trusted IP addresses.
- Use environment variables to store sensitive configuration.

---

**Database:** MongoDB Atlas

**ODM:** Mongoose

**Backend:** Node.js and Express.js