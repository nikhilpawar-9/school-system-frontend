import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CheckCircle2, CalendarDays, Users, XCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { updateLeaveStatus } from "../../store/leaveSlice";
import AttendanceLeaveHub from "../../commonComponents/attendanceLeaveHub";
import LeaveRequestsTable from "../../commonComponents/leaveRequestsTable";

const normalizeRole = (role = "") => role.toUpperCase().replace("_", "");

export default function HodDashboard() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const leaves = useSelector((state) => state.leaves.requests);
  const [session, setSession] = useState({ status: "idle" });

  // Teacher & Non-Teaching requests for HOD to review
  const staffLeaveRequests = leaves.filter((item) => {
    const role = normalizeRole(item.applicantRole);
    return role === "TEACHER" || role === "NONTEACHING";
  });

  // HOD's own leave requests
  const myLeaves = leaves.filter(
    (item) =>
      normalizeRole(item.applicantRole) === "HOD" &&
      (!user?.email || item.email === user.email)
  );

  const pendingCount = staffLeaveRequests.filter(
    (item) => item.status === "Pending"
  ).length;

  return (
    <div className="space-y-6">
      <AttendanceLeaveHub
        roleKey="HOD"
        badgeLabel="HOD Attendance Hub"
        title="HOD Attendance & Leave Portal"
        subtitle="Track your daily attendance, apply for leave, and review Teacher & Non-Teaching leave requests."
        leaveTargetText="Admin approval"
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
            <p className="text-xs font-medium text-slate-500">Pending Staff Leaves</p>
            <p className="text-xl font-bold text-amber-600 mt-1">{pendingCount}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
            <CalendarDays className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Staff Leaves</p>
            <p className="text-xl font-bold text-slate-800 mt-1">
              {staffLeaveRequests.length}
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

      <LeaveRequestsTable
        title="Teacher & Non-Teaching Leave Requests"
        requests={staffLeaveRequests}
        showApplicant
        onApprove={(id) => dispatch(updateLeaveStatus({ id, status: "Approved" }))}
        onReject={(id) => dispatch(updateLeaveStatus({ id, status: "Rejected" }))}
        emptyMessage="No Teacher or Non-Teaching leave requests yet."
      />

      {myLeaves.length > 0 && (
        <LeaveRequestsTable
          title="My Leave Applications"
          requests={myLeaves}
        />
      )}
    </div>
  );
}