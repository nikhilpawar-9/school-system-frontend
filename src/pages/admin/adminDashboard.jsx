import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CheckCircle2, CalendarDays, Users, ShieldCheck } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { updateLeaveStatus } from "../../store/leaveSlice";
import AttendanceLeaveHub from "../../commonComponents/attendanceLeaveHub";
import LeaveRequestsTable from "../../commonComponents/leaveRequestsTable";
import PendingApprovals from "./pendingApprovals";

const normalizeRole = (role = "") => role.toUpperCase().replace("_", "");

export default function AdminDashboard() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const leaves = useSelector((state) => state.leaves.requests);
  const [session, setSession] = useState({ status: "idle" });

  // HOD, Teacher & Non-Teaching requests for Admin to review
  const allStaffRequests = leaves.filter((item) => {
    const role = normalizeRole(item.applicantRole);
    return role === "HOD" || role === "TEACHER" || role === "NONTEACHING";
  });

  const hodPending = allStaffRequests.filter(
    (item) => normalizeRole(item.applicantRole) === "HOD" && item.status === "Pending"
  ).length;

  const totalPending = allStaffRequests.filter(
    (item) => item.status === "Pending"
  ).length;

  const myLeaves = leaves.filter(
    (item) =>
      normalizeRole(item.applicantRole) === "ADMIN" &&
      (!user?.email || item.email === user.email)
  );

  return (
    <div className="space-y-6">
      <AttendanceLeaveHub
        roleKey="ADMIN"
        badgeLabel="Admin Control Hub"
        title="Admin Attendance & Leave Portal"
        subtitle="Track your daily attendance and manage HOD, Teacher, and Non-Teaching leave requests."
        leaveTargetText="records"
        onSessionChange={setSession}
      />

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
            <p className="text-xs font-medium text-slate-500">Pending HOD Leaves</p>
            <p className="text-xl font-bold text-amber-600 mt-1">{hodPending}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">All Pending Leaves</p>
            <p className="text-xl font-bold text-indigo-600 mt-1">{totalPending}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
            <CalendarDays className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Requests</p>
            <p className="text-xl font-bold text-slate-800 mt-1">
              {allStaffRequests.length}
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-100 text-slate-600">
            <Users className="w-5 h-5" />
          </div>
        </div>
      </div>

      <LeaveRequestsTable
        title="HOD, Teacher & Non-Teaching Leave Requests"
        requests={allStaffRequests}
        showApplicant
        onApprove={(id) => dispatch(updateLeaveStatus({ id, status: "Approved" }))}
        onReject={(id) => dispatch(updateLeaveStatus({ id, status: "Rejected" }))}
        emptyMessage="No HOD, Teacher, or Non-Teaching leave requests yet."
      />

      {myLeaves.length > 0 && (
        <LeaveRequestsTable
          title="My Leave Applications"
          requests={myLeaves}
        />
      )}

      {/* Both Pending Requests & Approved Users are inside PendingApprovals */}
      <PendingApprovals />
    </div>
  );
}