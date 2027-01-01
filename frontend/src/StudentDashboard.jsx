
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  BookOpen,
  Clock,
  Trophy,
  PlayCircle,
  LogOut,
  ArrowRight,
  RefreshCw,
  Search,
  CheckCircle,
  TrendingUp,
} from "lucide-react";

import api from "./services/api";
import "./student-dashboard.css";

export default function StudentDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("learnova_user") || "null");
    } catch {
      return null;
    }
  });

  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("learnova_token") || !user) {
      navigate("/login", { replace: true });
      return;
    }

    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/enrollments/my");

      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.content || [];

      setEnrollments(data.filter(
        (enrollment) => enrollment.status !== "CANCELLED"
      ));
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("learnova_token");
        localStorage.removeItem("learnova_user");
        navigate("/login", { replace: true });
        return;
      }

      setError(
        err.response?.data?.message ||
        "Unable to load your courses. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("learnova_token");
    localStorage.removeItem("learnova_user");
    navigate("/login", { replace: true });
  };

  const activeCourses = enrollments.filter(
    (item) => item.status === "ACTIVE"
  );

  const completedCourses = enrollments.filter(
    (item) => item.status === "COMPLETED"
  );

  const averageProgress = enrollments.length
    ? Math.round(
        enrollments.reduce(
          (total, item) => total + (item.progressPercentage || 0),
          0
        ) / enrollments.length
      )
    : 0;

  const firstName = user?.fullName?.split(" ")[0] || "Student";

  const formatDate = (date) => {
    if (!date) return "Recently enrolled";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (!user) {
    return null;
  }

  return (
    <div className="student-dashboard">
      <aside className="student-sidebar">
        <Link to="/" className="student-brand">
          <span className="student-brand-icon">
            <GraduationCap size={25} />
          </span>
          learnova<span>.</span>
        </Link>

        <div className="sidebar-label">LEARNING SPACE</div>

        <nav className="student-nav">
          <a href="#overview" className="student-nav-link active">
            <TrendingUp size={19} />
            Overview
          </a>

          <a href="#my-courses" className="student-nav-link">
            <BookOpen size={19} />
            My Courses
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>
            <div className="sidebar-user-info">
              <strong>{user.fullName}</strong>
              <small>Student</small>
            </div>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </aside>

      <main className="student-main">
        <header className="student-topbar">
          <div>
            <span className="dashboard-date">YOUR LEARNING SPACE</span>
            <h2>Student Dashboard</h2>
          </div>

          <div className="topbar-user">
            <span>{user.fullName}</span>
            <div className="user-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <section className="student-welcome" id="overview">
          <div>
            <span className="welcome-label">WELCOME BACK!</span>
            <h1>Hello, {firstName} <span>👋</span></h1>
            <p>
              Keep learning, keep growing. Your next achievement is waiting.
            </p>
          </div>

          <div className="welcome-decoration">
            <GraduationCap size={85} strokeWidth={1.2} />
          </div>
        </section>

        <section className="student-stats">
          <article className="student-stat-card">
            <div className="student-stat-icon purple">
              <BookOpen size={22} />
            </div>
            <div>
              <span>Enrolled Courses</span>
              <strong>{loading ? "—" : enrollments.length}</strong>
            </div>
          </article>

          <article className="student-stat-card">
            <div className="student-stat-icon orange">
              <PlayCircle size={22} />
            </div>
            <div>
              <span>Active Courses</span>
              <strong>{loading ? "—" : activeCourses.length}</strong>
            </div>
          </article>

          <article className="student-stat-card">
            <div className="student-stat-icon green">
              <Trophy size={22} />
            </div>
            <div>
              <span>Completed Courses</span>
              <strong>{loading ? "—" : completedCourses.length}</strong>
            </div>
          </article>

          <article className="student-stat-card">
            <div className="student-stat-icon pink">
              <TrendingUp size={22} />
            </div>
            <div>
              <span>Average Progress</span>
              <strong>{loading ? "—" : `${averageProgress}%`}</strong>
            </div>
          </article>
        </section>

        <section className="student-courses-section" id="my-courses">
          <div className="student-section-heading">
            <div>
              <span className="dashboard-date">YOUR LEARNING JOURNEY</span>
              <h2>My Courses</h2>
              <p>Continue where you left off and achieve your goals.</p>
            </div>

            <button
              className="refresh-button"
              onClick={fetchEnrollments}
              disabled={loading}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="dashboard-message">
              <RefreshCw className="loading-icon" size={28} />
              <p>Loading your courses...</p>
            </div>
          ) : error ? (
            <div className="dashboard-message error-message">
              <p>{error}</p>
              <button onClick={fetchEnrollments}>Try again</button>
            </div>
          ) : enrollments.length === 0 ? (
            <div className="empty-courses">
              <div className="empty-course-icon">
                <Search size={32} />
              </div>
              <h3>Your learning journey starts here!</h3>
              <p>
                You haven't enrolled in any courses yet.
                Explore our courses and start learning today.
              </p>
              <Link to="/#courses" className="explore-button">
                Explore Courses <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="enrolled-course-grid">
              {enrollments.map((enrollment) => {
                const progress = Math.min(
                  100,
                  Math.max(0, enrollment.progressPercentage || 0)
                );

                const completed = enrollment.status === "COMPLETED";

                return (
                  <article
                    className="enrolled-course-card"
                    key={enrollment.id}
                  >
                    <div className="enrolled-course-cover">
                      {enrollment.courseThumbnail ? (
                        <img
                          src={enrollment.courseThumbnail}
                          alt={enrollment.courseTitle}
                        />
                      ) : (
                        <div className="course-placeholder">
                          <GraduationCap size={55} />
                        </div>
                      )}

                      <span className={`enrollment-badge ${completed ? "completed" : "active"}`}>
                        {completed ? (
                          <><CheckCircle size={13} /> Completed</>
                        ) : (
                          <><PlayCircle size={13} /> In Progress</>
                        )}
                      </span>
                    </div>

                    <div className="enrolled-course-content">
                      <span className="course-enrollment-date">
                        ENROLLED {formatDate(enrollment.enrolledAt)}
                      </span>

                      <h3>{enrollment.courseTitle}</h3>

                      <p className="course-instructor">
                        Instructor: {enrollment.instructorName || "Learnova Instructor"}
                      </p>

                      <div className="course-progress-heading">
                        <span>Course Progress</span>
                        <strong>{progress}%</strong>
                      </div>

                      <div className="course-progress-track">
                        <div
                          className="course-progress-fill"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <div className="course-card-footer">
                        <span>
                          {completed ? (
                            <><Trophy size={15} /> Course completed</>
                          ) : (
                            <><Clock size={15} /> Keep learning</>
                          )}
                        </span>

                        <Link
                          to={`/courses/${enrollment.courseId}`}
                          className="continue-button"
                        >
                          {completed ? "Review Course" : "Continue"}
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <footer className="student-footer">
          <span>© {new Date().getFullYear()} Learnova. All rights reserved.</span>
          <span>Keep learning. Keep growing. ✨</span>
        </footer>
      </main>
    </div>
  );
}
