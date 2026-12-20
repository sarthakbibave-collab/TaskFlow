TaskFlow – Smart Task Management System

1. Project Overview

TaskFlow is a full-stack task management application developed using the MERN stack. It helps users organize, manage, and track their daily tasks efficiently through a simple and user-friendly dashboard.

The application allows users to create, view, update, delete, search, and filter tasks.

2. Features

- Create new tasks.
- View all tasks.
- Update existing tasks.
- Delete tasks.
- Search tasks by title.
- Filter tasks by status.
- Set task priorities (Low, Medium, High).
- Add task due dates.
- Dashboard statistics.
- Form validation and error handling.
- MongoDB database integration.

3. Technologies Used

Frontend:

- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite
- React Icons

Backend:

- Node.js
- Express.js

Database:

- MongoDB Atlas
- Mongoose

Development Tools:

- Visual Studio Code
- Code0 / OpenCode
- Git and GitHub
- Postman (if used for API testing)

4. Project Architecture

TaskFlow follows a client-server architecture.

The application works through the following flow:

1. React.js provides the user interface.
2. Axios sends HTTP requests to the backend.
3. Express.js handles API requests.
4. Controllers process application logic.
5. Mongoose communicates with MongoDB.
6. MongoDB stores task information.
7. The backend sends responses to the frontend.

Architecture Flow:

React.js Frontend
↓
Axios HTTP Requests
↓
Node.js + Express.js Backend
↓
Routes and Controllers
↓
Mongoose
↓
MongoDB Atlas

5. Project Structure

TaskFlow/

TaskFlow/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md

6. Installation and Setup

Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

Step 1: Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow

Step 2: Install Frontend Dependencies

cd client
npm install

Step 3: Install Backend Dependencies

cd ../server
npm install

Step 4: Configure Environment Variables

Create a ".env" file inside the server folder.

Add:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Replace the placeholder with your own MongoDB Atlas connection string.

Never upload your actual ".env" file or database credentials to GitHub.

Step 5: Start the Backend

cd server
npm run dev

The backend runs on:

http://localhost:5000

Step 6: Start the Frontend

Open another terminal:

cd client
npm run dev

Open the application in your browser:

http://localhost:5173

7. API Endpoints

Method| Endpoint| Description
GET| /api/tasks| Get all tasks
GET| /api/tasks/:id| Get task by ID
POST| /api/tasks| Create a task
PUT| /api/tasks/:id| Update a task
DELETE| /api/tasks/:id| Delete a task

8. Testing

The following application workflows were tested:

- Task creation.
- Task retrieval.
- Task updating.
- Task deletion.
- Search functionality.
- Status filtering.
- Empty title validation.
- Dashboard statistics.
- MongoDB data persistence.
- Form submission and duplicate submission prevention.

9. Screenshots

## 9. Screenshots

### Dashboard
![Dashboard](Screenshots/Dashboard.png)

### My Task List
![My Task List](Screenshots/Mytask%20List.png)

### Search and Filter
![Search and Filter](Screenshots/Search_Filter.png)

### Edit Task
![Edit Task](Screenshots/edit_task.png)

10. AI Development Experience – Code0

Code0 / OpenCode was used as an AI-assisted development tool during the development of TaskFlow.

The following activities were performed with AI assistance:

1. Reviewed the application architecture and project structure.
2. Identified potential frontend and backend issues.
3. Improved backend validation and error handling.
4. Identified and fixed the task editing form's stale-value issue.
5. Improved form submission handling and duplicate submission prevention.

AI suggestions were reviewed and applied during development to improve application quality and functionality.

11. Known Limitations

- User authentication is not implemented.
- Tasks are not separated by individual users.
- Task reminders and notifications are not implemented.
- Advanced filtering and pagination are not available.
- The application is currently configured for local development.

12. Future Improvements

- Implement user authentication.
- Add task reminders and notifications.
- Introduce advanced filtering.
- Add user-specific task management.
- Improve dashboard analytics.

13. Author

Sarthak Bibave

Developed as a MERN Stack Technical Assignment.