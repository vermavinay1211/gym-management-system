# Gym Management System 🏋️

A full-stack Gym Management System built using React.js, Spring Boot, MySQL, and Tailwind CSS.

---

## 🚀 Features

### Authentication
- User Registration
- User Login
- Secure Password Encryption

### Dashboard
- Total Members
- Active Trainers
- Revenue Analytics
- Attendance Statistics

### Members Management
- Add Member
- Edit Member
- Delete Member
- Search Members
- Pagination

### Trainers Management
- Add Trainer
- Edit Trainer
- Delete Trainer
- Search Trainers
- Pagination

### Payments Management
- Add Payments
- Membership Plans
- Auto Expiry Date
- Active / Expired Status
- Revenue Calculation

### Attendance Management
- Mark Attendance
- Present / Absent Status
- Attendance Percentage

### Analytics
- Revenue Charts
- Membership Analytics
- Attendance Analytics

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios
- React Router DOM
- Recharts

### Backend
- Spring Boot
- Spring Security
- Spring Data JPA
- REST APIs

### Database
- MySQL

---

## 📂 Project Structure

```bash
gym-management-system/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── layouts/
│
├── gymbackend/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── entity/
│   └── config/
```

---

## ⚙️ Installation

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

### Backend Setup

```bash
cd gymbackend
.\mvnw spring-boot:run
```

Backend runs on:

```bash
http://localhost:8081
```

---

## 🗄️ MySQL Configuration

Update:

```bash
src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/gym_management_system
spring.datasource.username=root
spring.datasource.password=yourpassword
```

---

## 📊 API Endpoints

### Authentication
- POST `/api/auth/register`
- POST `/api/auth/login`

### Members
- GET `/api/members`
- POST `/api/members`
- PUT `/api/members/{id}`
- DELETE `/api/members/{id}`

### Trainers
- GET `/api/trainers`
- POST `/api/trainers`
- PUT `/api/trainers/{id}`
- DELETE `/api/trainers/{id}`

### Payments
- GET `/api/payments`
- POST `/api/payments`
- PUT `/api/payments/{id}`
- DELETE `/api/payments/{id}`

### Attendance
- GET `/api/attendance`
- POST `/api/attendance`
- PUT `/api/attendance/{id}`
- DELETE `/api/attendance/{id}`

---

## 👨‍💻 Author

Vinay Verma

---

## ⭐ Future Improvements

- JWT Authentication
- Role-Based Access
- Email Notifications
- Payment Gateway
- QR Attendance System
- Dark Mode
