import { useState } from "react";
import { useSelector } from "react-redux";
import { CheckCircle2, CalendarDays } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import AttendanceLeaveHub from "../../commonComponents/attendanceLeaveHub";
import LeaveRequestsTable from "../../commonComponents/leaveRequestsTable";

export default function NonTeachingDashboard() {
  const { user } = useAuth();
  const leaves = useSelector((state) => state.leaves.requests);
  const [session, setSession] = useState({ status: "idle" });

  const myLeaves = leaves.filter(
    (item) =>
      (item.applicantRole === "NON_TEACHING" || item.applicantRole === "NONTEACHING") &&
      (!user?.email || item.email === user.email)
  );

  return (
    <div className="space-y-6">
      <AttendanceLeaveHub
        roleKey="NON_TEACHING"
        badgeLabel="Staff Attendance Hub"
        title="Non-Teaching Staff Attendance & Leave Portal"
        subtitle="Track your daily clock-in and clock-out times and apply for leave."
        leaveTargetText="HOD & Admin approval"
        onSessionChange={setSession}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            <p className="text-xs font-medium text-slate-500">My Leave Requests</p>
            <p className="text-xl font-bold text-slate-800 mt-1">{myLeaves.length}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
            <CalendarDays className="w-5 h-5" />
          </div>
        </div>
      </div>

      <LeaveRequestsTable
        title="My Leave Applications"
        requests={myLeaves}
        emptyMessage="You have not applied for any leave yet."
      />
    </div>
  );
}