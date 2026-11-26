import { useState } from "react";
import { loginUser } from "../services/api";

function Login({ onLogin, onGoToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await loginUser({ email, password });

      localStorage.setItem("token", data.token);

      onLogin();
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="auth-card">

      {/* App Heading */}
      <h1 className="app-title">
        Personal Notes
      </h1>

      <h2>Login</h2>

      {/* Login Form */}
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          Login
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {/* Register Link */}
      <p className="switch-text">
        Don't have an account?

        <span onClick={onGoToRegister}>
          {" "}Register
        </span>
      </p>

    </div>
  );
}

export default Login;