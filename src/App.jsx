import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/commonScreens/loginPage";
import Register from "./pages/commonScreens/registerPage";
import ProtectedRoute from "./commonComponents/protectedRoute";
import DashboardLayout from "./commonComponents/dashboardLayout";
import AdmissionForm from "./pages/student/admissionForm";
import StudentDashboard from "./pages/student/studentDashboard";
import TeacherDashboard from "./pages/teacher/teacherDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student Routes */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute allowedRoles={["STUDENT"]}>
              <DashboardLayout>
                <StudentDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/admission"
          element={
            <ProtectedRoute allowedRoles={["STUDENT"]}>
              <DashboardLayout>
                <AdmissionForm />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/exam-form"
          element={
            <ProtectedRoute allowedRoles={["STUDENT"]}>
              <DashboardLayout>
                <h1 className="text-2xl font-bold text-slate-800">Exam Form</h1>
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Teacher Route */}
        <Route
          path="/teacher-dashboard"
          element={
            <ProtectedRoute allowedRoles={["TEACHER"]}>
              <DashboardLayout>
                <TeacherDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* HOD Route */}
        <Route
          path="/hod-dashboard"
          element={
            <ProtectedRoute allowedRoles={["HOD"]}>
              <DashboardLayout>
                <h1 className="text-2xl font-bold text-slate-800">
                  HOD Dashboard
                </h1>
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Non-Teaching Route */}
        <Route
          path="/non-teaching-dashboard"
          element={
            <ProtectedRoute allowedRoles={["NON_TEACHING"]}>
              <DashboardLayout>
                <h1 className="text-2xl font-bold text-slate-800">
                  Non-Teaching Dashboard
                </h1>
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Admin Route */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <DashboardLayout>
                <h1 className="text-2xl font-bold text-slate-800">
                  Admin Dashboard
                </h1>
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Fallback for unknown URLs */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;