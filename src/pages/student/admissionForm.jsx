// import { useAuth } from "../../context/AuthContext";
// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// function AdmissionForm() {
//   const navigate = useNavigate();
//   const { submitAdmission } = useAuth();

//   const initialData = {
//     studentName: "",
//     dateOfBirth: "",
//     gender: "",
//     standard: "",
//     academicYear: "2026-2027",
//     previousSchool: "",
//     parentName: "",
//     phoneNumber: "",
//     email: "",
//     address: "",
//   };

//   const [formData, setFormData] = useState(initialData);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   function handleChange(e) {
//     const fieldName = e.target.name;
//     const fieldValue = e.target.value;

//     setFormData({
//       ...formData,
//       [fieldName]: fieldValue,
//     });
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     if (
//       !formData.studentName ||
//       !formData.dateOfBirth ||
//       !formData.gender ||
//       !formData.standard ||
//       !formData.academicYear ||
//       !formData.parentName ||
//       !formData.phoneNumber ||
//       !formData.email ||
//       !formData.address
//     ) {
//       setError("Please fill all required fields.");
//       return;
//     }

//     if (formData.phoneNumber.length !== 10) {
//       setError("Enter a valid 10-digit mobile number.");
//       return;
//     }

//     try {
//       setSubmitting(true);
//       await submitAdmission(formData);
//       setSuccess("Admission form submitted successfully!");
//       setFormData(initialData);
//       setTimeout(() => {
//         navigate("/student/fee");
//       }, 2000);
//     } catch (err) {
//       setError(
//         err.message || "Could not connect to server. Please try again later.",
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   function handleReset() {
//     setFormData(initialData);
//     setError("");
//     setSuccess("");
//   }

//   return (
//     <div className="min-h-screen bg-[#f4f6fb] text-gray-900">
//       {/* Header */}
//       <header className="bg-[#191d52] text-white sticky top-0">
//         <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
//           <div>
//             <p className="font-bold text-sm">Master School System</p>
//             <p className="text-xs text-indigo-200">Classes 5th - 12th Portal</p>
//           </div>
//           <Link
//             to="/student-dashboard"
//             className="text-xs text-indigo-200 hover:text-white"
//           >
//             ← Back to Dashboard
//           </Link>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="max-w-4xl mx-auto px-4 py-8">
//         <h1 className="text-2xl font-bold mb-1">Student Admission Form</h1>
//         <p className="text-sm text-gray-500 mb-6">
//           Academic Year 2026 - 2027 • Fill in the details below to apply.
//         </p>

//         {error && (
//           <div className="mb-4 p-3 rounded bg-red-100 text-red-700 text-sm">
//             {error}
//           </div>
//         )}

//         {success && (
//           <div className="mb-4 p-3 rounded bg-green-100 text-green-700 text-sm">
//             {success}
//           </div>
//         )}

//         <form
//           onSubmit={handleSubmit}
//           className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
//         >
//           <div className="p-6 space-y-6">
//             {/* Student Details */}
//             <div>
//               <h2 className="text-base font-bold text-[#191d52] border-b pb-2 mb-4">
//                 1. Student Details
//               </h2>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold mb-1">
//                     Student Full Name *
//                   </label>
//                   <input
//                     type="text"
//                     name="studentName"
//                     placeholder="Enter full name"
//                     value={formData.studentName}
//                     onChange={handleChange}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold mb-1">
//                     Date of Birth *
//                   </label>
//                   <input
//                     type="date"
//                     name="dateOfBirth"
//                     value={formData.dateOfBirth}
//                     onChange={handleChange}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold mb-1">
//                     Gender *
//                   </label>
//                   <select
//                     name="gender"
//                     value={formData.gender}
//                     onChange={handleChange}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
//                   >
//                     <option value="">Select Gender</option>
//                     <option value="Male">Male</option>
//                     <option value="Female">Female</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold mb-1">
//                     Applying for Standard *
//                   </label>
//                   <select
//                     name="standard"
//                     value={formData.standard}
//                     onChange={handleChange}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
//                   >
//                     <option value="">Select Standard</option>
//                     <option value="5">5th Standard</option>
//                     <option value="6">6th Standard</option>
//                     <option value="7">7th Standard</option>
//                     <option value="8">8th Standard</option>
//                     <option value="9">9th Standard</option>
//                     <option value="10">10th Standard</option>
//                     <option value="11">11th Standard</option>
//                     <option value="12">12th Standard</option>
//                   </select>
//                 </div>

//                 <div className="sm:col-span-2">
//                   <label className="block text-xs font-semibold mb-1">
//                     Previous School Name (Optional)
//                   </label>
//                   <input
//                     type="text"
//                     name="previousSchool"
//                     placeholder="Enter previous school name"
//                     value={formData.previousSchool}
//                     onChange={handleChange}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Parent / Guardian Details */}
//             <div>
//               <h2 className="text-base font-bold text-[#191d52] border-b pb-2 mb-4">
//                 2. Parent / Guardian Details
//               </h2>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold mb-1">
//                     Parent / Guardian Name *
//                   </label>
//                   <input
//                     type="text"
//                     name="parentName"
//                     placeholder="Enter parent name"
//                     value={formData.parentName}
//                     onChange={handleChange}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold mb-1">
//                     Mobile Number *
//                   </label>
//                   <input
//                     type="tel"
//                     name="phoneNumber"
//                     maxLength={10}
//                     placeholder="10-digit mobile number"
//                     value={formData.phoneNumber}
//                     onChange={handleChange}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
//                   />
//                 </div>

//                 <div className="sm:col-span-2">
//                   <label className="block text-xs font-semibold mb-1">
//                     Email Address *
//                   </label>
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="parent@example.com"
//                     value={formData.email}
//                     onChange={handleChange}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
//                   />
//                 </div>

//                 <div className="sm:col-span-2">
//                   <label className="block text-xs font-semibold mb-1">
//                     Residential Address *
//                   </label>
//                   <textarea
//                     rows={3}
//                     name="address"
//                     placeholder="Enter full address"
//                     value={formData.address}
//                     onChange={handleChange}
//                     className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Buttons */}
//           <div className="px-6 py-4 bg-gray-50 border-t flex justify-end gap-3">
//             <button
//               type="button"
//               onClick={handleReset}
//               className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
//             >
//               Reset
//             </button>
//             <button
//               type="submit"
//               disabled={submitting}
//               className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#4338ca] text-white hover:bg-[#3730a3] disabled:opacity-60"
//             >
//               {submitting ? "Submitting..." : "Submit Application"}
//             </button>
//           </div>
//         </form>
//       </main>
//     </div>
//   );
// }

// export default AdmissionForm;





import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function AdmissionForm() {
  const navigate = useNavigate();
  const { submitAdmission } = useAuth();

  const initialData = {
    studentName: "",
    dateOfBirth: "",
    gender: "",
    standard: "",
    academicYear: "2026-2027",
    previousSchool: "",
    parentName: "",
    phoneNumber: "",
    email: "",
    address: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Yesterday's date in YYYY-MM-DD so users cannot pick today or a future date
  const maxDob = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  function handleChange(e) {
    const fieldName = e.target.name;
    const fieldValue = e.target.value;

    setFormData({
      ...formData,
      [fieldName]: fieldValue,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !formData.studentName ||
      !formData.dateOfBirth ||
      !formData.gender ||
      !formData.standard ||
      !formData.academicYear ||
      !formData.parentName ||
      !formData.phoneNumber ||
      !formData.email ||
      !formData.address
    ) {
      setError("Please fill all required fields.");
      return;
    }

    // Ensure DOB strictly matches YYYY-MM-DD format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(formData.dateOfBirth)) {
      setError("Date of Birth must be in YYYY-MM-DD format (e.g. 2010-05-15).");
      return;
    }

    if (formData.phoneNumber.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        ...formData,
        dateOfBirth: formData.dateOfBirth, // Guaranteed YYYY-MM-DD for Spring Boot LocalDate
        standard: Number(formData.standard), // Converted to Integer for backend
      };

      await submitAdmission(payload);
      setSuccess("Admission form submitted successfully!");
      setFormData(initialData);
      setTimeout(() => {
        navigate("/student/fee");
      }, 2000);
    } catch (err) {
      setError(err.message || "Could not connect to server. Please try again later.");
    } finally {
      setSubmitting(false);
    }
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
          <Link to="/student-dashboard" className="text-xs text-indigo-200 hover:text-white">
            ← Back to Dashboard
          </Link>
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
                    name="studentName"
                    placeholder="Enter full name"
                    value={formData.studentName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  />
                </div>
{/* 
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Date of Birth * <span className="text-gray-400 font-normal">(YYYY-MM-DD)</span>
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    max={maxDob}
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg"
                  />
                  {formData.dateOfBirth && (
                    <p className="text-[11px] text-gray-500 mt-1">
                      Selected (YYYY-MM-DD): <span className="font-mono">{formData.dateOfBirth}</span>
                    </p>
                  )}
                </div> */}

                <div>
  <label className="block text-xs font-semibold mb-1">
    Date of Birth * <span className="text-gray-400 font-normal">(YYYY-MM-DD)</span>
  </label>
  <input
    type="date"
    name="dateOfBirth"
    placeholder="YYYY-MM-DD"
    maxLength={10}
    pattern="\d{4}-\d{2}-\d{2}"
    value={formData.dateOfBirth}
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
                    <option value="5">5th Standard</option>
                    <option value="6">6th Standard</option>
                    <option value="7">7th Standard</option>
                    <option value="8">8th Standard</option>
                    <option value="9">9th Standard</option>
                    <option value="10">10th Standard</option>
                    <option value="11">11th Standard</option>
                    <option value="12">12th Standard</option>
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

            {/* Parent / Guardian Details */}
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
                    name="phoneNumber"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={formData.phoneNumber}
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
              disabled={submitting}
              className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#4338ca] text-white hover:bg-[#3730a3] disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default AdmissionForm;
