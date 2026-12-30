import {
  LayoutDashboard,
  CalendarCheck,
  BookOpen,
  Users,
  ClipboardList,
  Bell,
  User,
} from "lucide-react";

export const SIDEBAR_MENU = {
  STUDENT: [
    { label: "Dashboard", path: "/student-dashboard", icon: LayoutDashboard },
    { label: "Attendance", path: "/student/attendance", icon: CalendarCheck },
    { label: "Timetable", path: "/student/timetable", icon: BookOpen },
    { label: "Notices", path: "/student/notices", icon: Bell },
    { label: "Profile", path: "/profile", icon: User },
  ],
  TEACHER: [
    { label: "Dashboard", path: "/teacher-dashboard", icon: LayoutDashboard },
    { label: "Mark Attendance", path: "/teacher/attendance", icon: CalendarCheck },
    { label: "My Classes", path: "/teacher/classes", icon: BookOpen },
    { label: "Profile", path: "/profile", icon: User },
  ],
  HOD: [
    { label: "Dashboard", path: "/hod-dashboard", icon: LayoutDashboard },
    { label: "Department Staff", path: "/hod/staff", icon: Users },
    { label: "Reports", path: "/hod/reports", icon: ClipboardList },
    { label: "Profile", path: "/profile", icon: User },
  ],
  NONTEACHING: [
    { label: "Dashboard", path: "/non-teaching-dashboard", icon: LayoutDashboard },
    { label: "My Tasks", path: "/non-teaching/tasks", icon: ClipboardList },
    { label: "Notices", path: "/non-teaching/notices", icon: Bell },
    { label: "Profile", path: "/profile", icon: User },
  ],
  ADMIN: [
    { label: "Dashboard", path: "/admin-dashboard", icon: LayoutDashboard },
    { label: "Manage Users", path: "/admin/approvals", icon: Users },
    { label: "Notices", path: "/admin/notices", icon: Bell },
    { label: "Profile", path: "/profile", icon: User },
  ],
};