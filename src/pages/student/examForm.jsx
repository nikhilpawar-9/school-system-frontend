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
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow border">
      <h2 className="text-2xl font-bold text-slate-800">Exam Form</h2>
      <p className="text-sm text-slate-500 mb-5">Student Exam Form</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Student ID </label>
          <input
            type="text"
            name="studentId"
            placeholder="eg-STD1234"
            value={formData.studentId}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Student Name</label>
          <input
            type="text"
            name="studentName"
            placeholder="Enter full Name"
            value={formData.studentName}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Standard</label>
          <select
            name="standard"
            value={formData.standard}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            required
          >
            <option value="">Select Standard</option>
            {["5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"].map(
              (std) => (
                <option key={std} value={std}>
                  {std} Std
                </option>
              ),
            )}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Exam Name</label>
          <select
            name="examName"
            value={formData.examName}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            required
          >
            <option value="">Select Exam</option>
            <option value="Unit Test 1">Unit Test</option>
            <option value="Midterm Exam">Midterm Exam</option>
            <option value="Final Exam">Final Exam</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Year</label>
          <input
            type="text"
            name="year"
            placeholder="eg-2026"
            value={formData.year}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Subjects</label>
          <input
            type="text"
            name="subjects"
            placeholder="eg-Physics,Chemistry,Maths"
            value={formData.subjects}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Exam Fee </label>
            <input
              type="number"
              name="examFee"
              value={formData.examFee}
              readOnly
              className="w-full p-2 border rounded-lg bg-slate-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Payment Status
            </label>
            <select
              name="paymentStatus"
              value={formData.paymentStatus}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            >
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-lg hover:bg-blue-700"
        >
          Submit Exam Form
        </button>
      </form>
    </div>
  );
}
export default ExamForm;
