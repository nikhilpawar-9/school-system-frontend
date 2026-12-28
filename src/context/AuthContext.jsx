import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const API_URL = import.meta.env.VITE_API_URL;

// 1. Added: Clean base URL for admissions
const BASE_URL = (API_URL || "").replace(/\/api\/auth\/?$/, "");
const ADMISSIONS_URL = `${BASE_URL}/api/admissions`;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("school_user")) || null
  );

  // 2. Added: admission state
  const [admission, setAdmission] = useState(
    JSON.parse(localStorage.getItem("student_admission")) || null
  );

  // Register and login
  const register = async (userData) => {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed");
    return data;
  };

  const login = async (email, password) => {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    if (!res.ok) throw new Error(data.message || "Login failed");

  if (data.token) localStorage.setItem("token", data.token);
  const userObj = data.user || (data.role ? { email: data.email || email, role: data.role } : null);
  
  if (userObj) {
    localStorage.setItem("school_user", JSON.stringify(userObj));
    setUser(userObj);
  }
  return data;
};

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("school_user");
    localStorage.removeItem("student_admission"); // 4. Added cleanup
    setUser(null);
    setAdmission(null);
  };

  // sendOtp & verifyOtp
  const sendOtp = async (email) => {
    const response = await fetch(
      `${API_URL}/send-otp?email=${encodeURIComponent(email)}`,
      {
        method: "POST",
      }
    );

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    if (!response.ok) {
      throw new Error(data.message || "Failed to send OTP");
    }
    return data;
  };

  // POST /api/admissions — Submit and store admission form
  const submitAdmission = async (admissionData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(ADMISSIONS_URL, {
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

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    if (!response.ok) {
      throw new Error(data.message || "Failed to submit admission form");
    }

    localStorage.setItem("student_admission", JSON.stringify(data));
    setAdmission(data);
    return data;
  };

  const verifyOtp = async (email, otp) => {
    const response = await fetch(`${API_URL}/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp }),
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    if (!response.ok) {
      throw new Error(data.message || "Invalid OTP");
    }
    return data;
  };

  // 3. Added: admission and submitAdmission in Provider value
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
        submitAdmission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);