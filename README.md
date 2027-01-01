# 🎓 Learnova – Online Learning Platform

**Learnova** is a web-based Learning Management System (LMS) designed to provide an interactive and organized online learning experience. It connects students, instructors, and administrators through a single platform where students can explore courses, enroll, and learn through structured modules and lessons.

The application is developed using **React, Java Spring Boot, Spring Security, JWT Authentication, and MySQL**.

---

## 📌 Project Overview

Learnova provides three main user roles:

- **Student:** Explore courses, enroll in courses, access modules and lessons, and track learning progress.
- **Instructor:** Create and manage courses, organize course modules, and add or manage lessons.
- **Admin:** Manage platform information through protected administrative backend APIs.

The project follows a frontend and backend architecture, with REST APIs connecting the React application to the Spring Boot server.

---

## ✨ Features

### 1. Landing Page
- Modern and responsive landing page.
- Introduction to the Learnova platform.
- Navigation to Login and Registration pages.
- Course-focused presentation.

### 2. User Authentication
- User registration and login.
- JWT-based authentication.
- Secure password handling.
- Role-based navigation.
- Protected routes for authenticated users.
- Automatic JWT attachment to API requests.

### 3. Student Dashboard
- Personalized student dashboard.
- Browse available courses.
- View course information.
- Enroll in courses.
- View enrolled courses.
- Access course learning pages.
- View course modules and lessons.
- Lesson completion and learning-progress functionality in the backend.

### 4. Instructor Dashboard
- Dedicated instructor dashboard.
- View instructor-created courses.
- Create new courses.
- Edit existing courses.
- Delete courses.
- Manage course information.
- View course modules and lessons.
- Manage educational content.

### 5. Course Management
Instructors can create and manage courses with details such as:
- Course title
- Course slug
- Description
- Thumbnail image URL
- Price
- Course level
- Course status
- Category

### 6. Course Module Management
- Create course modules.
- Edit module information.
- Delete modules.
- Organize modules within courses.
- Set module order.
- Add module descriptions.

### 7. Lesson Management
- Create lessons under course modules.
- Edit lesson details.
- Delete lessons.
- Add lesson descriptions.
- Add video URLs.
- Add resource URLs.
- Set lesson duration.
- Organize lesson order.
- Configure lesson preview availability.

### 8. Course Learning
- Dedicated course learning page.
- Display course modules.
- Display lessons within modules.
- Access individual lesson viewer pages.
- Backend support for lesson completion and course progress tracking.

### 9. Admin Backend
- Admin-protected API endpoints.
- Platform statistics endpoint.
- User listing endpoint.
- User information returned without exposing password fields.
- Role-based access protection using Spring Security.

**Note:** The dedicated Admin Dashboard frontend and complete runtime testing of admin endpoints are still planned.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Frontend Build Tool | Vite |
| Styling | CSS |
| UI Animations | Framer Motion |
| Icons | Lucide React |
| Routing | React Router DOM |
| API Communication | Axios |
| Backend | Java |
| Backend Framework | Spring Boot |
| Security | Spring Security |
| Authentication | JWT |
| ORM | Hibernate |
| Data Access | Spring Data JPA |
| Database | MySQL |
| Build Tool | Maven |
| Version Control | Git |
| Repository Hosting | GitHub |
| IDE | Visual Studio Code |

---

## 📂 Project Structure

```text
Learnova/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── AuthPage.jsx
│   │   ├── LandingPage.jsx
│   │   ├── StudentDashboard.jsx
│   │   ├── InstructorDashboard.jsx
│   │   ├── CourseLearningPage.jsx
│   │   ├── LessonViewer.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/learnova/
│   │       │       ├── config/
│   │       │       ├── controller/
│   │       │       ├── dto/
│   │       │       ├── entity/
│   │       │       ├── enums/
│   │       │       ├── exception/
│   │       │       ├── repository/
│   │       │       ├── security/
│   │       │       ├── service/
│   │       │       └── util/
│   │       │
│   │       └── resources/
│   │
│   └── pom.xml
│
├── screenshots/
│
└── README.md
```

---

## 📸 Application Screenshots

Screenshots of the Learnova application can be found in the `screenshots` folder.

| Page | Screenshot |
|---|---|
| Landing Page | `landing-page.png` |
| Login Page | `login-page.png` |
| Instructor Dashboard | `instructor-dashboard.png` |
| Course Creation | `course-creation.png` |
| Course Modules | `course-modules.png` |
| Modules and Lessons | `modules-lessons.png` |
| Lesson Management | `lessons.png` |
| Course Learning Page | `course-learning.png` |

### Screenshot Gallery

Add your actual PNG images to the `screenshots` folder and use the following Markdown to display them:

```markdown
![Landing Page](screenshots/landing-page.png)

![Login Page](screenshots/login-page.png)

![Course Creation](screenshots/course-creation.png)

![Course Modules](screenshots/course-modules.png)

![Modules and Lessons](screenshots/modules-lessons.png)

![Lesson Management](screenshots/lessons.png)
```

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following tools before running the application:

- Java JDK 25 (or the Java version configured in the project)
- Node.js
- npm
- MySQL Server
- Git
- Visual Studio Code

Verify installations:

```bash
java -version
node -v
npm -v
mysql --version
git --version
```

### 1. Clone the Repository

```bash
git clone https://github.com/ELAKKIYA2707/Learnova.git
```

Navigate to the project:

```bash
cd Learnova
```

### 2. Database Configuration

Start your MySQL server and create the database:

```sql
CREATE DATABASE learnova_db;
```

Open the backend configuration file:

```text
backend/src/main/resources/application.properties
```

Configure your MySQL connection details. A typical configuration is:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/learnova_db
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Use the property names and environment variables expected by your existing backend configuration. Never upload real passwords or JWT secrets to GitHub.

### 3. Run the Backend

Open a terminal:

```bash
cd backend
```

Run Spring Boot:

```bash
.\mvnw.cmd spring-boot:run
```

Backend server:

```text
http://localhost:8080
```

Health endpoint:

```text
http://localhost:8080/api/health
```

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend application:

```text
http://localhost:5173
```

---

## 🔗 API Overview

The backend provides REST APIs for authentication, courses, categories, modules, lessons, enrollments, and administration.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | User login |
| GET | `/api/categories` | Get all categories |
| POST | `/api/categories` | Create a category |
| GET | `/api/courses` | Get published courses |
| GET | `/api/courses/all` | Get all courses for admin management |
| POST | `/api/courses` | Create a course |
| PUT | `/api/courses/{courseId}` | Update a course |
| DELETE | `/api/courses/{courseId}` | Delete a course |
| GET | `/api/courses/{courseId}/modules` | Get course modules |
| POST | `/api/courses/{courseId}/modules` | Create a module |
| GET | `/api/modules/{moduleId}/lessons` | Get module lessons |
| POST | `/api/modules/{moduleId}/lessons` | Create a lesson |
| POST | `/api/enrollments/{courseId}` | Enroll in a course |
| GET | `/api/enrollments/my` | Get my enrollments |
| POST | `/api/lessons/{lessonId}/complete` | Mark lesson as completed |
| GET | `/api/admin/stats` | Get admin dashboard statistics |
| GET | `/api/admin/users` | Get users for admin management |

Protected endpoints require JWT authentication and appropriate user roles.

---

## 🔐 Security

Learnova uses Spring Security and JWT authentication to protect backend resources.

Security features include:

- JWT-based authentication.
- Password hashing using Spring Security password encoding.
- Role-based authorization.
- Protected student, instructor, and admin routes.
- Authorization headers automatically added through Axios interceptors.
- Backend validation of permissions.
- CORS configuration for frontend-backend communication.

Supported roles:

```text
STUDENT
INSTRUCTOR
ADMIN
```

---

## 🧪 Build and Verification

### Frontend Production Build

```bash
cd frontend
npm run build
```

### Backend Compilation

```bash
cd backend
.\mvnw.cmd clean compile
```

Both frontend production build and backend compilation have completed successfully during development.

---

## 🚀 Future Enhancements

Planned improvements for Learnova include:

- Complete Admin Dashboard interface.
- Admin user management interface.
- Complete end-to-end testing of admin features.
- Further student progress dashboard enhancements.
- Course ratings and reviews.
- Online payment integration.
- Course completion certificates.
- Notifications and announcements.
- Production deployment.
- Automated unit and integration testing.

---

## 👩‍💻 Author

**Elakkiya Arul**

GitHub: [ELAKKIYA2707](https://github.com/ELAKKIYA2707)

Project Repository: [Learnova – Online Learning Platform](https://github.com/ELAKKIYA2707/Learnova)

---

## 📄 License

This project is developed for educational and portfolio purposes.

---

**Learnova – Learn. Grow. Achieve. 🎓**
