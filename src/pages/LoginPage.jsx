import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { getAuthErrorMessage } from "../authErrors.js";
import { useOnlineStatus } from "../hooks/useOnlineStatus.js";

function LoginPage() {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const online = useOnlineStatus();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(email.trim(), password);
      navigate("/");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleLogin() {
    setError("");
    setSubmitting(true);

    try {
      await loginWithGoogle();
      navigate("/");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="card auth-page">
      <h2>Welcome back</h2>
      <p className="muted">Login to your CampusEats account.</p>

      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="field-error">{error}</p>}
        {!online && (
          <p className="field-error">
            You need an internet connection to log in.
          </p>
        )}

        <button className="btn" type="submit" disabled={submitting || !online}>
          {submitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <button
        className="btn btn-outline"
        type="button"
        onClick={handleGoogleLogin}
        disabled={submitting || !online}
      >
        Continue with Google
      </button>

      <p className="muted">
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </section>
  );
}

export default LoginPage;
