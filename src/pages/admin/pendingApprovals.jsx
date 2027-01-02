import { useState } from "react";
import { useSelector } from "react-redux";
import {
  RQGetPendingUsers,
  RQGetApprovedUsers,
  RQUpdateUserStatusAPI,
} from "../../reactQuery/apis";

export default function PendingApprovals() {
  const token = useSelector((state) => state.auth.tokenData);

  const [actionId, setActionId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [message, setMessage] = useState("");

  const {
    data: pendingData,
    isLoading: loading,
    error: pendingError,
    refetch: fetchRequests,
  } = RQGetPendingUsers(token);

  const {
    data: approvedData,
    isLoading: approvedLoading,
    error: approvedQueryError,
    refetch: fetchApprovedUsers,
  } = RQGetApprovedUsers(token);

  const { mutate: updateStatusRequest } = RQUpdateUserStatusAPI({
    onSuccess: (_data, variables) => {
      setMessage(
        variables.status === "approve"
          ? "User approved successfully."
          : "User request rejected."
      );
      fetchRequests();
      if (variables.status === "approve") {
        fetchApprovedUsers();
      }
      setActionId(null);
    },
    onError: (err) => {
      setActionError(err.message || "Failed to update user status.");
      setActionId(null);
    },
  });

  const requests = Array.isArray(pendingData) ? pendingData : [];
  const approvedUsers = Array.isArray(approvedData)
    ? approvedData
    : approvedData?.users || approvedData?.data || [];

  const error =
    actionError ||
    (pendingError
      ? pendingError.message || "Could not load registration requests."
      : "");
  const approvedError = approvedQueryError
    ? approvedQueryError.message || "Could not load approved users."
    : "";

  const handleAction = (id, role, status) => {
    setActionId(id);
    setActionError("");
    setMessage("");
    updateStatusRequest({
      token,
      userId: id,
      status,
      formData: { role, status },
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800">
            Pending Registration Requests
          </h2>
          <button
            onClick={() => fetchRequests()}
            className="text-sm px-3 py-1.5 rounded border border-slate-300 hover:bg-slate-50 cursor-pointer"
          >
            Refresh
          </button>
        </div>

        {error && (
          <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-3">
            {error}
          </p>
        )}
        {message && (
          <p className="bg-green-100 text-green-700 text-sm p-2 rounded mb-3">
            {message}
          </p>
        )}

        {loading ? (
          <p className="text-sm text-slate-500">Loading requests...</p>
        ) : requests.length === 0 ? (
          <p className="text-sm text-slate-500">
            No pending registration requests.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b text-slate-600">
                  <th className="py-2 px-3">Name</th>
                  <th className="py-2 px-3">Email</th>
                  <th className="py-2 px-3">Role</th>
                  <th className="py-2 px-3">Mobile</th>
                  <th className="py-2 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((u) => (
                  <tr key={u.id} className="border-b hover:bg-slate-50">
                    <td className="py-2 px-3 font-medium">
                      {u.fullname || u.fullName || u.username || "-"}
                    </td>
                    <td className="py-2 px-3">{u.email}</td>
                    <td className="py-2 px-3 capitalize">{u.role}</td>
                    <td className="py-2 px-3">{u.mobileNo || "-"}</td>
                    <td className="py-2 px-3 text-right space-x-2">
                      <button
                        disabled={actionId === u.id}
                        onClick={() => handleAction(u.id, u.role, "approve")}
                        className="px-3 py-1 rounded bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-xs font-medium cursor-pointer"
                      >
                        Approve
                      </button>
                      <button
                        disabled={actionId === u.id}
                        onClick={() => handleAction(u.id, u.role, "reject")}
                        className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white text-xs font-medium cursor-pointer"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Active / Approved Users
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Total approved users: {approvedUsers.length}
            </p>
          </div>
          <button
            onClick={() => fetchApprovedUsers()}
            className="text-sm px-3 py-1.5 rounded border border-slate-300 hover:bg-slate-50 cursor-pointer"
          >
            Refresh
          </button>
        </div>

        {approvedError && (
          <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-3">
            {approvedError}
          </p>
        )}

        {approvedLoading ? (
          <p className="text-sm text-slate-500">Loading approved users...</p>
        ) : approvedUsers.length === 0 ? (
          <p className="text-sm text-slate-500">No approved users found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b text-slate-600">
                  <th className="py-2 px-3">Name</th>
                  <th className="py-2 px-3">Email</th>
                  <th className="py-2 px-3">Role</th>
                  <th className="py-2 px-3">Mobile</th>
                  <th className="py-2 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {approvedUsers.map((u, idx) => (
                  <tr
                    key={u.id || u.email || idx}
                    className="border-b hover:bg-slate-50"
                  >
                    <td className="py-2 px-3 font-medium">
                      {u.fullname || u.fullName || u.username || "-"}
                    </td>
                    <td className="py-2 px-3">{u.email}</td>
                    <td className="py-2 px-3 capitalize">{u.role}</td>
                    <td className="py-2 px-3">{u.mobileNo || u.mobile || "-"}</td>
                    <td className="py-2 px-3 text-right">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}