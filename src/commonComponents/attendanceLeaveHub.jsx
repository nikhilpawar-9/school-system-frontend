import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Clock, CalendarPlus, AlertCircle, X } from "lucide-react";
import { RQClockInAPI, RQClockOutAPI } from "../reactQuery/apis";
import { addLeaveRequest } from "../store/leaveSlice";

const formatClock = (date) =>
  date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

export default function AttendanceLeaveHub({
  roleKey,
  badgeLabel,
  title,
  subtitle,
  leaveTargetText = "approval",
  onSessionChange,
}) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.tokenData);
  const storageKey = `${roleKey.toLowerCase()}_attendance`;

  const [currentTime, setCurrentTime] = useState(new Date());
  const [apiError, setApiError] = useState("");

  const [status, setStatus] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return saved?.status || "idle";
    } catch {
      return "idle";
    }
  });
  const [clockInTime, setClockInTime] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return saved?.clockInTime || null;
    } catch {
      return null;
    }
  });
  const [clockOutTime, setClockOutTime] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return saved?.clockOutTime || null;
    } catch {
      return null;
    }
  });

  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [leaveForm, setLeaveForm] = useState({
    fromDate: "",
    toDate: "",
    reason: "",
  });
  const [leaveMessage, setLeaveMessage] = useState("");

  const { mutate: clockInRequest, isPending: isClockingIn } = RQClockInAPI({
    onSuccess: (res) => {
      const serverInTime = res?.clockInTime || new Date().toISOString();
      setStatus("clocked_in");
      setClockInTime(serverInTime);
      setClockOutTime(null);

      localStorage.setItem(
        storageKey,
        JSON.stringify({
          status: "clocked_in",
          clockInTime: serverInTime,
          clockOutTime: null,
        })
      );
    },
    onError: (err) => {
      setApiError(err.message || "Clock-in failed.");
    },
  });

  const { mutate: clockOutRequest, isPending: isClockingOut } = RQClockOutAPI({
    onSuccess: (res) => {
      const serverOutTime = res?.clockOutTime || new Date().toISOString();
      const serverInTime = res?.clockInTime || clockInTime;
      setStatus("clocked_out");
      setClockInTime(serverInTime);
      setClockOutTime(serverOutTime);

      localStorage.setItem(
        storageKey,
        JSON.stringify({
          status: "clocked_out",
          clockInTime: serverInTime,
          clockOutTime: serverOutTime,
        })
      );
    },
    onError: (err) => {
      setApiError(err.message || "Clock-out failed.");
    },
  });

  const apiLoading = isClockingIn || isClockingOut;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (onSessionChange) {
      onSessionChange({ status, clockInTime, clockOutTime });
    }
  }, [status, clockInTime, clockOutTime, onSessionChange]);

  const handleClockIn = () => {
    setApiError("");
    clockInRequest({
      token,
      formData: { id: user?.id, role: roleKey },
    });
  };

  const handleClockOut = () => {
    setApiError("");
    clockOutRequest({
      token,
      formData: { id: user?.id, role: roleKey },
    });
  };

  const getWorkedDuration = () => {
    if (!clockInTime) return "00h 00m 00s";
    const start = new Date(clockInTime).getTime();
    const end = clockOutTime ? new Date(clockOutTime).getTime() : currentTime.getTime();
    const totalSeconds = Math.max(0, Math.floor((end - start) / 1000));

    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${hrs}h ${mins}m ${secs}s`;
  };

  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    if (!leaveForm.fromDate || !leaveForm.toDate || !leaveForm.reason.trim()) return;

    const newLeave = {
      id: Date.now(),
      name: user?.fullname || user?.fullName || roleKey,
      email: user?.email || "",
      applicantRole: roleKey,
      fromDate: leaveForm.fromDate,
      toDate: leaveForm.toDate,
      reason: leaveForm.reason.trim(),
      status: "Pending",
      appliedAt: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    dispatch(addLeaveRequest(newLeave));
    setLeaveMessage(`Leave application sent for ${leaveTargetText}.`);
    setLeaveForm({ fromDate: "", toDate: "", reason: "" });
    setTimeout(() => {
      setShowLeaveModal(false);
      setLeaveMessage("");
    }, 1000);
  };

  const todayDateLabel = currentTime.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

  const statusBadge = {
    idle: { label: "Not clocked in yet", dot: "bg-slate-400", text: "text-slate-300" },
    clocked_in: { label: "Clocked in", dot: "bg-emerald-400", text: "text-emerald-400" },
    clocked_out: { label: "Clocked out for today", dot: "bg-sky-400", text: "text-sky-400" },
  }[status];

  return (
    <>
      <div className="bg-[#161e2e] text-white rounded-2xl p-6 sm:p-8 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-md bg-sky-500/15 text-sky-300 border border-sky-400/30">
              {badgeLabel}
            </span>
            <span className="text-sm text-slate-300">{todayDateLabel}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold leading-tight">{title}</h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl">
            Welcome{user?.fullname || user?.fullName ? `, ${user.fullname || user.fullName}` : ""}.{" "}
            {subtitle}
          </p>

          <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-amber-200 bg-amber-500/10 border border-amber-400/30 rounded-xl px-4 py-2.5">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Auto-Cutoff: <strong className="text-amber-300">05:00 PM</strong> (missed
              clock-out may be marked as Absent Day)
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Current System Time (IST)
            </p>
            <p className="text-3xl font-bold tracking-tight mt-1 tabular-nums">
              {formatClock(currentTime)}
            </p>
            <div className="flex items-center gap-2 mt-1.5 text-xs">
              <span className={`w-2 h-2 rounded-full ${statusBadge.dot}`} />
              <span className={statusBadge.text}>
                {statusBadge.label}
                {status === "clocked_out" && clockOutTime
                  ? ` at ${formatClock(new Date(clockOutTime))}`
                  : status === "clocked_in" && clockInTime
                  ? ` at ${formatClock(new Date(clockInTime))}`
                  : ""}
              </span>
              {clockInTime && (
                <span className="text-slate-400">({getWorkedDuration()})</span>
              )}
            </div>
          </div>

          {apiError && (
            <p className="text-xs text-rose-300 bg-rose-500/10 border border-rose-400/30 rounded-lg px-3 py-2">
              {apiError}
            </p>
          )}

          <div className="space-y-2.5">
            {status === "idle" && (
              <button
                onClick={handleClockIn}
                disabled={apiLoading}
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Clock className="w-4 h-4" />
                {isClockingIn ? "Clocking In..." : "Clock In"}
              </button>
            )}

            {status === "clocked_in" && (
              <button
                onClick={handleClockOut}
                disabled={apiLoading}
                className="w-full py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Clock className="w-4 h-4" />
                {isClockingOut ? "Clocking Out..." : "Clock Out"}
              </button>
            )}

            {status === "clocked_out" && (
              <button
                onClick={handleClockIn}
                disabled={apiLoading}
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Clock className="w-4 h-4" />
                {isClockingIn ? "Clocking In..." : "Clock In Again"}
              </button>
            )}

            <button
              onClick={() => setShowLeaveModal(true)}
              className="w-full py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <CalendarPlus className="w-3.5 h-3.5" />
              Apply Leave
            </button>
          </div>
        </div>
      </div>

      {showLeaveModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800">Apply for Leave</h3>
              <button
                onClick={() => setShowLeaveModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {leaveMessage && (
              <p className="bg-emerald-50 text-emerald-700 text-sm p-2.5 rounded-lg">
                {leaveMessage}
              </p>
            )}

            <form onSubmit={handleLeaveSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    From Date
                  </label>
                  <input
                    type="date"
                    required
                    value={leaveForm.fromDate}
                    onChange={(e) =>
                      setLeaveForm({ ...leaveForm, fromDate: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    To Date
                  </label>
                  <input
                    type="date"
                    required
                    value={leaveForm.toDate}
                    onChange={(e) =>
                      setLeaveForm({ ...leaveForm, toDate: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Reason
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Enter reason for leave..."
                  value={leaveForm.reason}
                  onChange={(e) =>
                    setLeaveForm({ ...leaveForm, reason: e.target.value })
                  }
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLeaveModal(false)}
                  className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg cursor-pointer"
                >
                  Submit Leave
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}