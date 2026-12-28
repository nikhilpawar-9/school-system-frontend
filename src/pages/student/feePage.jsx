import { useState } from "react";
import { Link } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;

function FeePage() {
  const [formData, setFormData] = useState({
    studentId: "",
    totalAmount: "",
    paidAmount: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError("");
    setSuccess("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!formData.studentId || !formData.totalAmount || !formData.paidAmount) {
      setError("Please fill all fields.");
      return;
    }

    const total = Number(formData.totalAmount);
    const paid = Number(formData.paidAmount);
    const balance = total - paid;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${API_URL}/fees`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({
          studentId: formData.studentId,
          totalAmount: total,
          paidAmount: paid,
          balance: balance,
        }),
      });

      if (!res.ok) {
        throw new Error("Fee payment failed!");
      }

      setSuccess(`${paid} fee paid successfully pending Balance: ${balance}`);
      setFormData({
        studentId: "",
        totalAmount: "",
        paidAmount: "",
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">
          Fee Payment
        </h2>
        <p className="text-sm text-center text-gray-500 mb-5">
          Master School System
        </p>

        {error && (
          <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4">
            {error}
          </p>
        )}

        {success && (
          <p className="bg-green-100 text-green-700 text-sm p-2 rounded mb-4">
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="studentId"
            placeholder="Student ID"
            value={formData.studentId}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
          />

          <input
            type="number"
            name="totalAmount"
            placeholder="Total Amount"
            value={formData.totalAmount}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
          />

          <input
            type="number"
            name="paidAmount"
            placeholder="Paid Amount"
            value={formData.paidAmount}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded text-sm transition"
          >
            Pay Fee
          </button>
        </form>
        <p className="text-sm text-center text-gray-600 mt-4">
          Back to{" "}
          <Link
            to="/student-dashboard"
            className="text-blue-600 hover:underline font-medium"
          >
            Dashboard
          </Link>
        </p>
      </div>
    </div>
  );
}
export default FeePage;
