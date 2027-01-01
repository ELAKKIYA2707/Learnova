
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "./services/api";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Check,
  Code2,
  GraduationCap,
  Menu,
  Palette,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
  Zap,
} from "lucide-react";

const categories = [
  { name: "Development", courses: "Explore courses", icon: Code2, color: "peach" },
  { name: "Design", courses: "Explore courses", icon: Palette, color: "purple" },
  { name: "Business", courses: "Explore courses", icon: Rocket, color: "orange" },
  { name: "Data Science", courses: "Explore courses", icon: Brain, color: "pink" },
];

const testimonials = [
  {
    quote:
      "Learnova completely changed how I approach learning. The courses are practical, engaging and easy to follow.",
    name: "Emily Johnson",
    role: "Frontend Developer",
    initials: "EJ",
  },
  {
    quote:
      "I went from knowing almost nothing about design to building a portfolio I'm genuinely proud of.",
    name: "Ryan Mitchell",
    role: "Product Designer",
    initials: "RM",
  },
  {
    quote:
      "The structured lessons helped me build real skills at my own pace. It's been an amazing experience.",
    name: "Olivia Davis",
    role: "Data Analyst",
    initials: "OD",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Learnova home">
        <span className="brand-mark">
          <GraduationCap size={24} />
        </span>
        <span>learnova<span className="brand-dot">.</span></span>
      </a>

      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#categories" onClick={() => setMenuOpen(false)}>Explore</a>
        <a href="#courses" onClick={() => setMenuOpen(false)}>Courses</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
      </nav>

      <div className="nav-actions">
        <Link className="login-link" to="/login">Log in</Link>
        <Link className="button button-small" to="/register">
          Get started <ArrowUpRight size={16} />
        </Link>
      </div>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-container" id="home">
      <div className="hero-content">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Sparkles size={15} />
          YOUR JOURNEY STARTS HERE
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Learn new skills.
          <br />
          <span>Shape your future.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          Unlock your potential with expert-led courses, practical projects
          and a learning experience designed around you.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <a href="#courses" className="button">
            Explore courses <ArrowRight size={18} />
          </a>
          <a href="#about" className="watch-link">
            <span className="play-circle">
              <Play size={15} fill="currentColor" />
            </span>
            Discover Learnova
          </a>
        </motion.div>

        <div className="hero-trust">
          <div className="avatar-stack">
            <span>J</span><span>M</span><span>A</span><span>S</span>
          </div>
          <div>
            <div className="trust-stars">★★★★★</div>
            <p>Join our growing learning community</p>
          </div>
        </div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.88, x: 25 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />

        <div className="hero-main-card">
          <div className="hero-card-top">
            <span className="live-indicator" /> LEARNING IN PROGRESS
            <span className="more-dots">•••</span>
          </div>

          <div className="hero-art">
            <div className="art-glow" />
            <div className="art-symbol">
              <BookOpen size={76} strokeWidth={1.2} />
            </div>
            <span className="floating-icon floating-code"><Code2 /></span>
            <span className="floating-icon floating-brain"><Brain /></span>
            <span className="floating-icon floating-star"><Sparkles /></span>
          </div>

          <div className="hero-card-info">
            <div>
              <span className="mini-label">YOUR NEXT CHAPTER</span>
              <h3>Big ideas start with learning.</h3>
            </div>
            <div className="progress-circle">85%</div>
          </div>

          <div className="progress-track"><span /></div>

          <div className="hero-card-bottom">
            <span>Keep your momentum going</span>
            <span>12 / 14 lessons</span>
          </div>
        </div>

        <motion.div
          className="floating-note note-top"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <span className="note-icon"><Zap size={19} /></span>
          <div>
            <strong>Learn at your pace</strong>
            <small>Your goals, your journey</small>
          </div>
        </motion.div>

        <motion.div
          className="floating-note note-bottom"
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 4.5, repeat: Infinity }}
        >
          <span className="note-icon note-purple">
            <ShieldCheck size={20} />
          </span>
          <div>
            <strong>Skills that matter</strong>
            <small>Build real-world confidence</small>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Stats() {
  const items = [
    { value: "10K+", label: "Active learners", icon: Users },
    { value: "250+", label: "Expert courses", icon: BookOpen },
    { value: "50+", label: "Expert instructors", icon: GraduationCap },
    { value: "95%", label: "Learner satisfaction", icon: Star },
  ];

  return (
    <section className="stats-section section-container">
      {items.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            className="stat-item"
            key={item.label}
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <span className="stat-icon"><Icon size={20} /></span>
            <div>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          </motion.div>
        );
      })}
    </section>
  );
}

function Categories() {
  return (
    <section className="section section-container" id="categories">
      <div className="section-heading">
        <div>
          <span className="section-kicker">EXPLORE YOUR INTERESTS</span>
          <h2>Find your <span>learning path.</span></h2>
          <p>Discover a world of possibilities across popular subjects.</p>
        </div>

        <a className="text-link" href="#courses">
          View all categories <ArrowRight size={17} />
        </a>
      </div>

      <div className="category-grid">
        {categories.map((category, index) => {
          const Icon = category.icon;

          return (
            <motion.a
              href="#courses"
              className="category-card"
              key={category.name}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -7 }}
            >
              <span className={`category-icon ${category.color}`}>
                <Icon size={25} />
              </span>

              <div>
                <h3>{category.name}</h3>
                <p>{category.courses}</p>
              </div>

              <ArrowUpRight className="category-arrow" size={20} />
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/courses");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.content || [];

        setCourses(
          data.filter((course) => course.status === "PUBLISHED")
        );
      } catch (err) {
        console.error("Failed to fetch courses:", err);
        setError("Unable to load courses. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const getCourseIcon = (categoryName = "") => {
    const category = categoryName.toLowerCase();

    if (category.includes("design")) return Palette;
    if (category.includes("data")) return Brain;
    if (category.includes("business")) return Rocket;

    return Code2;
  };

  const getCourseCover = (index) => {
    return ["course-one", "course-two", "course-three"][index % 3];
  };

  return (
    <section className="section courses-section" id="courses">
      <div className="section-container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">HANDPICKED FOR YOU</span>
            <h2>Popular <span>courses.</span></h2>
            <p>
              Learn from industry professionals and turn knowledge into action.
            </p>
          </div>

          <a className="text-link" href="#courses">
            Explore all courses <ArrowRight size={17} />
          </a>
        </div>

        {loading ? (
          <div className="dashboard-message">
            <p>Loading available courses...</p>
          </div>
        ) : error ? (
          <div className="dashboard-message error-message">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        ) : courses.length === 0 ? (
          <div className="dashboard-message">
            <h3>No courses available yet.</h3>
            <p>New courses will appear here soon.</p>
          </div>
        ) : (
          <div className="course-grid">
            {courses.map((course, index) => {
              const Icon = getCourseIcon(course.categoryName);

              return (
                <motion.article
                  className="course-card"
                  key={course.id}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ y: -8 }}
                >
                  <div className={`course-cover ${getCourseCover(index)}`}>
                    <span className="course-category">
                      {course.categoryName || "GENERAL"}
                    </span>

                    <div className="course-cover-art">
                      <Icon size={76} strokeWidth={1.1} />
                    </div>

                    <span className="cover-spark">
                      <Sparkles size={22} />
                    </span>
                  </div>

                  <div className="course-content">
                    <div className="course-rating">
                      <span>
                        <GraduationCap size={14} />
                        {course.level || "All Levels"}
                      </span>
                      <span>Learnova Course</span>
                    </div>

                    <h3>{course.title}</h3>

                    <p className="instructor-name">
                      By {course.instructorName || "Learnova Instructor"}
                    </p>

                    <div className="course-meta">
                      <span>
                        <BookOpen size={14} />
                        Online Course
                      </span>

                      <span>
                        <GraduationCap size={15} />
                        {course.level || "All Levels"}
                      </span>
                    </div>

                    <div className="course-footer">
                      <div>
                        <strong>
                          {Number(course.price) === 0
                            ? "Free"
                            : `₹${Number(course.price).toLocaleString("en-IN")}`}
                        </strong>
                      </div>

                      <Link
                        to={`/courses/${course.id}`}
                        aria-label={`Explore ${course.title}`}
                      >
                        <ArrowUpRight size={19} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section section-container about-section" id="about">
      <div className="about-visual">
        <div className="about-graphic">
          <div className="about-graphic-circle">
            <GraduationCap size={100} strokeWidth={1} />
          </div>

          <span className="about-bubble bubble-one"><Sparkles size={21} /></span>
          <span className="about-bubble bubble-two"><BookOpen size={22} /></span>
          <span className="about-bubble bubble-three"><Zap size={22} /></span>
        </div>

        <div className="about-caption">
          <strong>Every skill begins somewhere.</strong>
          <span>Make today that somewhere.</span>
        </div>
      </div>

      <div className="about-content">
        <span className="section-kicker">WHY LEARNOVA</span>
        <h2>Learning that moves <span>you forward.</span></h2>

        <p className="about-description">
          We believe education should be inspiring, accessible and practical.
          Learnova brings everything you need to grow your skills and reach
          your next milestone.
        </p>

        <div className="benefit-list">
          <div>
            <span><Check size={16} /></span>
            <p>
              <strong>Learn from experts</strong>
              <small>Practical knowledge from experienced instructors.</small>
            </p>
          </div>

          <div>
            <span><Check size={16} /></span>
            <p>
              <strong>Flexible learning</strong>
              <small>Study at your own pace, whenever it works for you.</small>
            </p>
          </div>

          <div>
            <span><Check size={16} /></span>
            <p>
              <strong>Build real skills</strong>
              <small>Put your knowledge into practice with projects.</small>
            </p>
          </div>
        </div>

        <Link to="/register" className="button">
          Start learning today <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section testimonial-section">
      <div className="section-container">
        <div className="section-heading centered-heading">
          <div>
            <span className="section-kicker">STUDENT STORIES</span>
            <h2>Real growth. <span>Real people.</span></h2>
            <p>Hear from learners who are taking their next steps.</p>
          </div>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <motion.article
              className="testimonial-card"
              key={item.name}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">“{item.quote}”</p>

              <div className="testimonial-person">
                <span className="person-avatar">{item.initials}</span>
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="section section-container" id="signup">
      <div className="cta-panel">
        <div className="cta-decoration decoration-one" />
        <div className="cta-decoration decoration-two" />

        <span className="section-kicker">YOUR FUTURE IS WAITING</span>
        <h2>Ready to make your<br />next move?</h2>
        <p>
          Take the first step today. Your next chapter starts with one course.
        </p>

        <Link to="/register" className="button cta-button">
          Join Learnova <ArrowRight size={18} />
        </Link>

        <span className="cta-note">
          <Check size={14} /> Start your learning journey today
        </span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="section-container footer-main">
        <div className="footer-brand">
          <a className="brand" href="#home">
            <span className="brand-mark">
              <GraduationCap size={24} />
            </span>
            <span>learnova<span className="brand-dot">.</span></span>
          </a>

          <p>
            Learn without limits. Grow without boundaries. Build a future
            you're excited about.
          </p>
        </div>

        <div className="footer-column">
          <strong>Explore</strong>
          <a href="#courses">Courses</a>
          <a href="#categories">Categories</a>
          <a href="#about">About us</a>
        </div>

        <div className="footer-column">
          <strong>Learnova</strong>
          <Link to="/register">Get started</Link>
          <Link to="/login">Log in</Link>
          <a href="#about">Our mission</a>
        </div>

        <div className="footer-column">
          <strong>Support</strong>
          <a href="#footer">Help center</a>
          <a href="#footer">Contact</a>
          <a href="#footer">Privacy policy</a>
        </div>
      </div>

      <div className="section-container footer-bottom">
        <span>
          © {new Date().getFullYear()} Learnova. All rights reserved.
        </span>
        <span>
          Made for curious minds <Sparkles size={14} />
        </span>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Categories />
        <Courses />
        <About />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
