import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CheckCircle2, CalendarDays, Users, XCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { updateLeaveStatus } from "../../store/leaveSlice";
import AttendanceLeaveHub from "../../commonComponents/attendanceLeaveHub";
import LeaveRequestsTable from "../../commonComponents/leaveRequestsTable";

const normalizeRole = (role = "") => role.toUpperCase().replace("_", "");

export default function TeacherDashboard() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const leaves = useSelector((state) => state.leaves.requests);
  const [session, setSession] = useState({ status: "idle" });

  // Only Student leave requests appear for Teachers to approve/reject
  const studentLeaveRequests = leaves.filter(
    (item) => !item.applicantRole || normalizeRole(item.applicantRole) === "STUDENT"
  );

  // Teacher's own leave requests
  const myLeaves = leaves.filter(
    (item) =>
      normalizeRole(item.applicantRole) === "TEACHER" &&
      (!user?.email || item.email === user.email)
  );

  const pendingCount = studentLeaveRequests.filter(
    (item) => item.status === "Pending"
  ).length;

  return (
    <div className="space-y-6">
      <AttendanceLeaveHub
        roleKey="TEACHER"
        badgeLabel="Faculty Attendance Hub"
        title="Teacher Attendance & Leave Portal"
        subtitle="Track your daily clock-in and clock-out times, apply for your own leave, and review student leave applications."
        leaveTargetText="HOD & Admin approval"
        onSessionChange={setSession}
      />

      {/* Summary Stat Cards */}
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
            <p className="text-xs font-medium text-slate-500">Pending Student Leaves</p>
            <p className="text-xl font-bold text-amber-600 mt-1">{pendingCount}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
            <CalendarDays className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Student Leaves</p>
            <p className="text-xl font-bold text-slate-800 mt-1">
              {studentLeaveRequests.length}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">My Leave Requests</p>
            <p className="text-xl font-bold text-slate-800 mt-1">{myLeaves.length}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
            <XCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Incoming Student Leave Requests */}
      <LeaveRequestsTable
        title="Student Leave Requests"
        requests={studentLeaveRequests}
        showApplicant
        onApprove={(id) => dispatch(updateLeaveStatus({ id, status: "Approved" }))}
        onReject={(id) => dispatch(updateLeaveStatus({ id, status: "Rejected" }))}
        emptyMessage="No student leave applications submitted yet."
      />

      {/* Teacher's Own Leave Applications */}
      {myLeaves.length > 0 && (
        <LeaveRequestsTable
          title="My Leave Applications"
          requests={myLeaves}
        />
      )}
    </div>
  );
}