\# Solvix – Complaint Management System



Solvix is a MERN stack-based complaint management platform that helps users submit complaints, track their status, and manage complaint resolution through a simple dashboard.



\## Features



\- Submit complaints with customer details, category, priority, subject and description.

\- Automatically generate a unique complaint ID.

\- Track complaints using the complaint ID.

\- View all complaints in the dashboard.

\- Search complaints by customer name, subject or complaint ID.

\- Update complaint status.

\- Delete complaints.

\- Dashboard statistics for total, pending, in-progress and resolved complaints.

\- Form validation and API error messages.



\## Technology Stack



| Layer | Technology |

|---|---|

| Frontend | React, Vite |

| Styling | CSS |

| Backend | Node.js, Express.js |

| Database | MongoDB Atlas |

| ODM | Mongoose |

| API Requests | Axios |

| Icons | Lucide React |



\## Project Structure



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

│   ├── package.json

│   └── .env

├── frontend/

│   ├── src/

│   │   ├── App.jsx

│   │   ├── App.css

│   │   ├── api.js

│   │   └── main.jsx

│   └── package.json

└── .gitignore

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone https://github.com/DevkarSakshi/solvix-complaint-management.git

cd solvix-complaint-management

```



\### 2. Backend setup



```bash

cd backend

npm install

```



Create a `.env` file inside the backend folder:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

```



Start the backend:



```bash

npm run dev

```



The backend runs at `http://localhost:5000`.



\### 3. Frontend setup



Open a second terminal:



```bash

cd frontend

npm install

npm run dev

```



Open the Vite URL shown in the terminal, usually `http://localhost:5173`.



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/complaints` | Fetch all complaints |

| POST | `/api/complaints` | Submit a complaint |

| GET | `/api/complaints/track/:complaintId` | Track a complaint |

| PATCH | `/api/complaints/:id` | Update complaint |

| DELETE | `/api/complaints/:id` | Delete a complaint |



\## Architecture



1\. The React frontend collects user input and displays complaint information.

2\. Axios sends HTTP requests to the Express backend.

3\. Express routes handle complaint creation, retrieval, tracking, updating and deletion.

4\. Mongoose communicates with MongoDB Atlas for persistent storage.

5\. API responses update the frontend dashboard.



\## Testing and Verification



The following workflows were manually tested through the application:



\- Complaint creation and database persistence.

\- Complaint tracking using the generated ID.

\- Complaint status update and persistence after refresh.

\- Complaint deletion.

\- Search by complaint subject.

\- Required-field validation.



\## AI-Assisted Development – CodeZero



CodeZero AI IDE by Frigga Labs was used during development for:



1\. \*\*Project analysis:\*\* Requested a review of the frontend, backend APIs, MongoDB integration, validation, error handling and UI. The project was independently tested through the application.

2\. \*\*Project structure inspection:\*\* Requested an inspection of the frontend and backend structure, MongoDB connection configuration and missing files.



The analysis tasks were used as development assistance. Application workflows were independently verified through manual testing.



\## Known Limitations



\- The application currently uses a basic complaint workflow.

\- Authentication and role-based access control are not implemented.

\- Email notifications are not implemented.

\- Advanced filtering and pagination are not implemented.

\- Production deployment and production-level security hardening remain future improvements.



\## Future Improvements



\- User authentication and administrator roles.

\- Email notifications for complaint status changes.

\- Advanced filtering and pagination.

\- Complaint analytics and reporting.

\- Production deployment.



\## Author



\*\*Sakshi Devkar\*\*



GitHub: https://github.com/DevkarSakshi



Project: Solvix – Complaint Management System



