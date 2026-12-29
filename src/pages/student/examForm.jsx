import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ClipboardEdit,
  ArrowLeft,
  IndianRupee,
  CheckCircle2,
  Clock,
} from "lucide-react";

function ExamForm() {
  const [formData, setFormData] = useState({
    studentId: "",
    studentName: "",
    standard: "",
    examName: "",
    year: "2026",
    subjects: "",
    examFee: 0,
    paymentStatus: "pending",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    let updated = { ...formData, [name]: value };

    if (name === "standard") {
      if (["5th", "6th", "7th", "8th"].includes(value)) updated.examFee = 300;
      else if (["9th", "10th"].includes(value)) updated.examFee = 500;
      else if (["11th", "12th"].includes(value)) updated.examFee = 800;
      else updated.examFee = 0;
    }

    setSubmitted(false);
    setFormData(updated);
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form Data:", formData);
    setSubmitted(true);
  }

  const inputClass =
    "w-full px-3.5 py-2.5 text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition";
  const labelClass = "block text-xs font-semibold text-slate-700 mb-1.5";

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
            <ClipboardEdit className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Exam Form</h1>
            <p className="text-sm text-slate-500">
              Student Examination Registration • Academic Year 2026
            </p>
          </div>
        </div>

        <Link
          to="/student-dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>

      {/* Success Banner */}
      {submitted && (
        <div className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-4 py-3 rounded-xl">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          Exam form submitted successfully!
        </div>
      )}

      {/* Main Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/60">
          <h2 className="text-base font-semibold text-slate-800">
            Examination Details
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Fill in all required fields marked with{" "}
            <span className="text-rose-500">*</span>. Exam fee is calculated
            automatically based on your standard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Student ID */}
            <div>
              <label className={labelClass}>
                Student ID <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="studentId"
                placeholder="e.g. STD1234"
                value={formData.studentId}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Student Name */}
            <div>
              <label className={labelClass}>
                Student Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="studentName"
                placeholder="Enter full name"
                value={formData.studentName}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Standard */}
            <div>
              <label className={labelClass}>
                Standard <span className="text-rose-500">*</span>
              </label>
              <select
                name="standard"
                value={formData.standard}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Standard</option>
                {[
                  "5th",
                  "6th",
                  "7th",
                  "8th",
                  "9th",
                  "10th",
                  "11th",
                  "12th",
                ].map((std) => (
                  <option key={std} value={std}>
                    {std} Std
                  </option>
                ))}
              </select>
            </div>

            {/* Exam Name */}
            <div>
              <label className={labelClass}>
                Exam Name <span className="text-rose-500">*</span>
              </label>
              <select
                name="examName"
                value={formData.examName}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Exam</option>
                <option value="Unit Test 1">Unit Test</option>
                <option value="Midterm Exam">Midterm Exam</option>
                <option value="Final Exam">Final Exam</option>
              </select>
            </div>

            {/* Year */}
            <div>
              <label className={labelClass}>
                Academic Year <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="year"
                placeholder="e.g. 2026"
                value={formData.year}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            {/* Payment Status */}
            <div>
              <label className={labelClass}>Payment Status</label>
              <select
                name="paymentStatus"
                value={formData.paymentStatus}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>

          {/* Subjects (Full Width) */}
          <div>
            <label className={labelClass}>
              Subjects <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="subjects"
              placeholder="e.g. Physics, Chemistry, Maths"
              value={formData.subjects}
              onChange={handleChange}
              className={inputClass}
              required
            />
            <p className="text-xs text-slate-400 mt-1">
              Enter subject names separated by commas.
            </p>
          </div>

          {/* Fee Summary Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                <IndianRupee className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Total Exam Fee
                </p>
                <p className="text-xl font-bold text-slate-800">
                  ₹ {formData.examFee}
                </p>
              </div>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium w-fit ${
                formData.paymentStatus === "paid"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {formData.paymentStatus === "paid" ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <Clock className="w-3.5 h-3.5" />
              )}
              {formData.paymentStatus === "paid" ? "Paid" : "Payment Pending"}
            </span>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2 border-t border-slate-100">
            <Link
              to="/student-dashboard"
              className="px-5 py-2.5 text-sm font-medium text-center text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition cursor-pointer"
            >
              Submit Exam Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ExamForm;