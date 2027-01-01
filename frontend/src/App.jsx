
import {
  Routes,
  Route,
  useNavigate,
  Navigate,
  useLocation,
} from "react-router-dom";

import AuthPage from "./AuthPage";
import LandingPage from "./LandingPage";
import StudentDashboard from "./StudentDashboard";
import CourseLearningPage from "./CourseLearningPage";
import LessonViewer from "./LessonViewer";
import InstructorDashboard from "./InstructorDashboard";

function RequireAuth({ children, allowedRoles }) {
  const token = localStorage.getItem("learnova_token");
  const savedUser = localStorage.getItem("learnova_user");

  if (!token || !savedUser) {
    return <Navigate to="/login" replace />;
  }

  let user;

  try {
    user = JSON.parse(savedUser);
  } catch {
    localStorage.removeItem("learnova_token");
    localStorage.removeItem("learnova_user");
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function AdminDashboard() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Admin Dashboard</h1>
        <p>Welcome to Learnova administration.</p>
        <p>Platform management features will appear here.</p>
      </div>
    </div>
  );
}

function AppRoutes() {
  const navigate = useNavigate();

  const handleLoginSuccess = (user) => {
    if (user.role === "INSTRUCTOR") {
      navigate("/instructor/dashboard", { replace: true });
    } else if (user.role === "ADMIN") {
      navigate("/admin/dashboard", { replace: true });
    } else {
      navigate("/dashboard", { replace: true });
    }
  };

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route
        path="/login"
        element={<AuthPage mode="login" onSuccess={handleLoginSuccess} />}
      />

      <Route
        path="/register"
        element={<AuthPage mode="register" onSuccess={handleLoginSuccess} />}
      />

      <Route
        path="/dashboard"
        element={
          <RequireAuth allowedRoles={["STUDENT"]}>
            <StudentDashboard />
          </RequireAuth>
        }
      />

      <Route
        path="/courses/:courseId"
        element={
          <RequireAuth allowedRoles={["STUDENT"]}>
            <CourseLearningPage />
          </RequireAuth>
        }
      />

      <Route
        path="/courses/:courseId/lessons/:lessonId"
        element={
          <RequireAuth allowedRoles={["STUDENT"]}>
            <LessonViewer />
          </RequireAuth>
        }
      />

      <Route
        path="/instructor/dashboard"
        element={
          <RequireAuth allowedRoles={["INSTRUCTOR"]}>
            <InstructorDashboard />
          </RequireAuth>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <RequireAuth allowedRoles={["ADMIN"]}>
            <AdminDashboard />
          </RequireAuth>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return <AppRoutes />;
}
