
import { useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Mail, Lock, User, ArrowRight } from "lucide-react";
import api from "./services/api";
import "./auth.css";

export default function AuthPage({ mode = "login", onSuccess }) {
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "STUDENT",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateField = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!isLogin) {
        await api.post("/auth/register", {
          fullName: form.fullName,
          email: form.email,
          password: form.password,
          role: form.role,
        });
      }

      let response;

      try {
        response = await api.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
      } catch (loginError) {
        if (!isLogin && loginError.response?.status === 401) {
          throw new Error("Registration succeeded, but automatic login failed. Please log in.");
        }
        throw loginError;
      }

      const user = response.data;

      if (!user.token) {
        throw new Error("Login response did not contain an authentication token.");
      }

      localStorage.setItem("learnova_token", user.token);

      const userDetails = {
        userId: user.userId,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      };

      localStorage.setItem("learnova_user", JSON.stringify(userDetails));
      onSuccess?.(userDetails);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-brand">
          <span className="brand-mark"><GraduationCap size={25} /></span>
          learnova<span>.</span>
        </Link>

        <div className="auth-heading">
          <span className="section-kicker">
            {isLogin ? "WELCOME BACK" : "START YOUR JOURNEY"}
          </span>
          <h1>{isLogin ? "Welcome back." : "Create your account."}</h1>
          <p>
            {isLogin
              ? "Continue learning and reach your goals."
              : "Join Learnova and start learning something new."}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <label>
              Full name
              <div className="auth-input">
                <User size={18} />
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={updateField}
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </label>
          )}

          <label>
            Email address
            <div className="auth-input">
              <Mail size={18} />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                placeholder="you@example.com"
                required
              />
            </div>
          </label>

          <label>
            Password
            <div className="auth-input">
              <Lock size={18} />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={updateField}
                placeholder="Enter your password"
                minLength={8}
                required
              />
            </div>
          </label>

          {!isLogin && (
            <label>
              I want to join as
              <select
                name="role"
                value={form.role}
                onChange={updateField}
                className="auth-select"
              >
                <option value="STUDENT">Student</option>
                <option value="INSTRUCTOR">Instructor</option>
              </select>
            </label>
          )}

          {error && <div className="auth-error">{error}</div>}

          <button className="button auth-submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isLogin
                ? "Log in"
                : "Create account"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <p className="auth-switch">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
          >
            {isLogin ? "Sign up" : "Log in"}
          </button>
        </p>

        <Link to="/" className="auth-back">Back to Learnova home</Link>
      </div>
    </div>
  );
}
