import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { getAuthErrorMessage } from "../authErrors.js";
import { useOnlineStatus } from "../hooks/useOnlineStatus.js";

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const online = useOnlineStatus();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await register(name.trim(), email.trim(), password);
      navigate("/");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="card auth-page">
      <h2>Create an account</h2>
      <p className="muted">Join CampusEats today!</p>

      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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
          minLength={6}
          required
        />

        {error && <p className="field-error">{error}</p>}
        {!online && (
          <p className="field-error">
            You need an internet connection to register.
          </p>
        )}

        <button className="btn" type="submit" disabled={submitting || !online}>
          {submitting ? "Creating account..." : "Register"}
        </button>
      </form>

      <p className="muted">
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </section>
  );
}

export default RegisterPage;
