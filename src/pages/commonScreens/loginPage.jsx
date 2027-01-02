import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { RQLoginAPI } from "../../reactQuery/apis";
import { setAuthCredentials } from "../../store/authSlice";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  const { mutate: loginRequest, isPending } = RQLoginAPI({
    onSuccess: (data) => {
      const userObj = data.user
        ? {
            ...data.user,
            id:
              data.user.id ||
              data.user.userId ||
              data.id ||
              data.userId ||
              null,
          }
        : data.role
        ? {
            id: data.id || data.userId || null,
            email: data.email || formData.username.trim(),
            role: data.role,
            fullname: data.fullname || data.fullName || "",
          }
        : null;

      dispatch(
        setAuthCredentials({
          token: data.token,
          user: userObj,
        })
      );

      const rawRole = userObj?.role || data.role || "";
      const role = rawRole.toLowerCase().replace("role_", "");

      if (role === "teacher") {
        navigate("/teacher-dashboard");
      } else if (role === "student" || role === "user") {
        navigate("/student-dashboard");
      } else if (role === "admin") {
        navigate("/admin-dashboard");
      } else if (role === "hod") {
        navigate("/hod-dashboard");
      } else if (role === "non_teaching" || role === "nonteaching") {
        navigate("/non-teaching-dashboard");
      } else {
        setError("Unknown role: " + rawRole);
      }
    },
    onError: (err) => {
      setError(err.message || "Invalid username or password.");
    },
  });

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
    setError("");

    if (!formData.username || !formData.password) {
      setError("Please enter username and password.");
      return;
    }

    loginRequest({
      formData: {
        email: formData.username.trim(),
        password: formData.password,
      },
    });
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
            disabled={isPending}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-md text-base transition"
          >
            {isPending ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-base text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;