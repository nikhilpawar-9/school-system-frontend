import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const API_URL = import.meta.env.VITE_API_URL;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("school_user")) || null
  );

  const [admission, setAdmission] = useState(
    JSON.parse(localStorage.getItem("student_admission")) || null
  );

<<<<<<< Updated upstream
  // register
=======
  // POST /api/auth/register
>>>>>>> Stashed changes
  const register = async (userData) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed");
    return data;
  };

<<<<<<< Updated upstream
  // login
=======
  // POST /api/auth/login
>>>>>>> Stashed changes
  const login = async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");

    if (data.token) localStorage.setItem("token", data.token);

    const userObj =
      data.user ||
      (data.role ? { email: data.email || email, role: data.role } : null);

    if (userObj) {
      localStorage.setItem("school_user", JSON.stringify(userObj));
      setUser(userObj);
    }

    return data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("school_user");
    localStorage.removeItem("student_admission");
    setUser(null);
    setAdmission(null);
  };

<<<<<<< Updated upstream
  // send-otp
=======
  // POST /api/auth/send-otp?email=...
>>>>>>> Stashed changes
  const sendOtp = async (email) => {
    const res = await fetch(
      `${API_URL}/auth/send-otp?email=${encodeURIComponent(email)}`,
      {
        method: "POST",
      }
    );

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to send OTP");
    return data;
  };

<<<<<<< Updated upstream
  // verify-otp
=======
  // POST /api/auth/verify-otp
>>>>>>> Stashed changes
  const verifyOtp = async (email, otp) => {
    const res = await fetch(`${API_URL}/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Invalid OTP");
    return data;
  };

<<<<<<< Updated upstream
  // admissions
=======
  

  // GET /api/auth/users/{id}
  const getUserById = async (id) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/auth/users/${id}`, {
      method: "GET",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to fetch user");
    return data;
  };

  // POST /api/admissions
>>>>>>> Stashed changes
  const submitAdmission = async (admissionData) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/admissions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({
        ...admissionData,
        standard: Number(admissionData.standard),
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to submit admission form");

    localStorage.setItem("student_admission", JSON.stringify(data));
    setAdmission(data);
    return data;
  };

<<<<<<< Updated upstream
  // clock-in
=======
  // POST /api/attendance/clock-in
>>>>>>> Stashed changes
  const clockIn = async (role) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/attendance/clock-in`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({
        email: user?.email || "",
        role,
        clockInTime: new Date().toISOString(),
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Clock-in failed");
<<<<<<< Updated upstream
    return data;
  };

  // clock-out
  const clockOut = async (role) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/attendance/clock-out`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({
        email: user?.email || "",
        role,
        clockOutTime: new Date().toISOString(),
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Clock-out failed");
    return data;
  };

  // attendance
  const getAttendanceSummary = async () => {
    const token = localStorage.getItem("token");
    const email = user?.email || "";

    const res = await fetch(
      `${API_URL}/attendance/summary?email=${encodeURIComponent(email)}`,
      {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      }
    );

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to fetch attendance summary");
    return data; // { email, role, presentDays }
  };

  // pending-users
  const getPendingUsers = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/auth/pending-users`, {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to fetch pending users");
    return data;
  };

  // approved-users
  const getApprovedUsers = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/auth/approved-users`, {
      method: "GET",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Failed to fetch approved users");
    }
    return Array.isArray(data) ? data : data.users || data.data || [];
  };

  // update status 
  const updateUserStatus = async (userId, role, status) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/auth/${status}/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({ role, status }), // keep only { role } if backend doesn't need status in body too
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || `Failed to update status to ${status}`);
    }
    return data;
  };

  // exams form 
  const submitExamForm = async (examData) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/exams`, {
=======
    return data;
  };

  // POST /api/attendance/clock-out
  const clockOut = async (role) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/attendance/clock-out`, {
>>>>>>> Stashed changes
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({
<<<<<<< Updated upstream
        ...examData,
        examFee: Number(examData.examFee),
=======
        email: user?.email || "",
        role,
        clockOutTime: new Date().toISOString(),
>>>>>>> Stashed changes
      }),
    });

    const data = await res.json();
<<<<<<< Updated upstream
    if (!res.ok) throw new Error(data.message || "Failed to submit exam form");
    return data;
  };

// fees
  const submitFeePayment = async (feeData) => {
    const token = localStorage.getItem("token");
    const total = Number(feeData.totalAmount);
    const paid = Number(feeData.paidAmount);

    const res = await fetch(`${API_URL}/fees`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({
        studentId: feeData.studentId,
        totalAmount: total,
        paidAmount: paid,
        balance: total - paid,
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Fee payment failed!");
    return data;
  };

  //  get user
    const getUserById = async (id) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/auth/users/${id}`, {
      method: "GET",
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to fetch user");
    return data;
=======
    if (!res.ok) throw new Error(data.message || "Clock-out failed");
    return data;
  };

  // GET /api/attendance/summary?email=...
  const getAttendanceSummary = async () => {
    const token = localStorage.getItem("token");
    const email = user?.email || "";

    const res = await fetch(
      `${API_URL}/attendance/summary?email=${encodeURIComponent(email)}`,
      {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      }
    );

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to fetch attendance summary");
    return data; // { email, role, presentDays }
>>>>>>> Stashed changes
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        admission,
        register,
        login,
        logout,
        sendOtp,
        verifyOtp,
        getUserById,
        submitAdmission,
        clockIn,
        clockOut,
        getAttendanceSummary,
<<<<<<< Updated upstream
        getPendingUsers,
        updateUserStatus,
        getApprovedUsers,
        submitExamForm,
        submitFeePayment,
=======
>>>>>>> Stashed changes
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);