import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [message, setMessage] = useState("");

  const { user, getUserById } = useAuth();

  const [fullName, setFullName] = useState(
    user?.fullname || user?.fullName || user?.name || ""
  );
  const [username, setUsername] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "");
  const [mobile, setMobile] = useState(
    user?.mobileNo || user?.mobile || user?.phoneNumber || ""
  );
  const [gender, setGender] = useState(user?.gender || "");
  const [dob, setDob] = useState(
    user?.birthDate || user?.dob || user?.dateOfBirth || ""
  );
  const [address, setAddress] = useState(user?.address || "");
  const [bio, setBio] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [emailAnnouncements, setEmailAnnouncements] = useState(true);
  const [smsAttendance, setSmsAttendance] = useState(true);
  const [examSchedules, setExamSchedules] = useState(true);
  const [feeReminders, setFeeReminders] = useState(true);

  useEffect(() => {
    if (!user) return;

    
    setFullName(user.fullname || user.fullName || user.name || "");
    setUsername(user.username || "");
    setEmail(user.email || "");
    setMobile(user.mobileNo || user.mobile || user.phoneNumber || "");
    setGender(user.gender || "");
    setDob(user.birthDate || user.dob || user.dateOfBirth || "");
    setAddress(user.address || "");

   
    const userId = user?.id || user?._id || user?.userId;
    if (!userId) return;

    getUserById(userId)
      .then((data) => {
        if (data.fullname || data.fullName || data.name) {
          setFullName(data.fullname || data.fullName || data.name);
        }
        if (data.username) setUsername(data.username);
        if (data.email) setEmail(data.email);
        if (data.mobileNo || data.mobile || data.phoneNumber) {
          setMobile(data.mobileNo || data.mobile || data.phoneNumber);
        }
        if (data.gender) setGender(data.gender);
        if (data.birthDate || data.dob || data.dateOfBirth) {
          setDob(data.birthDate || data.dob || data.dateOfBirth);
        }
        if (data.address) setAddress(data.address);
      })
      .catch((err) => {
        console.error("Failed to fetch user details:", err.message);
      });
  }, [user, getUserById]);

  const getInitials = (name, userEmail) => {
    if (name && name.trim().length > 0) {
      const parts = name.trim().split(/\s+/);
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return parts[0].slice(0, 2).toUpperCase();
    }
    if (userEmail && userEmail.length >= 2) {
      return userEmail.slice(0, 2).toUpperCase();
    }
    return "U";
  };

  const getDisplayName = (name, userUsername, userEmail) => {
    if (name && name.trim().length > 0) return name.trim();
    if (userUsername && userUsername.trim().length > 0) return userUsername.trim();
    if (userEmail && userEmail.includes("@")) {
      const raw = userEmail.split("@")[0].replace(/[0-9]+$/g, "");
      const cleaned = raw.replace(/[._-]+/g, " ").trim();
      if (cleaned) {
        return cleaned.replace(/\b\w/g, (c) => c.toUpperCase());
      }
      return userEmail.split("@")[0];
    }
    return "Account Holder";
  };

  const displayName = getDisplayName(fullName, username, email || user?.email);
  const initials = getInitials(fullName || displayName, email || user?.email);
  const userRole = (user?.role || "USER").toUpperCase();

  function showSuccessMessage(text) {
    setMessage(text);
    setTimeout(() => {
      setMessage("");
    }, 3000);
  }

  function saveProfile(e) {
    e.preventDefault();
    showSuccessMessage("Profile details updated successfully.");
  }

  function savePassword(e) {
    e.preventDefault();
    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    showSuccessMessage("Password updated successfully.");
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 font-sans text-gray-900">
      {/* Modern Cover + Overlapping Avatar Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden mb-6">
        <div className="h-24 sm:h-28 bg-linear-to-r from-[#191d52] via-[#312e81] to-[#4f46e5] relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-12 left-1/3 w-52 h-52 rounded-full bg-indigo-400/20 blur-2xl" />
        </div>

        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12 sm:-mt-11 relative z-10">
            <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-linear-to-br from-[#4338ca] to-[#6366f1] text-white flex items-center justify-center text-2xl font-bold tracking-wide ring-4 ring-white shadow-lg shrink-0">
              {initials}
            </div>

            <div className="sm:pb-1 flex-1 min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 truncate">
                  {displayName}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-[#4338ca] border border-indigo-200/70 uppercase tracking-wider">
                  {userRole}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1 flex items-center gap-2 flex-wrap">
                <span>{email || user?.email}</span>
                {username && (
                  <>
                    <span className="text-gray-300">•</span>
                    <span className="font-medium text-gray-600">@{username}</span>
                  </>
                )}
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-medium self-end mb-1 shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Active Account
            </div>
          </div>
        </div>
      </div>

      {/* Success Banner */}
      {message && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center justify-between shadow-sm">
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            className="text-emerald-600 hover:text-emerald-800 text-xs font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Pill-Style Navigation Tabs */}
      <div className="inline-flex flex-wrap gap-1.5 bg-gray-100 p-1.5 rounded-xl mb-6">
        <button
          type="button"
          onClick={() => setActiveTab("profile")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
            activeTab === "profile"
              ? "bg-white text-[#4338ca] shadow-sm font-semibold"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          General Profile
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("security")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
            activeTab === "security"
              ? "bg-white text-[#4338ca] shadow-sm font-semibold"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Password & Security
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("notifications")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
            activeTab === "notifications"
              ? "bg-white text-[#4338ca] shadow-sm font-semibold"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Notifications
        </button>
      </div>

      {/* Main Content Card */}
      <section className="space-y-6">
        {/* TAB 1: GENERAL PROFILE */}
        {activeTab === "profile" && (
          <form
            onSubmit={saveProfile}
            className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">
                Personal Information
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Keep your contact and personal details up to date.
              </p>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca] transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca] transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca] transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Mobile Number
                  </label>
                  <div className="flex rounded-lg border border-gray-200 bg-gray-50/50 overflow-hidden focus-within:bg-white focus-within:ring-2 focus-within:ring-[#4338ca] transition">
                    <span className="px-3 py-2.5 bg-gray-100 text-sm text-gray-600 border-r border-gray-200">
                      +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3 py-2.5 text-sm bg-transparent focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Gender
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca] transition"
                  >
                    <option value="">Select Gender</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Residential Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter residential address"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Short Bio / Interests
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Write a short bio or your interests..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca] transition"
                />
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                type="button"
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200/70 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white shadow-sm transition cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: PASSWORD & SECURITY */}
        {activeTab === "security" && (
          <form
            onSubmit={savePassword}
            className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">
                Password & Security
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Keep your portal account secure by using a strong password.
              </p>
            </div>

            <div className="p-6 space-y-5 max-w-lg">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca] transition"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca] transition"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca] transition"
                />
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50/80 border-t border-gray-100 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white shadow-sm transition cursor-pointer"
              >
                Update Password
              </button>
            </div>
          </form>
        )}

        {/* TAB 3: NOTIFICATIONS */}
        {activeTab === "notifications" && (
          <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-900">Notifications</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Choose which school updates and alerts you want to receive.
              </p>
            </div>

            <div className="divide-y divide-gray-100">
              <div className="px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    School Announcements
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Receive circular notices, holiday updates, and event alerts via email.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEmailAnnouncements(!emailAnnouncements)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                    emailAnnouncements ? "bg-[#4338ca]" : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      emailAnnouncements ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Attendance Alerts
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Get instant SMS alerts if marked absent during morning roll call.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSmsAttendance(!smsAttendance)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                    smsAttendance ? "bg-[#4338ca]" : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      smsAttendance ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Exam & Result Updates
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Notifications when timetables or report cards are published.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExamSchedules(!examSchedules)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                    examSchedules ? "bg-[#4338ca]" : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      examSchedules ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Fee Payment Reminders
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Friendly reminders before upcoming tuition fee due dates.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFeeReminders(!feeReminders)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                    feeReminders ? "bg-[#4338ca]" : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      feeReminders ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="px-6 py-4 bg-gray-50/80 border-t border-gray-100 flex justify-end">
              <button
                type="button"
                onClick={() => showSuccessMessage("Notification preferences saved.")}
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white shadow-sm transition cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}