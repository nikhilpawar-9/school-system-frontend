import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    mobileNo: "",
    email: "",
    gender: "",
    standard: "",
    department: "",
    subjects: "",
    qualification: "",
    experience: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.username ||
      !formData.mobileNo ||
      !formData.email ||
      !formData.gender ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobileNo)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (role === "student" && !formData.standard) {
      setError("Please select your standard.");
      return;
    }

    if (
      role === "teacher" &&
      (!formData.department ||
        !formData.subjects ||
        !formData.qualification ||
        !formData.experience)
    ) {
      setError("Please fill all teacher details.");
      return;
    }

    const userData = {
      role,
      fullName: formData.fullName,
      username: formData.username,
      mobileNo: formData.mobileNo,
      email: formData.email,
      gender: formData.gender,
      password: formData.password,
      ...(role === "student" && { standard: formData.standard }),
      ...(role === "teacher" && {
        department: formData.department,
        subjects: formData.subjects,
        qualification: formData.qualification,
        experience: formData.experience,
      }),
    };

    localStorage.setItem("school_user", JSON.stringify(userData));
    setSuccess("Registration successful! Redirecting to login...");

    setTimeout(() => {
      navigate("/login");
    }, 1000);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">
          Register
        </h2>
        <p className="text-sm text-center text-gray-500 mb-5">
          Master School System
        </p>

        {error && (
          <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4">
            {error}
          </p>
        )}

        {success && (
          <p className="bg-green-100 text-green-700 text-sm p-2 rounded mb-4">
            {success}
          </p>
        )}

        <div className="flex gap-2 mb-4">
          {["student", "teacher", "admin"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setRole(item);
                setError("");
              }}
              className={`flex-1 py-2 text-sm rounded capitalize border ${
                role === item
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-gray-50 text-gray-700 border-gray-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />

          <input
            type="text"
            name="mobileNo"
            placeholder="Mobile Number"
            maxLength={10}
            value={formData.mobileNo}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          {role === "student" && (
            <select
              name="standard"
              value={formData.standard}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            >
              <option value="">Select Standard</option>
              <option value="5th">5th</option>
              <option value="6th">6th</option>
              <option value="7th">7th</option>
              <option value="8th">8th</option>
              <option value="9th">9th</option>
              <option value="10th">10th</option>
              <option value="11th">11th</option>
              <option value="12th">12th</option>
            </select>
          )}

          {role === "teacher" && (
            <>
              <input
                type="text"
                name="department"
                placeholder="Department (e.g. Science)"
                value={formData.department}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
              <input
                type="text"
                name="subjects"
                placeholder="Subjects (e.g. Physics, Maths)"
                value={formData.subjects}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
              <input
                type="text"
                name="qualification"
                placeholder="Qualification (e.g. M.Sc., B.Ed.)"
                value={formData.qualification}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
              <input
                type="number"
                name="experience"
                placeholder="Experience (in years)"
                value={formData.experience}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </>
          )}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded text-sm"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;