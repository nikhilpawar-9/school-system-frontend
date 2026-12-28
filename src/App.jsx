import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/commonScreens/loginPage";
import Register from "./pages/commonScreens/registerPage";
import ProtectedRoute from "./commonComponents/ProtectedRoute";
import DashboardLayout from "./commonComponents/DashboardLayout";
import AdmissionForm from "./pages/student/admissionForm";
import FeePage from "./pages/student/feePage";
import ExamForm from "./pages/student/examForm";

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
                <h1 className="text-2xl font-bold text-slate-800">
                  Student Dashboard
                </h1>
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
          path="/student/fee"
          element={
            <ProtectedRoute allowedRoles={["STUDENT"]}>
              <DashboardLayout>
                <FeePage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/exam"
          element={
            <ProtectedRoute allowedRoles={["STUDENT"]}>
              <DashboardLayout>
                <ExamForm />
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
                <h1 className="text-2xl font-bold text-slate-800">
                  Teacher Dashboard
                </h1>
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
      <AdmissionForm />
      <AccountSettings />
    </BrowserRouter>
    
  );
}

export default App;



