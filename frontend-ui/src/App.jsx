import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  const [page, setPage] = useState(
    localStorage.getItem("token") ? "dashboard" : "login"
  );

  const handleLogin = () => {
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setPage("login");
  };

  if (page === "dashboard") {
    return <Dashboard onLogout={handleLogout} />;
  }

  return (
    <div className="app-container">
      {page === "login" ? (
        <>
          <Login onLogin={handleLogin} />

          <p className="switch-text">
            Don't have an account?
            <span onClick={() => setPage("register")}>
              {" "}Register
            </span>
          </p>
        </>
      ) : (
        <>
          <Register
            onRegistered={() => setPage("login")}
          />

          <p className="switch-text">
            Already have an account?
            <span onClick={() => setPage("login")}>
              {" "}Login
            </span>
          </p>
        </>
      )}
    </div>
  );
}

export default App;