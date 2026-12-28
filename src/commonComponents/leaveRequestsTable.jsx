import { Check, X } from "lucide-react";

export default function LeaveRequestsTable({
  title,
  requests,
  showApplicant = false,
  onApprove,
  onReject,
  emptyMessage = "No leave applications submitted yet.",
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-200">
        <h3 className="font-semibold text-slate-800">{title}</h3>
      </div>

      {requests.length === 0 ? (
        <p className="p-6 text-sm text-slate-500">{emptyMessage}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {showApplicant && <th className="px-5 py-3">Applicant</th>}
                {showApplicant && <th className="px-5 py-3">Role</th>}
                <th className="px-5 py-3">From</th>
                <th className="px-5 py-3">To</th>
                <th className="px-5 py-3">Reason</th>
                <th className="px-5 py-3">Status</th>
                {(onApprove || onReject) && (
                  <th className="px-5 py-3 text-right">Action</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  {showApplicant && (
                    <td className="px-5 py-3">
                      <p className="font-medium text-slate-800">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.email}</p>
                    </td>
                  )}
                  {showApplicant && (
                    <td className="px-5 py-3">
                      <span className="inline-flex px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700">
                        {item.applicantRole || "STUDENT"}
                      </span>
                    </td>
                  )}
                  <td className="px-5 py-3 text-slate-600">{item.fromDate}</td>
                  <td className="px-5 py-3 text-slate-600">{item.toDate}</td>
                  <td className="px-5 py-3 text-slate-600 max-w-xs">{item.reason}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.status === "Approved"
                          ? "bg-emerald-100 text-emerald-700"
                          : item.status === "Rejected"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  {(onApprove || onReject) && (
                    <td className="px-5 py-3 text-right">
                      {item.status === "Pending" ? (
                        <div className="inline-flex gap-2">
                          <button
                            onClick={() => onApprove?.(item.id)}
                            className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                            title="Approve"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onReject?.(item.id)}
                            className="p-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 cursor-pointer"
                            title="Reject"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">Done</span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}