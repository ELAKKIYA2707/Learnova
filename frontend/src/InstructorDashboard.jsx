
import { useEffect, useState } from "react";
import {
  BookOpen, Plus, GraduationCap, Layers, Video,
  Trash2, ChevronDown, ChevronUp, LogOut,
  Eye, X, RefreshCw, Pencil, Save
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "./services/api";
import "./instructor-dashboard.css";

const emptyCourse = {
  title: "", slug: "", description: "", thumbnailUrl: "",
  price: "0", level: "BEGINNER", status: "DRAFT", categoryId: ""
};

const emptyModule = {
  title: "", description: "", moduleOrder: 0
};

const emptyLesson = {
  title: "", description: "", videoUrl: "", resourceUrl: "",
  durationMinutes: 0, lessonOrder: 0, preview: false
};

export default function InstructorDashboard() {
  const navigate = useNavigate();

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("learnova_user") || "{}");
    } catch {
      return {};
    }
  });

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [modules, setModules] = useState({});
  const [lessons, setLessons] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [moduleForm, setModuleForm] = useState(null);
  const [lessonForm, setLessonForm] = useState(null);

  const [courseData, setCourseData] = useState(emptyCourse);
  const [moduleData, setModuleData] = useState(emptyModule);
  const [lessonData, setLessonData] = useState(emptyLesson);

  useEffect(() => {
    if (!user.userId || user.role !== "INSTRUCTOR") {
      navigate("/login", { replace: true });
      return;
    }
    loadDashboard();
  }, []);

  const showError = (err, fallback) => {
    setError(err.response?.data?.message || err.response?.data?.error || fallback);
    setMessage("");
  };

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      const [courseResponse, categoryResponse] = await Promise.all([
        api.get(`/courses/instructor/${user.userId}`),
        api.get("/categories")
      ]);

      setCourses(courseResponse.data);
      setCategories(categoryResponse.data);
    } catch (err) {
      showError(err, "Unable to load instructor dashboard.");
    } finally {
      setLoading(false);
    }
  };

  const loadModules = async (courseId) => {
    try {
      const response = await api.get(`/courses/${courseId}/modules`);
      const moduleList = response.data;

      setModules(prev => ({ ...prev, [courseId]: moduleList }));

      const lessonResults = await Promise.all(
        moduleList.map(async (module) => {
          const result = await api.get(`/modules/${module.id}/lessons`);
          return [module.id, result.data];
        })
      );

      setLessons(prev => ({
        ...prev,
        ...Object.fromEntries(lessonResults)
      }));
    } catch (err) {
      showError(err, "Could not load course content.");
    }
  };

  const toggleCourse = async (courseId) => {
    if (expanded === courseId) {
      setExpanded(null);
      return;
    }

    setExpanded(courseId);
    await loadModules(courseId);
  };

  // COURSE CREATE / EDIT

  const openCreateCourse = () => {
    setEditingCourse(null);
    setCourseData(emptyCourse);
    setShowCourseForm(true);
    setError("");
  };

  const openEditCourse = (course) => {
    setEditingCourse(course.id);

    setCourseData({
      title: course.title || "",
      slug: course.slug || "",
      description: course.description || "",
      thumbnailUrl: course.thumbnailUrl || "",
      price: String(course.price ?? 0),
      level: course.level || "BEGINNER",
      status: course.status || "DRAFT",
      categoryId: String(course.categoryId ?? "")
    });

    setShowCourseForm(true);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveCourse = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const payload = {
        ...courseData,
        price: Number(courseData.price),
        categoryId: Number(courseData.categoryId)
      };

      if (editingCourse) {
        await api.put(`/courses/${editingCourse}`, payload);
        setMessage("Course updated successfully!");
      } else {
        await api.post("/courses", payload);
        setMessage("Course created successfully!");
      }

      setShowCourseForm(false);
      setEditingCourse(null);
      setCourseData(emptyCourse);
      await loadDashboard();
    } catch (err) {
      showError(err, "Could not save course.");
    } finally {
      setSaving(false);
    }
  };

  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course and its content?")) return;

    try {
      await api.delete(`/courses/${id}`);
      setCourses(prev => prev.filter(course => course.id !== id));
      setModules(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setExpanded(null);
      setMessage("Course deleted successfully.");
      setError("");
    } catch (err) {
      showError(err, "Could not delete course.");
    }
  };

  // MODULE CREATE / EDIT

  const openCreateModule = (courseId) => {
    setModuleData({
      ...emptyModule,
      moduleOrder: (modules[courseId] || []).length
    });
    setModuleForm({ courseId, moduleId: null });
    setError("");
  };

  const openEditModule = (courseId, module) => {
    setModuleData({
      title: module.title || "",
      description: module.description || "",
      moduleOrder: module.moduleOrder ?? 0
    });

    setModuleForm({ courseId, moduleId: module.id });
    setError("");
  };

  const saveModule = async (e) => {
    e.preventDefault();
    if (!moduleForm) return;

    setSaving(true);
    setError("");

    try {
      const payload = {
        ...moduleData,
        moduleOrder: Number(moduleData.moduleOrder)
      };

      if (moduleForm.moduleId) {
        await api.put(
          `/courses/${moduleForm.courseId}/modules/${moduleForm.moduleId}`,
          payload
        );
        setMessage("Module updated successfully!");
      } else {
        await api.post(
          `/courses/${moduleForm.courseId}/modules`,
          payload
        );
        setMessage("Module added successfully!");
      }

      const courseId = moduleForm.courseId;
      setModuleForm(null);
      setModuleData(emptyModule);
      await loadModules(courseId);
    } catch (err) {
      showError(err, "Could not save module.");
    } finally {
      setSaving(false);
    }
  };

  const deleteModule = async (courseId, moduleId) => {
    if (!window.confirm("Delete this module and its lessons?")) return;

    try {
      await api.delete(`/courses/${courseId}/modules/${moduleId}`);

      setLessons(prev => {
        const next = { ...prev };
        delete next[moduleId];
        return next;
      });

      await loadModules(courseId);
      setMessage("Module deleted successfully.");
      setError("");
    } catch (err) {
      showError(err, "Could not delete module.");
    }
  };

  // LESSON CREATE / EDIT

  const openCreateLesson = (moduleId) => {
    setLessonData({
      ...emptyLesson,
      lessonOrder: (lessons[moduleId] || []).length
    });

    setLessonForm({ moduleId, lessonId: null });
    setError("");
  };

  const openEditLesson = (moduleId, lesson) => {
    setLessonData({
      title: lesson.title || "",
      description: lesson.description || "",
      videoUrl: lesson.videoUrl || "",
      resourceUrl: lesson.resourceUrl || "",
      durationMinutes: lesson.durationMinutes ?? 0,
      lessonOrder: lesson.lessonOrder ?? 0,
      preview: Boolean(lesson.preview)
    });

    setLessonForm({ moduleId, lessonId: lesson.id });
    setError("");
  };

  const saveLesson = async (e) => {
    e.preventDefault();
    if (!lessonForm) return;

    setSaving(true);
    setError("");

    try {
      const payload = {
        ...lessonData,
        durationMinutes: Number(lessonData.durationMinutes),
        lessonOrder: Number(lessonData.lessonOrder),
        preview: Boolean(lessonData.preview)
      };

      if (lessonForm.lessonId) {
        await api.put(
          `/modules/${lessonForm.moduleId}/lessons/${lessonForm.lessonId}`,
          payload
        );
        setMessage("Lesson updated successfully!");
      } else {
        await api.post(
          `/modules/${lessonForm.moduleId}/lessons`,
          payload
        );
        setMessage("Lesson added successfully!");
      }

      const moduleId = lessonForm.moduleId;
      setLessonForm(null);
      setLessonData(emptyLesson);

      const response = await api.get(`/modules/${moduleId}/lessons`);
      setLessons(prev => ({ ...prev, [moduleId]: response.data }));
    } catch (err) {
      showError(err, "Could not save lesson.");
    } finally {
      setSaving(false);
    }
  };

  const deleteLesson = async (moduleId, lessonId) => {
    if (!window.confirm("Delete this lesson?")) return;

    try {
      await api.delete(`/modules/${moduleId}/lessons/${lessonId}`);

      const response = await api.get(`/modules/${moduleId}/lessons`);
      setLessons(prev => ({ ...prev, [moduleId]: response.data }));

      setMessage("Lesson deleted successfully.");
      setError("");
    } catch (err) {
      showError(err, "Could not delete lesson.");
    }
  };

  const logout = () => {
    localStorage.removeItem("learnova_token");
    localStorage.removeItem("learnova_user");
    navigate("/login");
  };

  const totalModules = Object.values(modules).reduce(
    (total, items) => total + items.length, 0
  );

  const totalLessons = Object.values(lessons).reduce(
    (total, items) => total + items.length, 0
  );

  return (
    <div className="instructor-page">
      <header className="instructor-topbar">
        <a href="/" className="instructor-brand">
          <span><GraduationCap size={23} /></span>
          learnova<span className="brand-dot">.</span>
        </a>

        <div className="instructor-user">
          <div className="instructor-avatar">
            {(user.fullName || "I").charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{user.fullName || "Instructor"}</strong>
            <small>Instructor</small>
          </div>
          <button className="logout-button" onClick={logout}>
            <LogOut size={17} /> Logout
          </button>
        </div>
      </header>

      <main className="instructor-main">
        <section className="instructor-welcome">
          <div>
            <span className="instructor-kicker">INSTRUCTOR WORKSPACE</span>
            <h1>Teach what you love.</h1>
            <p>Create courses, organize lessons and help students grow.</p>
          </div>

          <button className="instructor-primary" onClick={openCreateCourse}>
            <Plus size={18} /> Create course
          </button>
        </section>

        <section className="instructor-stats">
          <div className="instructor-stat">
            <span><BookOpen /></span>
            <div>
              <strong>{courses.length}</strong>
              <small>Total courses</small>
            </div>
          </div>

          <div className="instructor-stat">
            <span><Layers /></span>
            <div>
              <strong>{totalModules}</strong>
              <small>Loaded modules</small>
            </div>
          </div>

          <div className="instructor-stat">
            <span><Video /></span>
            <div>
              <strong>{totalLessons}</strong>
              <small>Loaded lessons</small>
            </div>
          </div>
        </section>

        {error && (
          <div className="instructor-alert error-alert">
            {error}
            <button onClick={() => setError("")}><X size={16} /></button>
          </div>
        )}

        {message && (
          <div className="instructor-alert success-alert">
            {message}
            <button onClick={() => setMessage("")}><X size={16} /></button>
          </div>
        )}

        {showCourseForm && (
          <section className="instructor-form-card">
            <div className="instructor-form-heading">
              <div>
                <span className="instructor-kicker">
                  {editingCourse ? "EDIT COURSE" : "NEW COURSE"}
                </span>
                <h2>{editingCourse ? "Update course" : "Create a course"}</h2>
              </div>
              <button
                className="icon-button"
                onClick={() => {
                  setShowCourseForm(false);
                  setEditingCourse(null);
                  setCourseData(emptyCourse);
                }}
              >
                <X />
              </button>
            </div>

            <form onSubmit={saveCourse} className="instructor-form">
              <label>
                Course title
                <input
                  required maxLength="200"
                  value={courseData.title}
                  onChange={e => {
                    const title = e.target.value;
                    setCourseData(p => ({
                      ...p,
                      title,
                      slug: editingCourse
                        ? p.slug
                        : title.toLowerCase().trim()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/^-|-$/g, "")
                    }));
                  }}
                  placeholder="e.g. Complete React Development"
                />
              </label>

              <label>
                Course slug
                <input
                  required maxLength="220"
                  value={courseData.slug}
                  onChange={e => setCourseData(p => ({
                    ...p, slug: e.target.value
                  }))}
                  placeholder="complete-react-development"
                />
              </label>

              <label className="full-field">
                Description
                <textarea
                  maxLength="2000"
                  value={courseData.description}
                  onChange={e => setCourseData(p => ({
                    ...p, description: e.target.value
                  }))}
                  placeholder="What will students learn?"
                />
              </label>

              <label className="full-field">
                Thumbnail image URL
                <input
                  maxLength="500"
                  value={courseData.thumbnailUrl}
                  onChange={e => setCourseData(p => ({
                    ...p, thumbnailUrl: e.target.value
                  }))}
                  placeholder="https://example.com/course-image.jpg"
                />
              </label>

              <label>
                Category
                <select
                  required
                  value={courseData.categoryId}
                  onChange={e => setCourseData(p => ({
                    ...p, categoryId: e.target.value
                  }))}
                >
                  <option value="">Choose category</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </label>

              <label>
                Price (₹)
                <input
                  type="number" min="0" step="0.01" required
                  value={courseData.price}
                  onChange={e => setCourseData(p => ({
                    ...p, price: e.target.value
                  }))}
                />
              </label>

              <label>
                Level
                <select
                  value={courseData.level}
                  onChange={e => setCourseData(p => ({
                    ...p, level: e.target.value
                  }))}
                >
                  <option value="BEGINNER">Beginner</option>
                  <option value="INTERMEDIATE">Intermediate</option>
                  <option value="ADVANCED">Advanced</option>
                </select>
              </label>

              <label>
                Publishing status
                <select
                  value={courseData.status}
                  onChange={e => setCourseData(p => ({
                    ...p, status: e.target.value
                  }))}
                >
                  <option value="DRAFT">Save as draft</option>
                  <option value="PUBLISHED">Publish course</option>
                </select>
              </label>

              <div className="full-field form-actions">
                <button
                  type="button"
                  className="instructor-secondary"
                  onClick={() => {
                    setShowCourseForm(false);
                    setEditingCourse(null);
                    setCourseData(emptyCourse);
                  }}
                >
                  Cancel
                </button>

                <button className="instructor-primary" disabled={saving}>
                  <Save size={17} />
                  {saving ? "Saving..." : editingCourse ? "Update course" : "Create course"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="instructor-course-section">
          <div className="instructor-section-heading">
            <div>
              <span className="instructor-kicker">YOUR CONTENT</span>
              <h2>My courses</h2>
            </div>

            <button className="refresh-button" onClick={loadDashboard}>
              <RefreshCw size={16} /> Refresh
            </button>
          </div>

          {loading ? (
            <p className="instructor-empty">Loading your courses...</p>
          ) : courses.length === 0 ? (
            <div className="instructor-empty">
              <BookOpen size={38} />
              <h3>No courses yet</h3>
              <p>Create your first course to start teaching on Learnova.</p>
              <button className="instructor-primary" onClick={openCreateCourse}>
                <Plus size={17} /> Create your first course
              </button>
            </div>
          ) : (
            <div className="instructor-course-list">
              {courses.map(course => (
                <article className="instructor-course-card" key={course.id}>
                  <div className="instructor-course-row">
                    <div className="course-thumbnail">
                      {course.thumbnailUrl ? (
                        <img src={course.thumbnailUrl} alt="" />
                      ) : (
                        <GraduationCap size={30} />
                      )}
                    </div>

                    <div className="instructor-course-info">
                      <div className="course-meta">
                        <span className={`course-status ${course.status?.toLowerCase()}`}>
                          {course.status}
                        </span>
                        <span>{course.level}</span>
                      </div>

                      <h3>{course.title}</h3>
                      <p>{course.categoryName || "Course"} · ₹{course.price}</p>
                    </div>

                    <div className="course-actions">
                      <button
                        className="edit-button"
                        onClick={() => openEditCourse(course)}
                        title="Edit course"
                      >
                        <Pencil size={16} /> Edit
                      </button>

                      <button
                        className="manage-button"
                        onClick={() => toggleCourse(course.id)}
                      >
                        {expanded === course.id
                          ? <ChevronUp size={17} />
                          : <ChevronDown size={17} />}
                        {expanded === course.id ? "Close" : "Manage"}
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => deleteCourse(course.id)}
                        title="Delete course"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  {expanded === course.id && (
                    <div className="course-content-manager">
                      <div className="content-heading">
                        <div>
                          <h3><Layers size={18} /> Course modules</h3>
                          <p>Organize your course into learning sections.</p>
                        </div>

                        <button
                          className="instructor-primary small-primary"
                          onClick={() => openCreateModule(course.id)}
                        >
                          <Plus size={16} /> Add module
                        </button>
                      </div>

                      {moduleForm?.courseId === course.id && (
                        <form className="inline-content-form" onSubmit={saveModule}>
                          <h4>{moduleForm.moduleId ? "Edit module" : "New module"}</h4>

                          <input
                            required maxLength="200"
                            placeholder="Module title"
                            value={moduleData.title}
                            onChange={e => setModuleData(p => ({
                              ...p, title: e.target.value
                            }))}
                          />

                          <textarea
                            maxLength="1000"
                            placeholder="Module description"
                            value={moduleData.description}
                            onChange={e => setModuleData(p => ({
                              ...p, description: e.target.value
                            }))}
                          />

                          <label>
                            Order
                            <input
                              type="number" min="0" required
                              value={moduleData.moduleOrder}
                              onChange={e => setModuleData(p => ({
                                ...p, moduleOrder: e.target.value
                              }))}
                            />
                          </label>

                          <div className="form-actions">
                            <button
                              type="button"
                              className="instructor-secondary"
                              onClick={() => setModuleForm(null)}
                            >
                              Cancel
                            </button>
                            <button className="instructor-primary" disabled={saving}>
                              <Save size={15} />
                              {saving ? "Saving..." : "Save module"}
                            </button>
                          </div>
                        </form>
                      )}

                      {(modules[course.id] || []).map(module => (
                        <div className="module-manager" key={module.id}>
                          <div className="module-manager-heading">
                            <div>
                              <strong>
                                {module.moduleOrder + 1}. {module.title}
                              </strong>
                              <small>{module.description}</small>
                            </div>

                            <div className="module-actions">
                              <button
                                className="edit-button"
                                onClick={() => openEditModule(course.id, module)}
                              >
                                <Pencil size={14} /> Edit
                              </button>

                              <button
                                className="small-add-button"
                                onClick={() => openCreateLesson(module.id)}
                              >
                                <Plus size={15} /> Lesson
                              </button>

                              <button
                                className="delete-button"
                                onClick={() => deleteModule(course.id, module.id)}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>

                          {lessonForm?.moduleId === module.id && (
                            <form className="inline-content-form" onSubmit={saveLesson}>
                              <h4>{lessonForm.lessonId ? "Edit lesson" : "New lesson"}</h4>

                              <input
                                required maxLength="200"
                                placeholder="Lesson title"
                                value={lessonData.title}
                                onChange={e => setLessonData(p => ({
                                  ...p, title: e.target.value
                                }))}
                              />

                              <textarea
                                maxLength="2000"
                                placeholder="Lesson description"
                                value={lessonData.description}
                                onChange={e => setLessonData(p => ({
                                  ...p, description: e.target.value
                                }))}
                              />

                              <input
                                maxLength="1000"
                                placeholder="Video URL (YouTube or video link)"
                                value={lessonData.videoUrl}
                                onChange={e => setLessonData(p => ({
                                  ...p, videoUrl: e.target.value
                                }))}
                              />

                              <input
                                maxLength="1000"
                                placeholder="Resource URL (optional)"
                                value={lessonData.resourceUrl}
                                onChange={e => setLessonData(p => ({
                                  ...p, resourceUrl: e.target.value
                                }))}
                              />

                              <div className="form-grid-small">
                                <label>
                                  Duration (minutes)
                                  <input
                                    type="number" min="0" required
                                    value={lessonData.durationMinutes}
                                    onChange={e => setLessonData(p => ({
                                      ...p, durationMinutes: e.target.value
                                    }))}
                                  />
                                </label>

                                <label>
                                  Lesson order
                                  <input
                                    type="number" min="0" required
                                    value={lessonData.lessonOrder}
                                    onChange={e => setLessonData(p => ({
                                      ...p, lessonOrder: e.target.value
                                    }))}
                                  />
                                </label>
                              </div>

                              <label className="preview-toggle">
                                <input
                                  type="checkbox"
                                  checked={lessonData.preview}
                                  onChange={e => setLessonData(p => ({
                                    ...p, preview: e.target.checked
                                  }))}
                                />
                                Allow students to preview this lesson before enrolling
                              </label>

                              <div className="form-actions">
                                <button
                                  type="button"
                                  className="instructor-secondary"
                                  onClick={() => setLessonForm(null)}
                                >
                                  Cancel
                                </button>

                                <button className="instructor-primary" disabled={saving}>
                                  <Save size={15} />
                                  {saving ? "Saving..." : "Save lesson"}
                                </button>
                              </div>
                            </form>
                          )}

                          {(lessons[module.id] || []).map(lesson => (
                            <div className="lesson-manager-row" key={lesson.id}>
                              <Video size={17} />

                              <div>
                                <strong>
                                  {lesson.lessonOrder + 1}. {lesson.title}
                                </strong>
                                <small>
                                  {lesson.durationMinutes} min
                                  {lesson.preview ? " · Preview enabled" : ""}
                                </small>
                              </div>

                              {lesson.videoUrl && (
                                <a
                                  href={lesson.videoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  title="View video link"
                                >
                                  <Eye size={16} />
                                </a>
                              )}

                              <button
                                className="edit-button"
                                onClick={() => openEditLesson(module.id, lesson)}
                                title="Edit lesson"
                              >
                                <Pencil size={14} />
                              </button>

                              <button
                                className="delete-button"
                                onClick={() => deleteLesson(module.id, lesson.id)}
                                title="Delete lesson"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          ))}

                          {(lessons[module.id] || []).length === 0 && (
                            <p className="no-lessons">No lessons added yet.</p>
                          )}
                        </div>
                      ))}

                      {(modules[course.id] || []).length === 0 && (
                        <p className="no-lessons">
                          No modules yet. Add your first module.
                        </p>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
