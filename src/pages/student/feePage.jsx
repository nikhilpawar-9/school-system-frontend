import { useState } from "react";
import { Link } from "react-router-dom";
const API_URL = import.meta.env.VITE_API_URL;

function FeePage() {
  const [formData, setFormData] = useState({
    studentId: "",
    standard: "",
    academicYear: "",
    tuitionFee: "",
    gymFee: "",
    annualFee: "",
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

    if (
      !formData.studentId ||
      !formData.standard ||
      !formData.academicYear ||
      !formData.tuitionFee ||
      !formData.gymFee ||
      !formData.annualFee ||
      !formData.totalAmount ||
      !formData.paidAmount
    ) {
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
          standard: Number(formData.standard),
          academicYear: formData.academicYear,
          tuitionFee: Number(formData.tuitionFee),
          gymFee: Number(formData.gymFee),
          annualFee: Number(formData.annualFee),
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
        standard: "",
        academicYear: "",
        tuitionFee: "",
        gymFee: "",
        annualFee: "",
        totalAmount: "",
        paidAmount: "",
      });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 via-blue-50 to-slate-200 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl border border-slate-200/80 transition-all duration-300">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            Fee Payment
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Master School System
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <p className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-2.5 rounded-xl mb-4 transition-all duration-200">
            <svg
              className="w-4 h-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {error}
          </p>
        )}

        {/* Success Alert */}
        {success && (
          <p className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-4 py-2.5 rounded-xl mb-4 transition-all duration-200">
            <svg
              className="w-4 h-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {success}
          </p>
        )}

        {/* Form (Vertical Layout) */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="group">
            <label className="block text-sm font-medium text-slate-700 mb-1.5 transition-colors">
              Student ID
            </label>
            <input
              type="text"
              name="studentId"
              placeholder="Student ID"
              value={formData.studentId}
              onChange={handleChange}
              className="w-full bg-slate-50 focus:bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none hover:border-blue-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200"
            />
          </div>

          <div className="group">
            <label className="block text-sm font-medium text-slate-700 mb-1.5 transition-colors">
              Standard
            </label>
            <input
              type="number"
              name="standard"
              placeholder="Standard"
              value={formData.standard}
              onChange={handleChange}
              className="w-full bg-slate-50 focus:bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none hover:border-blue-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200"
            />
          </div>

          <div className="group">
            <label className="block text-sm font-medium text-slate-700 mb-1.5 transition-colors">
              Academic Year
            </label>
            <input
              type="text"
              name="academicYear"
              placeholder="Academic Year (e.g. 2026-27)"
              value={formData.academicYear}
              onChange={handleChange}
              className="w-full bg-slate-50 focus:bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none hover:border-blue-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200"
            />
          </div>

          <div className="group">
            <label className="block text-sm font-medium text-slate-700 mb-1.5 transition-colors">
              Tuition Fee
            </label>
            <input
              type="number"
              name="tuitionFee"
              placeholder="Tuition Fee"
              value={formData.tuitionFee}
              onChange={handleChange}
              className="w-full bg-slate-50 focus:bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none hover:border-blue-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200"
            />
          </div>

          <div className="group">
            <label className="block text-sm font-medium text-slate-700 mb-1.5 transition-colors">
              Gym Fee
            </label>
            <input
              type="number"
              name="gymFee"
              placeholder="Gym Fee"
              value={formData.gymFee}
              onChange={handleChange}
              className="w-full bg-slate-50 focus:bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none hover:border-blue-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200"
            />
          </div>

          <div className="group">
            <label className="block text-sm font-medium text-slate-700 mb-1.5 transition-colors">
              Annual Fee
            </label>
            <input
              type="number"
              name="annualFee"
              placeholder="Annual Fee"
              value={formData.annualFee}
              onChange={handleChange}
              className="w-full bg-slate-50 focus:bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none hover:border-blue-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200"
            />
          </div>

          <div className="group">
            <label className="block text-sm font-medium text-slate-700 mb-1.5 transition-colors">
              Total Amount
            </label>
            <input
              type="number"
              name="totalAmount"
              placeholder="Total Amount"
              value={formData.totalAmount}
              onChange={handleChange}
              className="w-full bg-slate-50 focus:bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none hover:border-blue-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200"
            />
          </div>

          <div className="group">
            <label className="block text-sm font-medium text-slate-700 mb-1.5 transition-colors">
              Paid Amount
            </label>
            <input
              type="number"
              name="paidAmount"
              placeholder="Paid Amount"
              value={formData.paidAmount}
              onChange={handleChange}
              className="w-full bg-slate-50 focus:bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none hover:border-blue-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all duration-200"
            />
          </div>

          <button
            type="submit"
            className="group w-full bg-[#191d52] hover:bg-[#252b70] active:scale-[0.98] text-white font-semibold py-3 rounded-xl text-sm shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            <span>Pay Fee</span>
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-sm text-center text-slate-600 mt-6">
          Back to{" "}
          <Link
            to="/student-dashboard"
            className="text-blue-600 hover:text-blue-800 hover:underline font-semibold transition-colors"
          >
            Dashboard
          </Link>
        </p>
      </div>
      
    </div>
  );
}
export default FeePage;