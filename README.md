# DocBook - Doctor Appointment Booking System

A simple MERN Stack Doctor Appointment Booking System that allows patients to find doctors, book appointments, and manage their bookings. Doctors can view and manage appointments, while administrators can monitor appointment reports.

## Technologies Used

- **Frontend:** React.js, React Router, Context API, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT (Access and Refresh Tokens), bcrypt
- **API Testing:** Postman

## Features

### Patient
- Register and log in securely.
- View available doctors and their details.
- Book doctor appointments.
- View appointment history.
- Cancel or reschedule appointments.

### Doctor
- Log in using a doctor account.
- Create and manage a doctor profile.
- View patient appointment details.
- Mark appointments as completed.

### Admin
- Secure admin login.
- View monthly appointment reports.
- Monitor appointment statistics.

### Backend Features
- MVC folder structure.
- Password hashing using bcrypt.
- JWT authentication with access and refresh tokens.
- Role-Based Access Control (RBAC).
- Protected API routes.
- Mongoose models with validation and relationships.
- MongoDB aggregation pipeline for appointment reports.
- Database indexing.
- Centralized error handling.

## Project Structure

```text
DocBook/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env.example
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── api.js
│   └── package.json
│
├── evidence/
└── README.md
```

## Setup Instructions

### Requirements
- Node.js 18+
- MongoDB Community Server
- npm

### 1. Backend Setup

Open a terminal inside the `backend` folder.

```bash
npm install
```

Copy `.env.example` to `.env` and configure the following variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/docbook
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
CLIENT_URL=http://localhost:5173
```

Use two different long secret values.

Start the backend:

```bash
npm run dev
```

Health check:

`http://localhost:5000/api/health`

### 2. Frontend Setup

Open another terminal inside the `frontend` folder.

```bash
npm install
npm run dev
```

Open the Vite URL, usually:

`http://localhost:5173`

## Create Admin Account

Add the following variables to `backend/.env`:

```env
ADMIN_NAME=DocBook Admin
ADMIN_EMAIL=admin@docbook.com
ADMIN_PASSWORD=your_admin_password
```

Run the following command from the backend folder:

```bash
npm run create-admin
```

Remove the temporary admin variables after creating the account.

Public registration always creates a patient account.

## API Endpoints

Base URL: `http://localhost:5000/api`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a patient |
| POST | `/auth/login` | User login |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | User logout |
| GET | `/auth/me` | Get current user |
| GET | `/auth/patient-area` | Patient protected route |
| GET | `/auth/doctor-area` | Doctor protected route |
| GET | `/auth/admin-area` | Admin protected route |

### Doctors

| Method | Endpoint | Description |
|---|---|---|
| GET | `/doctors` | View available doctors |
| POST | `/doctors` | Create doctor profile |
| GET | `/doctors/me` | View logged-in doctor's profile |

### Appointments

| Method | Endpoint | Description |
|---|---|---|
| POST | `/appointments` | Book an appointment |
| GET | `/appointments/my-appointments` | View patient appointments |
| PATCH | `/appointments/:id/cancel` | Cancel an appointment |
| PATCH | `/appointments/:id/reschedule` | Reschedule an appointment |
| GET | `/appointments/doctor-appointments` | View doctor's appointments |
| PATCH | `/appointments/:id/complete` | Mark appointment as completed |
| GET | `/appointments/statistics` | View admin appointment statistics |

Protected routes require a Bearer access token in the Authorization header.

## Database Models

The project uses three main MongoDB collections:

- **User:** Stores patient, doctor and admin account details.
- **Doctor:** Stores doctor profiles and professional information, linked to User.
- **Appointment:** Stores appointment details, linked to Patient and Doctor.

## API Testing

The backend APIs were tested using Postman, including:

- Patient registration and login.
- JWT authentication and token refresh.
- Role-based access control.
- Doctor profile and listing.
- Appointment booking and cancellation.
- Appointment rescheduling and completion.
- Admin appointment statistics.

## Project Evidence

Screenshots demonstrating the functionality of DocBook are organized in the `evidence` folder.

## 01 - Authentication

### Login Page
![Login Page](evidence/01-Authentication/login-page.png)

### Register Page
![Register Page](evidence/01-Authentication/register-page.png)

## 02 - Patient

### Appointment Booking
![Appointment Booking](evidence/02-Patient/appointment-booking.png)

### Booking Success
![Booking Success](evidence/02-Patient/patient-booking-success.png)

### Patient Dashboard
![Patient Dashboard](evidence/02-Patient/patient-dashboard.png)

## 03 - Doctor

### Doctor Dashboard
![Doctor Dashboard](evidence/03-Doctor/doctor-dashboard.png)

## 04 - Admin

### Admin Appointment Report
![Admin Report](evidence/04-Admin/admin-appointment-report.png)
## 05 - Postman API Testing

Screenshots of API testing performed using Postman.

### Doctor Login
![Doctor Login](evidence/05-Postman/doctor-login.png)

### Appointment Booking
![Appointment Booking](evidence/05-Postman/03-appointment-booking.png)

### Appointment Rescheduling
![Appointment Rescheduling](evidence/05-Postman/appointment-rescheduling.png)

### Appointment Cancellation
![Appointment Cancellation](evidence/05-Postman/appointment-cancellation.png)

### Appointment Completion
![Appointment Completion](evidence/05-Postman/appointment-completion.png)

### Admin Login
![Admin Login](evidence/05-Postman/admin-login.png)

### Admin Monthly Report
![Admin Monthly Report](evidence/05-Postman/admin-monthly-report.png)

---

## 06 - Database

Screenshots of MongoDB collections and database indexes.

### Users Collection
![Users Collection](evidence/06-Database/users-collection.png)

### Doctors Collection
![Doctors Collection](evidence/06-Database/doctors-collection.png)

### Appointments Collection
![Appointments Collection](evidence/06-Database/appointments-collection.png)

### Users Collection Indexes
![Users Indexes](evidence/06-Database/users-indexes.png)
## Security Note

Passwords are hashed using bcrypt. JWT access and refresh tokens are used for authentication, with refresh tokens stored as hashes in the database.

For production deployment, refresh tokens should be handled using secure HTTP-only cookies with CSRF protection. This project uses a simplified token-storage approach for demonstration purposes.

---

**DocBook | MERN Stack College Project**
created by Sumit Bhati
2501060223
