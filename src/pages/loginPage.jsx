import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.username || !formData.password) {
      setError("Please enter username and password.");
      return;
    }

    const savedUser = localStorage.getItem("school_user");

    if (!savedUser) {
      setError("Please register your account first.");
      return;
    }

    const user = JSON.parse(savedUser);

    if (
      (formData.username === user.username ||
        formData.username === user.email) &&
      formData.password === user.password
    ) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));

      if (user.role === "student") {
        navigate("/student-dashboard");
      } else if (user.role === "teacher") {
        navigate("/teacher-dashboard");
      } else if (user.role === "admin") {
        navigate("/admin-dashboard");
      }
    } else {
      setError("Invalid username or password.");
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      
      <div className="w-full max-w-xl bg-white p-8 rounded-lg shadow-md">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-1">
          Login
        </h2>

        <p className="text-base text-center text-gray-500 mb-6">
          Master School System
        </p>

        {error && (
          <p className="bg-red-100 text-red-700 text-sm p-3 rounded mb-4">
            {error}
          </p>
        )}

       
        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="username"
            placeholder="Username / Email"
            value={formData.username}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-3 text-base outline-none focus:border-blue-500"
          />

          
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-3 text-base outline-none focus:border-blue-500"
          />

          
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md text-base transition"
          >
            Login
          </button>

        </form>

        
        <p className="text-base text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 hover:underline"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;