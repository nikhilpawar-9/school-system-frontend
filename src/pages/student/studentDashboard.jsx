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

const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (isoStr) => {
  if (!isoStr) return "—";
  return new Date(isoStr).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const formatStatus = (status) => {
  if (!status) return "Not Marked";
  if (status === "HALF_DAY") return "Half Day";
  return status.charAt(0) + status.slice(1).toLowerCase();
};

const getStatusBadgeClass = (status) => {
  switch (status) {
    case "PRESENT":
      return "bg-emerald-100 text-emerald-700";
    case "LEAVE":
    case "PENDING":
      return "bg-amber-100 text-amber-700";
    case "HALF_DAY":
      return "bg-sky-100 text-sky-700";
    case "ABSENT":
      return "bg-rose-100 text-rose-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
};

export default function StudentDashboard() {
  const { user, getAttendanceSummary } = useAuth();
  const leaves = useSelector((state) => state.leaves.requests);
  const [session, setSession] = useState({ status: "idle" });
  const [presentDays, setPresentDays] = useState(0);
  const [todayRecord, setTodayRecord] = useState(null);
  const [records, setRecords] = useState([]);
  const [loadingAttendance, setLoadingAttendance] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    setLoadingAttendance(true);
    getAttendanceSummary("STUDENT")
      .then((data) => {
        setPresentDays(data.presentDays ?? 0);
        setTodayRecord(data.todayRecord ?? null);
        setRecords(Array.isArray(data.records) ? data.records : []);
      })
      .catch((err) => console.error("Attendance summary error:", err.message))
      .finally(() => setLoadingAttendance(false));
  }, [user?.id, session.status]);

  const myLeaves = leaves.filter(
    (item) =>
      (!item.applicantRole || normalizeRole(item.applicantRole) === "STUDENT") &&
      (!user?.email || item.email === user.email)
  );

  const statusTodayLabel = todayRecord?.status
    ? formatStatus(todayRecord.status)
    : session.status === "idle"
    ? "Absent"
    : "Pending";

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
              {statusTodayLabel}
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
            <span className="text-xs text-slate-500">
              {records.length === 1 ? "Last 1 day" : `Last ${records.length} days`}
            </span>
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
                {loadingAttendance ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-6 text-center text-slate-400">
                      Loading attendance records...
                    </td>
                  </tr>
                ) : records.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-6 text-center text-slate-400">
                      No attendance records yet.
                    </td>
                  </tr>
                ) : (
                  records.map((row) => (
                    <tr key={row.id || row.date} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3 font-medium text-slate-800">
                        {formatDate(row.date)}
                      </td>
                      <td className="px-5 py-3 text-slate-600">
                        {formatTime(row.clockInTime)}
                      </td>
                      <td className="px-5 py-3 text-slate-600">
                        {formatTime(row.clockOutTime)}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeClass(
                            row.status
                          )}`}
                        >
                          {formatStatus(row.status)}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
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