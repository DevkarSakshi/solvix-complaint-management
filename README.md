# Solvix – Complaint Management System

Solvix is a MERN stack-based complaint management platform that allows users to submit complaints, track their status, and manage complaint resolution through an intuitive dashboard.

## Features

- Submit complaints with customer details, category, priority, subject, and description.
- Automatically generate a unique complaint ID.
- Track complaints using the generated complaint ID.
- View all complaints in a centralized dashboard.
- Search complaints by customer name, subject, or complaint ID.
- Update complaint status.
- Delete complaints.
- View dashboard statistics for total, pending, in-progress, and resolved complaints.
- Form validation and API error handling.

## Application Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### New Complaint
![New Complaint](screenshots/new-complaint.png)

### Track Complaint
![Track Complaint](screenshots/track-complaint.png)

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Requests | Axios |
| Icons | Lucide React |

## Project Structure

```text
solvix-complaint-management/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── routes/
│   │   └── complaintRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

> **Note:** The `backend/.env` file is created locally during setup and is excluded from GitHub for security.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/DevkarSakshi/solvix-complaint-management.git
cd solvix-complaint-management
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

The backend will run at `http://localhost:5000`.

### 3. Set Up the Frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite development URL shown in the terminal. By default:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/complaints` | Retrieve all complaints |
| POST | `/api/complaints` | Create a new complaint |
| GET | `/api/complaints/track/:complaintId` | Track a complaint |
| PATCH | `/api/complaints/:id` | Update a complaint |
| DELETE | `/api/complaints/:id` | Delete a complaint |

## Application Architecture

1. The React frontend collects user input and displays complaint information.
2. Axios sends HTTP requests to the Express backend.
3. Express routes process complaint creation, retrieval, tracking, updating, and deletion.
4. Mongoose handles database operations with MongoDB Atlas.
5. API responses are used to update the dashboard and application interface.

## Testing and Verification

The following application workflows were manually tested:

- Complaint creation and database persistence.
- Complaint tracking using the generated complaint ID.
- Complaint status updates and persistence after refreshing the page.
- Complaint deletion.
- Complaint search by subject.
- Required-field validation.

## AI-Assisted Development – CodeZero

CodeZero AI IDE by Frigga Labs was used during development for the following activities:

1. **Project Analysis:** Requested a review of the frontend, backend APIs, MongoDB integration, validation, error handling, and user interface.
2. **Project Structure Inspection:** Used CodeZero to inspect the frontend and backend structure, MongoDB connection configuration, and potentially missing files.
3. **Code Graph:** Connected the Solvix repository to CodeZero and successfully generated a visual graph of the codebase.

The suggestions were treated as development assistance. The application's core workflows were independently verified through manual testing.

## Known Limitations

- Authentication and role-based access control are not implemented.
- Email notifications are not currently supported.
- Advanced filtering and pagination are not implemented.
- Production deployment and additional security hardening remain future improvements.

## Future Enhancements

- User authentication and administrator roles.
- Email notifications for complaint status updates.
- Advanced filtering and pagination.
- Complaint analytics and reporting.
- Production deployment.

## Author

**Sakshi Devkar**

[GitHub Profile](https://github.com/DevkarSakshi)

**Project:** Solvix – Complaint Management System
