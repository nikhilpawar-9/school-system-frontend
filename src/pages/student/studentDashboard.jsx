import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FileText,
  ClipboardEdit,
  CheckCircle2,
  XCircle,
  CalendarDays,
  CalendarPlus,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import AttendanceLeaveHub from "../../commonComponents/attendanceLeaveHub";
import LeaveRequestsTable from "../../commonComponents/leaveRequestsTable";

const normalizeRole = (role = "") => role.toUpperCase().replace("_", "");

export default function StudentDashboard() {
  const { user, getAttendanceSummary } = useAuth();
  const leaves = useSelector((state) => state.leaves.requests);
  const [session, setSession] = useState({ status: "idle" });
  const [presentDays, setPresentDays] = useState(0);

  // Sample recent attendance rows (replace with API data later)
  const [attendanceHistory] = useState([
    { date: "24 Dec, 2026", clockIn: "09:02 am", clockOut: "03:35 pm", status: "Present" },
    { date: "23 Dec, 2026", clockIn: "09:10 am", clockOut: "03:30 pm", status: "Present" },
    { date: "22 Dec, 2026", clockIn: "—", clockOut: "—", status: "Leave" },
    { date: "21 Dec, 2026", clockIn: "09:28 am", clockOut: "01:15 pm", status: "Half Day" },
  ]);

  useEffect(() => {
    if (!user?.id) return;
    getAttendanceSummary()
      .then((data) => setPresentDays(data.presentDays ?? 0))
      .catch((err) => console.error("Attendance summary error:", err.message));
  }, [user?.id, session.status]);

  const myLeaves = leaves.filter(
    (item) =>
      (!item.applicantRole || normalizeRole(item.applicantRole) === "STUDENT") &&
      (!user?.email || item.email === user.email)
  );

  return (
    <div className="space-y-6">
      <AttendanceLeaveHub
        roleKey="STUDENT"
        badgeLabel="Real-Time Attendance Hub"
        title="Student Attendance & Leave Portal"
        subtitle="Track your daily clock-in and clock-out times, view attendance records, apply for leave, and access your academic forms."
        leaveTargetText="Teacher approval"
        onSessionChange={setSession}
      />

      {/* Attendance Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Status Today</p>
            <p className="text-xl font-bold text-slate-800 mt-1">
              {session.status === "idle" ? "Absent" : "Present"}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Present Days</p>
            <p className="text-xl font-bold text-slate-800 mt-1">
              {presentDays} {presentDays === 1 ? "Day" : "Days"}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
            <CalendarDays className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Leave Requests</p>
            <p className="text-xl font-bold text-slate-800 mt-1">{myLeaves.length}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
            <CalendarPlus className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Absent Days</p>
            <p className="text-xl font-bold text-slate-800 mt-1">1 Day</p>
          </div>
          <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
            <XCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Quick Access Forms + Recent Attendance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-4">
          <Link
            to="/student/admission"
            className="block bg-white rounded-xl border border-slate-200 p-5 hover:border-indigo-400 hover:shadow-sm transition group"
          >
            <div className="flex items-start justify-between">
              <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
                <FileText className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition" />
            </div>
            <h3 className="font-semibold text-slate-800 mt-3">Admission Form</h3>
            <p className="text-xs text-slate-500 mt-1">
              Complete or review your school admission details and documents.
            </p>
          </Link>

          <Link
            to="/student/exam-form"
            className="block bg-white rounded-xl border border-slate-200 p-5 hover:border-indigo-400 hover:shadow-sm transition group"
          >
            <div className="flex items-start justify-between">
              <div className="p-2.5 rounded-xl bg-sky-50 text-sky-600">
                <ClipboardEdit className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 transition" />
            </div>
            <h3 className="font-semibold text-slate-800 mt-3">Exam Form</h3>
            <p className="text-xs text-slate-500 mt-1">
              Submit your semester/unit examination registration form.
            </p>
          </Link>
        </div>

        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Recent Attendance</h3>
            <span className="text-xs text-slate-500">Last 4 days</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Clock In</th>
                  <th className="px-5 py-3">Clock Out</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attendanceHistory.map((row) => (
                  <tr key={row.date} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3 font-medium text-slate-800">{row.date}</td>
                    <td className="px-5 py-3 text-slate-600">{row.clockIn}</td>
                    <td className="px-5 py-3 text-slate-600">{row.clockOut}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          row.status === "Present"
                            ? "bg-emerald-100 text-emerald-700"
                            : row.status === "Leave"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-sky-100 text-sky-700"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Student's Own Leave Applications */}
      <LeaveRequestsTable
        title="My Leave Applications"
        requests={myLeaves}
        emptyMessage="You have not applied for any leave yet."
      />
    </div>
  );
}