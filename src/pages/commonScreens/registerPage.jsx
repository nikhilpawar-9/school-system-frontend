import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ROLES = [
  { label: "Student", value: "STUDENT" },
  { label: "Teacher", value: "TEACHER" },
  { label: "Admin", value: "ADMIN" },
  { label: "Non-Teaching", value: "NONTEACHING" },
  { label: "HOD", value: "HOD" },
];

function Register() {
  const navigate = useNavigate();
  const { register, sendOtp, verifyOtp } = useAuth();

  const [formData, setFormData] = useState({
    role: "",
    fullName: "",
    username: "",
    mobileNo: "",
    email: "",
    gender: "",
    birthDate: "",
    address: "",
    // Student fields
    standard: "",
    parentNo: "",
    // Teacher / HOD / Non-Teaching fields
    department: "",
    subject: "",
    qualification: "",
    experience: "",
    joiningDate: "",
    position: "",
    password: "",
    confirmPassword: "",
  });

  // Email OTP state (unchanged)
  const [otp, setOtp] = useState("");
  const [otpStatus, setOtpStatus] = useState("idle");
  // "idle" | "sending" | "sent" | "verifying" | "verified"

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError("");

    // Reset verification if the user edits their email
    if (name === "email") {
      setOtpStatus("idle");
      setOtp("");
    }
  }

  async function handleSendOtp() {
    setError("");
    setSuccess("");

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Enter a valid email address first.");
      return;
    }

    setOtpStatus("sending");
    try {
      await sendOtp(formData.email.trim());
      setOtpStatus("sent");
      setSuccess("OTP sent to your email.");
    } catch (err) {
      setOtpStatus("idle");
      setError(err.message || "Failed to send OTP.");
    }
  }

  async function handleVerifyOtp() {
    setError("");
    setSuccess("");

    if (!otp.trim()) {
      setError("Please enter the OTP.");
      return;
    }

    setOtpStatus("verifying");
    try {
      await verifyOtp(formData.email.trim(), otp.trim());
      setOtpStatus("verified");
      setSuccess("Email verified successfully!");
    } catch (err) {
      setOtpStatus("sent");
      setError(err.message || "Invalid OTP.");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !formData.role ||
      !formData.fullName.trim() ||
      !formData.username.trim() ||
      !formData.mobileNo ||
      !formData.email ||
      !formData.gender ||
      !formData.birthDate ||
      !formData.address.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (otpStatus !== "verified") {
      setError("Please verify your email before registering.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobileNo)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.role === "STUDENT") {
      if (!formData.standard) {
        setError("Please select your standard.");
        return;
      }
      if (!/^[6-9]\d{9}$/.test(formData.parentNo)) {
        setError("Enter a valid 10-digit parent mobile number.");
        return;
      }
    }

    if (formData.role === "TEACHER") {
      if (
        !formData.department ||
        !formData.subject ||
        !formData.qualification ||
        formData.experience === "" ||
        !formData.joiningDate
      ) {
        setError("Please fill all teacher details.");
        return;
      }
    }

    if (formData.role === "HOD") {
      if (
        !formData.department.trim() ||
        formData.experience === "" ||
        !formData.joiningDate
      ) {
        setError("Please fill all HOD details.");
        return;
      }
    }

    if (formData.role === "NONTEACHING") {
      if (
        !formData.position.trim() ||
        !formData.qualification.trim() ||
        !formData.joiningDate
      ) {
        setError("Please fill all non-teaching staff details.");
        return;
      }
    }

    // Build single payload with role included
    const userData = {
      role: formData.role,
      fullname: formData.fullName.trim(),
      username: formData.username.trim(),
      email: formData.email.trim(),
      mobileNo: formData.mobileNo,
      gender: formData.gender,
      birthDate: formData.birthDate,
      address: formData.address.trim(),
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      ...(formData.role === "STUDENT" && {
        std: formData.standard,
        parentNo: formData.parentNo,
      }),
      ...(formData.role === "TEACHER" && {
        department: formData.department.trim(),
        subject: formData.subject.trim(),
        qualification: formData.qualification.trim(),
        experience: Number(formData.experience),
        joiningDate: formData.joiningDate,
      }),
      ...(formData.role === "HOD" && {
        department: formData.department.trim(),
        hodExperience: Number(formData.experience),
        joiningDate: formData.joiningDate,
      }),
      ...(formData.role === "ADMIN" && {
        adminName: formData.fullName.trim(),
        mobileNumber: formData.mobileNo,
      }),
      ...(formData.role === "NONTEACHING" && {
        position: formData.position.trim(),
        qualification: formData.qualification.trim(),
        joiningDate: formData.joiningDate,
      }),
    };

    try {
      await register(userData);
      setSuccess(
        "Registration request sent! You can log in once the admin approves your account."
      );

      setTimeout(() => {
        navigate("/login");
      }, 2500);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    }
  }

  const isVerified = otpStatus === "verified";
  const isOtpLoading = otpStatus === "sending" || otpStatus === "verifying";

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

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Role Dropdown */}
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          >
            <option value="">Select Role</option>
            {ROLES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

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

          {formData.role === "HOD" && (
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
                type="number"
                name="experience"
                placeholder="Experience (in years)"
                min={0}
                value={formData.experience}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Joining Date
                </label>
                <input
                  type="date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            </>
          )}

          {formData.role === "NONTEACHING" && (
            <>
              <input
                type="text"
                name="position"
                placeholder="Position (e.g. Clerk, Librarian)"
                value={formData.position}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
              <input
                type="text"
                name="qualification"
                placeholder="Qualification (e.g. B.Com, M.Lib.)"
                value={formData.qualification}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Joining Date
                </label>
                <input
                  type="date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            </>
          )}

          <input
            type="text"
            name="mobileNo"
            placeholder="Mobile Number"
            maxLength={10}
            value={formData.mobileNo}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />

          {/* Email + Verify Button */}
          <div className="flex gap-2">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              disabled={isVerified}
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm disabled:bg-gray-100"
            />
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={isOtpLoading || isVerified}
              className={`px-3 py-2 rounded text-sm text-white ${
                isVerified
                  ? "bg-green-600 cursor-default"
                  : "bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400"
              }`}
            >
              {isVerified
                ? "Verified"
                : otpStatus === "sending"
                ? "Sending..."
                : otpStatus === "sent" || otpStatus === "verifying"
                ? "Resend"
                : "Verify"}
            </button>
          </div>

          {/* OTP Input Box */}
          {(otpStatus === "sent" || otpStatus === "verifying") && (
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={handleVerifyOtp}
                disabled={isOtpLoading}
                className="px-3 py-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white rounded text-sm"
              >
                {otpStatus === "verifying" ? "Checking..." : "Confirm OTP"}
              </button>
            </div>
          )}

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

          <div>
            <label className="block text-xs text-gray-500 mb-1">
              Birth Date
            </label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <textarea
            name="address"
            placeholder="Address"
            rows={2}
            value={formData.address}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm resize-none"
          />

          {formData.role === "STUDENT" && (
            <>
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

              <input
                type="text"
                name="parentNo"
                placeholder="Parent Mobile Number"
                maxLength={10}
                value={formData.parentNo}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </>
          )}

          {formData.role === "TEACHER" && (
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
                name="subject"
                placeholder="Subject (e.g. Physics)"
                value={formData.subject}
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
                min={0}
                value={formData.experience}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Joining Date
                </label>
                <input
                  type="date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            </>
          )}

          <input
            type="password"
            name="password"
            placeholder="Password (min. 8 characters)"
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