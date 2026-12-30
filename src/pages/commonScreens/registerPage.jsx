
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

  const inputClass =
    "w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition";
  const labelClass = "block text-xs font-semibold text-slate-700 mb-1";

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
        {/* Left Branding Panel */}
        <div className="lg:w-[38%] relative bg-gradient-to-br from-[#1f1c52] via-[#2b2a82] to-[#3f38b8] text-white p-8 lg:p-10 flex flex-col justify-between overflow-hidden">
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-indigo-400/20 blur-2xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5 text-amber-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3l9 4.5-9 4.5-9-4.5L12 3zm0 9v6m-6-3.5v3.5c0 1.5 2.7 3 6 3s6-1.5 6-3v-3.5"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-base font-bold leading-tight">
                  Master School System
                </h1>
                <p className="text-xs text-indigo-200">
                  Classes 5th – 12th Portal
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold leading-tight mb-4">
              Create your campus account
            </h2>
            <p className="text-sm text-indigo-100/90 leading-relaxed mb-8">
              One unified portal to access your academic profile, schedules,
              announcements, and school records anytime.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-4 h-4 text-amber-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold">
                    Centralized Academics
                  </h3>
                  <p className="text-xs text-indigo-200 mt-0.5">
                    Built for students and faculty from 5th to 12th standard
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-4 h-4 text-amber-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Role-Based Access</h3>
                  <p className="text-xs text-indigo-200 mt-0.5">
                    Dedicated dashboards for students, teachers, and admins
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-4 h-4 text-amber-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Secure & Simple</h3>
                  <p className="text-xs text-indigo-200 mt-0.5">
                    Quick onboarding with instant profile setup
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs text-indigo-200/80 mt-10">
            © 2026 Master School System · Ascensify Tech
          </p>
        </div>

        {/* Right Form Panel */}
        <div className="lg:w-[62%] p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-slate-900">Register</h2>
            <p className="text-sm text-slate-500 mt-1">Master School System</p>
          </div>

          {error && (
            <p className="bg-red-50 border border-red-200 text-red-700 text-sm px-3.5 py-2.5 rounded-lg mb-4">
              {error}
            </p>
          )}

          {success && (
            <p className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-3.5 py-2.5 rounded-lg mb-4">
              {success}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Role Dropdown */}
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={inputClass}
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
              className={inputClass}
            />

            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className={inputClass}
            />

            {formData.role === "HOD" && (
              <>
                <input
                  type="text"
                  name="department"
                  placeholder="Department (e.g. Science)"
                  value={formData.department}
                  onChange={handleChange}
                  className={inputClass}
                />
                <input
                  type="number"
                  name="experience"
                  placeholder="Experience (in years)"
                  min={0}
                  value={formData.experience}
                  onChange={handleChange}
                  className={inputClass}
                />
                <div>
                  <label className={labelClass}>Joining Date</label>
                  <input
                    type="date"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleChange}
                    className={inputClass}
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
                  className={inputClass}
                />
                <input
                  type="text"
                  name="qualification"
                  placeholder="Qualification (e.g. B.Com, M.Lib.)"
                  value={formData.qualification}
                  onChange={handleChange}
                  className={inputClass}
                />
                <div>
                  <label className={labelClass}>Joining Date</label>
                  <input
                    type="date"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </>
            )}

            <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500/30 focus-within:border-indigo-500 transition">
              <span className="px-3 py-2.5 text-sm text-slate-500 bg-slate-50 border-r border-slate-200">
                +91
              </span>
              <input
                type="text"
                name="mobileNo"
                placeholder="Mobile Number"
                maxLength={10}
                value={formData.mobileNo}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            {/* Email + Verify Button */}
            <div className="flex gap-2">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                disabled={isVerified}
                className={`${inputClass} flex-1 disabled:bg-slate-100 disabled:text-slate-500`}
              />
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={isOtpLoading || isVerified}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold text-white shrink-0 transition ${
                  isVerified
                    ? "bg-emerald-600 cursor-default"
                    : "bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400"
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
              <div className="flex gap-2 p-2.5 bg-indigo-50/70 border border-indigo-100 rounded-lg">
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className={`${inputClass} flex-1`}
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={isOtpLoading}
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white rounded-lg text-sm font-semibold shrink-0 transition"
                >
                  {otpStatus === "verifying" ? "Checking..." : "Confirm OTP"}
                </button>
              </div>
            )}

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>

            <div>
              <label className={labelClass}>Birth Date</label>
              <input
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <textarea
              name="address"
              placeholder="Address"
              rows={2}
              value={formData.address}
              onChange={handleChange}
              className={`${inputClass} resize-none`}
            />

            {formData.role === "STUDENT" && (
              <>
                <select
                  name="standard"
                  value={formData.standard}
                  onChange={handleChange}
                  className={inputClass}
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
                  className={inputClass}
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
                  className={inputClass}
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject (e.g. Physics)"
                  value={formData.subject}
                  onChange={handleChange}
                  className={inputClass}
                />
                <input
                  type="text"
                  name="qualification"
                  placeholder="Qualification (e.g. M.Sc., B.Ed.)"
                  value={formData.qualification}
                  onChange={handleChange}
                  className={inputClass}
                />
                <input
                  type="number"
                  name="experience"
                  placeholder="Experience (in years)"
                  min={0}
                  value={formData.experience}
                  onChange={handleChange}
                  className={inputClass}
                />
                <div>
                  <label className={labelClass}>Joining Date</label>
                  <input
                    type="date"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleChange}
                    className={inputClass}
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
              className={inputClass}
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={inputClass}
            />

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#3f38b8] to-[#5246d8] hover:from-[#342da1] hover:to-[#4539c4] text-white font-semibold py-2.5 rounded-lg text-sm shadow-sm transition"
            >
              Register
            </button>
          </form>

          <p className="text-sm text-center text-slate-600 mt-5">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-indigo-700 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;