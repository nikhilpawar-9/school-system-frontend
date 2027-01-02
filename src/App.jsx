import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/commonScreens/loginPage";
import Register from "./pages/commonScreens/registerPage";
import ProtectedRoute from "./commonComponents/protectedRoute";
import DashboardLayout from "./commonComponents/dashboardLayout";
import AdmissionForm from "./pages/student/admissionForm";
import StudentDashboard from "./pages/student/studentDashboard";
import TeacherDashboard from "./pages/teacher/teacherDashboard";
import HodDashboard from "./pages/hod/hodDashboard";
import NonTeachingDashboard from "./pages/nonTeaching/nonTeachingDashboard";
import AdminDashboard from "./pages/admin/adminDashboard";
import ExamForm from "./pages/student/examForm";
import PendingApprovals from "./pages/admin/pendingApprovals";
import AccountSettings from "./pages/commonScreens/accountPage";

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
                <HodDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/approvals"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <DashboardLayout>
                <PendingApprovals />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Non-Teaching Route */}
        <Route
          path="/non-teaching-dashboard"
          element={
            <ProtectedRoute allowedRoles={["NONTEACHING", "NON_TEACHING"]}>
              <DashboardLayout>
                <NonTeachingDashboard />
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
                <AdminDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute
              allowedRoles={[
                "STUDENT",
                "TEACHER",
                "HOD",
                "NONTEACHING",
                "NON_TEACHING",
                "ADMIN",
              ]}
            >
              <DashboardLayout>
                <AccountSettings />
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