import React, { useState } from "react";

function ExamForm() {
  const [formData, setFormData] = useState({
    studentId: "",
    studentName: "",
    standard: "",
    examName: "",
    year: "",
    subjects: "",
    examFee: 0,
    paymentStatus: "pending",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    let updated = { ...formData, [name]: value };

    if (name === "standard") {
      if (["5th", "6th", "7th", "8th"].includes(value)) updated.examFee = 300;
      else if (["9th", "10th"].includes(value)) updated.examFee = 500;
      else if (["11th", "12th"].includes(value)) updated.examFee = 800;
      else updated.examFee = 0;
    }

    setFormData(updated);
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Exam Form Submitted");
  }

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-gray-900">
      {/* Header */}
      <header className="bg-[#191d52] text-white sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <p className="font-bold text-sm">Master School System</p>
            <p className="text-xs text-indigo-200">Classes 5th - 12th Portal</p>
          </div>
          <a href="/login" className="text-xs text-indigo-200 hover:text-white">
            ← Back to Home
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 py-8">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 sm:p-8">
          {/* Card Heading */}
          <div className="border-b border-gray-200 pb-4 mb-5">
            <h1 className="text-2xl font-bold text-[#191d52]">Exam Form</h1>
            <p className="text-sm text-gray-500 mt-1">
              Student Exam Form • Academic Year 2026
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Student ID */}
            <div>
              <label className="block text-xs font-semibold text-gray-800 mb-1">
                Student ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="studentId"
                placeholder="eg-STD1234"
                value={formData.studentId}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#4338ca]"
                required
              />
            </div>

            {/* Student Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-800 mb-1">
                Student Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="studentName"
                placeholder="Enter full Name"
                value={formData.studentName}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#4338ca]"
                required
              />
            </div>

            {/* Standard */}
            <div>
              <label className="block text-xs font-semibold text-gray-800 mb-1">
                Standard <span className="text-red-500">*</span>
              </label>
              <select
                name="standard"
                value={formData.standard}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:border-[#4338ca]"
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
              <label className="block text-xs font-semibold text-gray-800 mb-1">
                Exam Name <span className="text-red-500">*</span>
              </label>
              <select
                name="examName"
                value={formData.examName}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:border-[#4338ca]"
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
              <label className="block text-xs font-semibold text-gray-800 mb-1">
                Year <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="year"
                placeholder="eg-2026"
                value={formData.year}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#4338ca]"
                required
              />
            </div>

            {/* Subjects */}
            <div>
              <label className="block text-xs font-semibold text-gray-800 mb-1">
                Subjects <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="subjects"
                placeholder="eg-Physics,Chemistry,Maths"
                value={formData.subjects}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#4338ca]"
                required
              />
            </div>

            {/* Exam Fee & Payment Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1">
                  Exam Fee (₹)
                </label>
                <input
                  type="text"
                  name="examFee"
                  value={`₹ ${formData.examFee}`}
                  readOnly
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-gray-100 text-gray-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-800 mb-1">
                  Payment Status
                </label>
                <select
                  name="paymentStatus"
                  value={formData.paymentStatus}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:border-[#4338ca]"
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full mt-2 bg-[#4338ca] text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-[#3730a3] transition"
            >
              Submit Exam Form
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default ExamForm;
