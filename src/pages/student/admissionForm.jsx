import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdmissionForm() {
  const navigate = useNavigate();
  // 1. One single object for all form fields
  const initialData = {
    fullName: "",
    dob: "",
    gender: "",
    standard: "",
    previousSchool: "",
    parentName: "",
    mobile: "",
    email: "",
    address: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 2. One simple function to update any field using its "name"
  function handleChange(e) {
    const fieldName = e.target.name;
    const fieldValue = e.target.value;

    setFormData({
      ...formData,            // keep the other fields the same
      [fieldName]: fieldValue // update only the field the user typed in
    });
  }

  // 3. Send the object directly to the backend
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Simple validation
    if (
      !formData.fullName ||
      !formData.dob ||
      !formData.gender ||
      !formData.standard ||
      !formData.parentName ||
      !formData.mobile ||
      !formData.email ||
      !formData.address
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (formData.mobile.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    try {
      // Replace the URL with the exact endpoint from Srushti's Swagger UI
      const response = await fetch("http://localhost:8080/api/admissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData), // sends the whole object at once!
      });

      if (!response.ok) {
        throw new Error("Failed to submit admission form.");
      }

      setSuccess("Admission form submitted successfully!");
      setFormData(initialData); // resets all fields back to empty
    } catch (err) {
      setError("Could not connect to server. Please try again later.");
    }

    setSuccess("Admission form submitted successfully!");
    handleReset(); // Reset the form after successful submission
    setTimeout(() => {
      navigate("/student/fee"); // Redirect to student fee page after submission
    }, 2000);

  }

  function handleReset() {
    setFormData(initialData);
    setError("");
    setSuccess("");
  }

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-gray-900">
      {/* Header */}
      <header className="bg-[#191d52] text-white sticky top-0">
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
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-1">Student Admission Form</h1>
        <p className="text-sm text-gray-500 mb-6">
          Academic Year 2026 - 2027 • Fill in the details below to apply.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-700 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded bg-green-100 text-green-700 text-sm">
            {success}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
        >
          <div className="p-6 space-y-6">
            {/* Student Details */}
            <div>
              <h2 className="text-base font-bold text-[#191d52] border-b pb-2 mb-4">
                1. Student Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Gender *
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Applying for Standard *
                  </label>
                  <select
                    name="standard"
                    value={formData.standard}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
                  >
                    <option value="">Select Standard</option>
                    <option value="5th">5th Standard</option>
                    <option value="6th">6th Standard</option>
                    <option value="7th">7th Standard</option>
                    <option value="8th">8th Standard</option>
                    <option value="9th">9th Standard</option>
                    <option value="10th">10th Standard</option>
                    <option value="11th">11th Standard</option>
                    <option value="12th">12th Standard</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">
                    Previous School Name (Optional)
                  </label>
                  <input
                    type="text"
                    name="previousSchool"
                    placeholder="Enter previous school name"
                    value={formData.previousSchool}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Parent Details */}
            <div>
              <h2 className="text-base font-bold text-[#191d52] border-b pb-2 mb-4">
                2. Parent / Guardian Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Parent / Guardian Name *
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    placeholder="Enter parent name"
                    value={formData.parentName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="parent@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">
                    Residential Address *
                  </label>
                  <textarea
                    rows={3}
                    name="address"
                    placeholder="Enter full address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="px-6 py-4 bg-gray-50 border-t flex justify-end gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              Reset
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#4338ca] text-white hover:bg-[#3730a3]"
            >
              Submit Application
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default AdmissionForm;



























