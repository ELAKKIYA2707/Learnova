
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Circle,
  PlayCircle,
  Clock,
  FileText,
  Download,
  LoaderCircle,
  BookOpen
} from "lucide-react";

import api from "./services/api";
import "./lesson-viewer.css";

export default function LessonViewer() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [allLessons, setAllLessons] = useState([]);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [progress, setProgress] = useState({});
  const [completed, setCompleted] = useState(false);
  const [percentage, setPercentage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadLearningContent() {
      try {
        setLoading(true);
        setError("");

        const [courseRes, moduleRes, enrollmentRes] =
          await Promise.all([
            api.get(`/courses/${courseId}`),
            api.get(`/courses/${courseId}/modules`),
            api.get("/enrollments/my")
          ]);

        const moduleData = Array.isArray(moduleRes.data)
          ? moduleRes.data
          : moduleRes.data?.content || [];

        const enrollments = Array.isArray(enrollmentRes.data)
          ? enrollmentRes.data
          : enrollmentRes.data?.content || [];

        const enrollment = enrollments.find(
          item => Number(item.courseId) === Number(courseId)
        );

        if (!enrollment) {
          throw new Error("You are not enrolled in this course.");
        }

        const lessonResults = await Promise.all(
          moduleData.map(module =>
            api.get(`/modules/${module.id}/lessons`)
          )
        );

        const lessons = lessonResults.flatMap((response, index) => {
          const data = Array.isArray(response.data)
            ? response.data
            : response.data?.content || [];

          return data.map(lesson => ({
            ...lesson,
            moduleTitle: moduleData[index].title
          }));
        });

        lessons.sort((a, b) =>
          (a.lessonOrder || 0) - (b.lessonOrder || 0)
        );

        const progressRes = await api.get(
          `/enrollments/${enrollment.id}/progress`
        );

        const progressMap = {};

        progressRes.data.forEach(item => {
          progressMap[item.lessonId] = item;
        });

        if (!active) return;

        setCourse(courseRes.data);
        setModules(moduleData);
        setAllLessons(lessons);
        setProgress(progressMap);
        setPercentage(enrollment.progressPercentage || 0);

        const selected = lessons.find(
          item => Number(item.id) === Number(lessonId)
        );

        if (!selected) {
          throw new Error("Lesson not found in this course.");
        }

        setCurrentLesson(selected);
        setCompleted(progressMap[selected.id]?.completed === true);

      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
            err.message ||
            "Unable to load lesson."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadLearningContent();

    return () => {
      active = false;
    };
  }, [courseId, lessonId]);

  const currentIndex = allLessons.findIndex(
    item => Number(item.id) === Number(lessonId)
  );

  const previousLesson = allLessons[currentIndex - 1];
  const nextLesson = allLessons[currentIndex + 1];

  const completeLesson = async () => {
    try {
      setCompleting(true);

      const response = await api.post(
        `/lessons/${lessonId}/complete`
      );

      setCompleted(true);

      setProgress(previous => ({
        ...previous,
        [lessonId]: response.data
      }));

      setPercentage(response.data.courseProgressPercentage || 0);

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to complete lesson."
      );
    } finally {
      setCompleting(false);
    }
  };

  const goToLesson = (lesson) => {
    navigate(`/courses/${courseId}/lessons/${lesson.id}`);
  };

  if (loading) {
    return (
      <div className="viewer-message">
        <LoaderCircle className="viewer-spinner" size={35} />
        <p>Loading your lesson...</p>
      </div>
    );
  }

  if (error || !currentLesson) {
    return (
      <div className="viewer-message">
        <h2>Unable to open lesson</h2>
        <p>{error}</p>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    );
  }

  const getEmbedUrl = (url) => {
    if (!url) return "";

    try {
      const parsed = new URL(url);
      const host = parsed.hostname.replace(/^www\./, "");

      if (host === "youtu.be") {
        return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
      }

      if (host === "youtube.com" || host === "m.youtube.com") {
        if (parsed.pathname === "/watch") {
          return `https://www.youtube.com/embed/${parsed.searchParams.get("v")}`;
        }

        if (parsed.pathname.startsWith("/embed/")) return url;

        if (parsed.pathname.startsWith("/shorts/")) {
          return `https://www.youtube.com/embed/${parsed.pathname.split("/")[2]}`;
        }
      }

      if (host === "vimeo.com") {
        return `https://player.vimeo.com/video/${parsed.pathname.split("/").filter(Boolean)[0]}`;
      }

      return "";
    } catch {
      return "";
    }
  };

  const embedUrl = getEmbedUrl(currentLesson.videoUrl);

  return (
    <div className="lesson-viewer">

      <header className="viewer-header">
        <Link to="/dashboard" className="viewer-brand">
          <GraduationCap size={27} />
          learnova<span>.</span>
        </Link>

        <Link
          to={`/courses/${courseId}/learn`}
          className="viewer-back"
        >
          <ArrowLeft size={17} />
          Course Content
        </Link>
      </header>

      <main className="viewer-layout">

        <section className="viewer-main">

          <div className="viewer-breadcrumb">
            {course?.title} / {currentLesson.moduleTitle}
          </div>

          <div className="viewer-video">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={currentLesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : currentLesson.videoUrl ? (
              <video controls controlsList="nodownload">
                <source src={currentLesson.videoUrl} />
                Your browser does not support video playback.
              </video>
            ) : (
              <div className="viewer-no-video">
                <PlayCircle size={65} />
                <h3>Lesson Content</h3>
                <p>No video has been added to this lesson.</p>
              </div>
            )}
          </div>

          <div className="viewer-lesson-heading">
            <span className="viewer-kicker">NOW LEARNING</span>

            <h1>{currentLesson.title}</h1>

            <div className="viewer-meta">
              <span>
                <Clock size={16} />
                {currentLesson.durationMinutes || 0} minutes
              </span>

              <span>
                <BookOpen size={16} />
                {currentLesson.moduleTitle}
              </span>
            </div>
          </div>

          <section className="viewer-description">
            <h2>About this lesson</h2>
            <p>
              {currentLesson.description ||
                "Start learning and explore this lesson."}
            </p>
          </section>

          {currentLesson.resourceUrl && (
            <a
              href={currentLesson.resourceUrl}
              target="_blank"
              rel="noreferrer"
              className="viewer-resource"
            >
              <FileText size={20} />
              <span>
                <strong>Learning Resources</strong>
                <small>Open lesson materials</small>
              </span>
              <Download size={19} />
            </a>
          )}

          <div className="viewer-completion">
            <div>
              <h3>
                {completed
                  ? "Lesson Completed!"
                  : "Finish this lesson"}
              </h3>

              <p>
                {completed
                  ? "Your learning progress has been updated."
                  : "Mark this lesson as complete when you finish."}
              </p>
            </div>

            <button
              onClick={completeLesson}
              disabled={completed || completing}
              className={completed ? "viewer-done" : "viewer-complete"}
            >
              {completing ? (
                <LoaderCircle size={18} className="viewer-spinner" />
              ) : completed ? (
                <CheckCircle size={18} />
              ) : (
                <Circle size={18} />
              )}

              {completed ? "Completed" : "Mark Complete"}
            </button>
          </div>

          <div className="viewer-navigation">
            <button
              disabled={!previousLesson}
              onClick={() => goToLesson(previousLesson)}
            >
              <ArrowLeft size={17} />
              Previous Lesson
            </button>

            <button
              disabled={!nextLesson}
              onClick={() => goToLesson(nextLesson)}
            >
              Next Lesson
              <ArrowRight size={17} />
            </button>
          </div>

        </section>

        <aside className="viewer-sidebar">

          <div className="viewer-progress-card">
            <span className="viewer-kicker">YOUR PROGRESS</span>

            <h2>{percentage}%</h2>

            <div className="viewer-progress-track">
              <div
                style={{ width: `${percentage}%` }}
              />
            </div>

            <small>Course completion</small>
          </div>

          <div className="viewer-contents">
            <h3>Course Lessons</h3>

            {modules.map(module => {
              const moduleLessons = allLessons.filter(
                lesson => Number(lesson.moduleId) === Number(module.id)
              );

              return (
                <div key={module.id}>
                  <h4>{module.title}</h4>

                  {moduleLessons.map(lesson => {
                    const isCurrent =
                      Number(lesson.id) === Number(lessonId);

                    const isCompleted =
                      progress[lesson.id]?.completed === true;

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => goToLesson(lesson)}
                        className={`viewer-lesson-item ${
                          isCurrent ? "active" : ""
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle size={17} />
                        ) : (
                          <PlayCircle size={17} />
                        )}

                        <span>{lesson.title}</span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

        </aside>

      </main>
    </div>
  );
}
