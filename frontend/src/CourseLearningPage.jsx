
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  GraduationCap,
  BookOpen,
  PlayCircle,
  Clock,
  ChevronDown,
  ChevronRight,
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Circle,
  LoaderCircle,
} from "lucide-react";

import api from "./services/api";
import "./course-learning.css";

export default function CourseLearningPage() {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [lessons, setLessons] = useState({});
  const [expandedModule, setExpandedModule] = useState(null);
  const [progressByLesson, setProgressByLesson] = useState({});
  const [enrollment, setEnrollment] = useState(null);
  const [courseProgress, setCourseProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [completingLesson, setCompletingLesson] = useState(null);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  useEffect(() => {
    let active = true;

    const fetchCourse = async () => {
      setLoading(true);
      setError("");

      try {
        const courseResponse = await api.get(`/courses/${courseId}`);

        if (!active) return;

        setCourse(courseResponse.data);
      } catch (err) {
        console.error("Course details error:", err);

        if (active) {
          setError(
            err.response?.data?.message ||
              "Unable to load course details."
          );
          setLoading(false);
        }
        return;
      }

      try {
        const moduleResponse = await api.get(
          `/courses/${courseId}/modules`
        );

        if (!active) return;

        const moduleData = Array.isArray(moduleResponse.data)
          ? moduleResponse.data
          : moduleResponse.data?.content || [];

        setModules(moduleData);
      } catch (err) {
        console.error("Module loading error:", err);

        if (active) {
          setModules([]);
          setActionMessage(
            "Course details loaded, but modules could not be loaded."
          );
        }
      }

      try {
        const enrollmentResponse = await api.get("/enrollments/my");

        if (!active) return;

        const enrollmentData = Array.isArray(enrollmentResponse.data)
          ? enrollmentResponse.data
          : enrollmentResponse.data?.content || [];

        const currentEnrollment = enrollmentData.find(
          (item) => Number(item.courseId) === Number(courseId)
        );

        setEnrollment(currentEnrollment || null);

        if (currentEnrollment) {
          setCourseProgress(
            currentEnrollment.progressPercentage || 0
          );

          try {
            const progressResponse = await api.get(
              `/enrollments/${currentEnrollment.id}/progress`
            );

            if (!active) return;

            const progressData = Array.isArray(progressResponse.data)
              ? progressResponse.data
              : progressResponse.data?.content || [];

            const progressMap = {};

            progressData.forEach((item) => {
              progressMap[item.lessonId] = item;
            });

            setProgressByLesson(progressMap);
          } catch (progressError) {
            console.error("Progress loading error:", progressError);
          }
        }
      } catch (err) {
        console.error("Enrollment loading error:", err);
      }

      if (active) {
        setLoading(false);
      }
    };

    fetchCourse();

    return () => {
      active = false;
    };
  }, [courseId]);

  const loadLessons = async (moduleId) => {
    if (expandedModule === moduleId) {
      setExpandedModule(null);
      return;
    }

    setExpandedModule(moduleId);

    if (lessons[moduleId]) return;

    try {
      const response = await api.get(
        `/modules/${moduleId}/lessons`
      );

      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.content || [];

      setLessons((previous) => ({
        ...previous,
        [moduleId]: data,
      }));
    } catch (err) {
      console.error("Lesson loading error:", err);

      setLessons((previous) => ({
        ...previous,
        [moduleId]: [],
      }));

      setActionMessage(
        "Unable to load lessons. Please check your enrollment."
      );
    }
  };

  const completeLesson = async (lessonId) => {
    try {
      setCompletingLesson(lessonId);
      setActionMessage("");

      const response = await api.post(
        `/lessons/${lessonId}/complete`
      );

      const result = response.data;

      setProgressByLesson((previous) => ({
        ...previous,
        [lessonId]: result,
      }));

      setCourseProgress(
        result.courseProgressPercentage || 0
      );

      setActionMessage(
        Number(result.courseProgressPercentage) >= 100
          ? "Congratulations! You completed the entire course!"
          : "Lesson completed successfully!"
      );
    } catch (err) {
      console.error("Lesson completion error:", err);

      setActionMessage(
        err.response?.data?.message ||
          "Unable to complete this lesson. Please try again."
      );
    } finally {
      setCompletingLesson(null);
    }
  };

  const completedCount = Object.values(progressByLesson).filter(
    (item) => item.completed
  ).length;

  if (loading) {
    return (
      <div className="learning-message">
        <RefreshCw className="loading-icon" size={30} />
        <p>Loading your course...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="learning-message">
        <h2>Course unavailable</h2>
        <p>{error || "Unable to load this course."}</p>

        <Link to="/dashboard" className="learning-back-button">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="course-learning-page">
      <header className="learning-header">
        <Link to="/dashboard" className="learning-brand">
          <GraduationCap size={28} />
          learnova<span>.</span>
        </Link>

        <Link to="/dashboard" className="learning-back-link">
          <ArrowLeft size={17} />
          My Dashboard
        </Link>
      </header>

      <main className="learning-container">
        <section className="learning-course-hero">
          <span className="learning-kicker">
            YOUR LEARNING SPACE
          </span>

          <h1>{course.title || "Course Learning"}</h1>

          <p>
            {course.description ||
              "Explore your course modules and start learning."}
          </p>

          <div className="learning-course-meta">
            <span>
              <GraduationCap size={17} />
              {course.instructorName || "Learnova Instructor"}
            </span>

            <span>
              <BookOpen size={17} />
              {modules.length} Modules
            </span>

            <span>{course.level || "All Levels"}</span>
          </div>

          {enrollment && (
            <div className="course-progress-panel">
              <div className="course-progress-heading">
                <strong>Your Learning Progress</strong>
                <strong>{courseProgress}%</strong>
              </div>

              <div className="course-progress-track">
                <div
                  className="course-progress-fill"
                  style={{ width: `${courseProgress}%` }}
                />
              </div>

              <small>
                {completedCount} lessons completed
              </small>
            </div>
          )}
        </section>

        <section className="learning-content">
          <div className="learning-section-heading">
            <div>
              <span className="learning-kicker">
                COURSE CONTENT
              </span>

              <h2>Modules & Lessons</h2>

              <p>Choose a module to explore its lessons.</p>
            </div>

            <div className="module-count">
              <BookOpen size={19} />
              {modules.length} Modules
            </div>
          </div>

          {actionMessage && (
            <div className="lesson-action-message">
              {actionMessage}
            </div>
          )}

          {modules.length === 0 ? (
            <div className="learning-empty">
              <BookOpen size={42} />
              <h3>No modules available</h3>
              <p>Your instructor hasn't added modules yet.</p>
            </div>
          ) : (
            <div className="learning-module-list">
              {modules.map((module, index) => {
                const moduleId = module.id;
                const isExpanded = expandedModule === moduleId;
                const moduleLessons = lessons[moduleId];

                return (
                  <article
                    className="learning-module"
                    key={moduleId}
                  >
                    <button
                      className="learning-module-button"
                      onClick={() => loadLessons(moduleId)}
                    >
                      <span className="module-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="module-title-area">
                        <strong>
                          {module.title ||
                            module.name ||
                            `Module ${index + 1}`}
                        </strong>

                        <small>
                          {module.description || "Course module"}
                        </small>
                      </span>

                      <span className="module-chevron">
                        {isExpanded ? (
                          <ChevronDown size={22} />
                        ) : (
                          <ChevronRight size={22} />
                        )}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="learning-lessons">
                        {!moduleLessons ? (
                          <p className="lesson-loading">
                            Loading lessons...
                          </p>
                        ) : moduleLessons.length === 0 ? (
                          <p className="lesson-loading">
                            No lessons available in this module.
                          </p>
                        ) : (
                          moduleLessons.map((lesson, lessonIndex) => {
                            const progress = progressByLesson[lesson.id];
                            const isCompleted =
                              progress?.completed === true;

                            return (
                              <div
                                className="learning-lesson"
                                key={lesson.id}
                              >
                                <span className="lesson-icon">
                                  {isCompleted ? (
                                    <CheckCircle size={20} />
                                  ) : (
                                    <PlayCircle size={20} />
                                  )}
                                </span>

                                <div className="lesson-details">
                                  <strong>
                                    {lesson.title ||
                                      `Lesson ${lessonIndex + 1}`}
                                  </strong>

                                  <small>
                                    <Clock size={13} />
                                    {lesson.durationMinutes
                                      ? `${lesson.durationMinutes} minutes`
                                      : "Lesson"}
                                  </small>

                                  {lesson.description && (
                                    <small>{lesson.description}</small>
                                  )}
                                </div>

                                {lesson.preview && (
                                  <span className="preview-label">
                                    Preview
                                  </span>
                                )}

                                <Link
                                  className="lesson-video-link"
                                  to={`/courses/${courseId}/lessons/${lesson.id}`}
                                >
                                  <PlayCircle size={15} />
                                  Open Lesson
                                </Link>

                                {enrollment && (
                                  <button
                                    className={`lesson-complete-button ${
                                      isCompleted ? "completed" : ""
                                    }`}
                                    disabled={
                                      isCompleted ||
                                      completingLesson === lesson.id
                                    }
                                    onClick={() =>
                                      completeLesson(lesson.id)
                                    }
                                  >
                                    {completingLesson === lesson.id ? (
                                      <LoaderCircle
                                        size={15}
                                        className="loading-icon"
                                      />
                                    ) : isCompleted ? (
                                      <>
                                        <CheckCircle size={15} />
                                        Completed
                                      </>
                                    ) : (
                                      <>
                                        <Circle size={15} />
                                        Mark Complete
                                      </>
                                    )}
                                  </button>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
