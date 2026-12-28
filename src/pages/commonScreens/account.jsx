// import React, { useState } from "react";

// export default function GeneralProfile() {
//   // Simple state variables for each input field
//   const [fullName, setFullName] = useState("Aarav Sharma");
//   const [username, setUsername] = useState("aarav_10a");
//   const [email, setEmail] = useState("aarav.sharma@example.com");
//   const [mobile, setMobile] = useState("9876543210");
//   const [gender, setGender] = useState("Male");
//   const [dob, setDob] = useState("2010-08-14");
//   const [address, setAddress] = useState("Sector 14, Nigdi, Pimpri-Chinchwad, Maharashtra");
//   const [bio, setBio] = useState("Class 10A student interested in Mathematics, Robotics, and Cricket.");

//   // Message shown after clicking Save Changes
//   const [message, setMessage] = useState("");

//   // Runs when user clicks "Save Changes"
//   function handleSave(e) {
//     e.preventDefault(); // stops page from refreshing
//     setMessage("Profile details updated successfully.");
//   }

//   return (
//     <div className="min-h-screen bg-[#f4f6fb] font-sans text-gray-900">

//       {/* Top Navigation Bar */}
//       <header className="bg-[#191d52] text-white shadow-sm sticky top-0 z-20">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
//           {/* Left: School Name */}
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
//               <svg className="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
//               </svg>
//             </div>
//             <div>
//               <p className="font-bold text-sm leading-tight">Master School System</p>
//               <p className="text-[11px] text-indigo-200">Classes 5th – 12th Portal</p>
//             </div>
//           </div>

//           {/* Right: Back link & Student Name */}
//           <div className="flex items-center gap-4">
//             <a href="/dashboard" className="text-xs font-medium text-indigo-200 hover:text-white transition hidden sm:inline">
//               ← Back to Dashboard
//             </a>
//             <div className="flex items-center gap-2.5 pl-4 border-l border-white/15">
//               <div className="w-8 h-8 rounded-full bg-[#4338ca] flex items-center justify-center text-xs font-bold">
//                 AS
//               </div>
//               <div className="hidden sm:block text-left">
//                 <p className="text-xs font-semibold leading-tight">{fullName}</p>
//                 <p className="text-[11px] text-indigo-200">Student</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
//         <div className="mb-6">
//           <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Manage your student profile, academic details, security, and notification preferences.
//           </p>
//         </div>

//         {/* Success Message */}
//         {message && (
//           <div className="mb-6 px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center justify-between">
//             <span>{message}</span>
//             <button onClick={() => setMessage("")} className="text-emerald-600 text-xs font-bold">
//               ✕
//             </button>
//           </div>
//         )}

//         {/* Layout: Left Sidebar + Right Form Card */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">

//           {/* Left Sidebar Menu (UI placeholders for upcoming sections) */}
//           <aside className="md:col-span-3 bg-white rounded-xl border border-gray-200/80 shadow-sm p-2">
//             <nav className="space-y-1">
//               <button
//                 type="button"
//                 className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm bg-indigo-50 text-[#4338ca] font-semibold"
//               >
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                 </svg>
//                 <span>General Profile</span>
//               </button>

//               <button
//                 type="button"
//                 className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
//               >
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
//                 </svg>
//                 <span>Academic Details</span>
//               </button>

//               <button
//                 type="button"
//                 className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
//               >
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                 </svg>
//                 <span>Password & Security</span>
//               </button>

//               <button
//                 type="button"
//                 className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
//               >
//                 <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
//                 </svg>
//                 <span>Notifications</span>
//               </button>
//             </nav>
//           </aside>

//           {/* Right Card: General Profile Form */}
//           <section className="md:col-span-9">
//             <form
//               onSubmit={handleSave}
//               className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden"
//             >
//               {/* Card Header */}
//               <div className="px-6 py-5 border-b border-gray-100">
//                 <h2 className="text-lg font-bold text-gray-900">General Profile</h2>
//                 <p className="text-xs text-gray-500 mt-0.5">
//                   Update your profile picture and personal contact details.
//                 </p>
//               </div>

//               {/* Card Body */}
//               <div className="p-6 space-y-6">
//                 {/* Profile Photo Row */}
//                 <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-gray-100">
//                   <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#191d52] to-[#343bc2] text-white flex items-center justify-center text-xl font-bold shrink-0">
//                     AS
//                   </div>
//                   <div>
//                     <div className="flex items-center gap-3">
//                       <button
//                         type="button"
//                         onClick={() => setMessage("Photo upload clicked.")}
//                         className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white cursor-pointer"
//                       >
//                         Upload Photo
//                       </button>
//                       <button
//                         type="button"
//                         className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 cursor-pointer"
//                       >
//                         Remove
//                       </button>
//                     </div>
//                     <p className="text-xs text-gray-400 mt-2">
//                       JPG, PNG or GIF. Max size 2MB.
//                     </p>
//                   </div>
//                 </div>

//                 {/* 2-Column Input Fields */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       Full Name
//                     </label>
//                     <input
//                       type="text"
//                       value={fullName}
//                       onChange={(e) => setFullName(e.target.value)}
//                       className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       Username
//                     </label>
//                     <input
//                       type="text"
//                       value={username}
//                       onChange={(e) => setUsername(e.target.value)}
//                       className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       Email Address
//                     </label>
//                     <input
//                       type="email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       Mobile Number
//                     </label>
//                     <div className="flex rounded-lg border border-gray-200 overflow-hidden focus-within:ring-2 focus-within:ring-[#4338ca]">
//                       <span className="px-3 py-2.5 bg-gray-50 text-sm text-gray-500 border-r border-gray-200">
//                         +91
//                       </span>
//                       <input
//                         type="tel"
//                         maxLength={10}
//                         value={mobile}
//                         onChange={(e) => setMobile(e.target.value)}
//                         className="w-full px-3 py-2.5 text-sm focus:outline-none"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       Gender
//                     </label>
//                     <select
//                       value={gender}
//                       onChange={(e) => setGender(e.target.value)}
//                       className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                     >
//                       <option value="Male">Male</option>
//                       <option value="Female">Female</option>
//                       <option value="Other">Other</option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       Date of Birth
//                     </label>
//                     <input
//                       type="date"
//                       value={dob}
//                       onChange={(e) => setDob(e.target.value)}
//                       className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                     />
//                   </div>
//                 </div>

//                 {/* Full-width Address */}
//                 <div>
//                   <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                     Residential Address
//                   </label>
//                   <input
//                     type="text"
//                     value={address}
//                     onChange={(e) => setAddress(e.target.value)}
//                     className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                   />
//                 </div>

//                 {/* Full-width Bio */}
//                 <div>
//                   <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                     Short Bio / Interests
//                   </label>
//                   <textarea
//                     rows={3}
//                     value={bio}
//                     onChange={(e) => setBio(e.target.value)}
//                     className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                   />
//                 </div>
//               </div>

//               {/* Card Footer */}
//               <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
//                 <button
//                   type="button"
//                   className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200/70 cursor-pointer"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white shadow-sm cursor-pointer"
//                 >
//                   Save Changes
//                 </button>
//               </div>
//             </form>
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// }










// import React, { useState } from "react";

// // ============================================================================
// // MAIN COMPONENT: AccountSettings
// // Standard SaaS Account Settings layout (Top Bar + Left Sidebar + Main Cards)
// // Uses the Master School System color palette (#191d52 navy, #4338ca indigo)
// // ============================================================================
// export default function AccountSettings() {
//   // --------------------------------------------------------------------------
//   // 1. STATE MANAGEMENT
//   // --------------------------------------------------------------------------
//   const [activeNav, setActiveNav] = useState("profile"); // 'profile' | 'academic' | 'security' | 'notifications'
//   const [savedToast, setSavedToast] = useState("");      // Toast notification message

//   // Student Profile Data
//   const [profile, setProfile] = useState({
//     fullName: "Aarav Sharma",
//     username: "aarav_10a",
//     email: "aarav.sharma@example.com",
//     mobile: "9876543210",
//     gender: "Male",
//     dob: "2010-08-14",
//     address: "Sector 14, Nigdi, Pimpri-Chinchwad, Maharashtra",
//     bio: "Class 10A student interested in Mathematics, Robotics, and Cricket.",
//   });

//   // Security / Password Form Data
//   const [passwords, setPasswords] = useState({
//     current: "",
//     newPw: "",
//     confirm: "",
//   });

//   // Notification Preferences
//   const [notifications, setNotifications] = useState({
//     emailAnnouncements: true,
//     smsAttendance: true,
//     examSchedules: true,
//     feeReminders: true,
//   });

//   // --------------------------------------------------------------------------
//   // 2. EVENT HANDLERS
//   // --------------------------------------------------------------------------

//   // Shows a temporary success toast message for 3 seconds
//   const showToast = (msg) => {
//     setSavedToast(msg);
//     setTimeout(() => setSavedToast(""), 3000);
//   };

//   // Handles input changes in the Personal Profile form
//   const handleProfileChange = (e) => {
//     const { name, value } = e.target;
//     setProfile((prev) => ({ ...prev, [name]: value }));
//   };

//   // Saves profile changes
//   const handleSaveProfile = (e) => {
//     e.preventDefault();
//     showToast("Profile details updated successfully.");
//   };

//   // Validates and updates password
//   const handleSavePassword = (e) => {
//     e.preventDefault();
//     if (passwords.newPw.length < 6) {
//       alert("Password must be at least 6 characters long.");
//       return;
//     }
//     if (passwords.newPw !== passwords.confirm) {
//       alert("New passwords do not match.");
//       return;
//     }
//     setPasswords({ current: "", newPw: "", confirm: "" });
//     showToast("Password updated successfully.");
//   };

//   // Toggles a notification switch
//   const handleToggleNotification = (key) => {
//     setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
//   };

//   // Helper: Generate initials for avatar (e.g., "Aarav Sharma" -> "AS")
//   const initials = profile.fullName
//     .split(" ")
//     .map((n) => n[0])
//     .join("")
//     .toUpperCase()
//     .slice(0, 2);

//   // Sidebar Navigation Items
//   const navItems = [
//     {
//       id: "profile",
//       label: "General Profile",
//       icon: (
//         <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//         </svg>
//       ),
//     },
//     {
//       id: "academic",
//       label: "Academic Details",
//       icon: (
//         <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
//         </svg>
//       ),
//     },
//     {
//       id: "security",
//       label: "Password & Security",
//       icon: (
//         <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//         </svg>
//       ),
//     },
//     {
//       id: "notifications",
//       label: "Notifications",
//       icon: (
//         <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
//         </svg>
//       ),
//     },
//   ];

//   // --------------------------------------------------------------------------
//   // 3. RENDER
//   // --------------------------------------------------------------------------
//   return (
//     <div className="min-h-screen bg-[#f4f6fb] font-sans text-gray-900">
//       {/* ====================================================================
//           TOP NAVIGATION BAR
//           Deep navy brand header matching the Master School System theme
//       ==================================================================== */}
//       <header className="bg-[#191d52] text-white shadow-sm sticky top-0 z-20">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
//           {/* Left: Brand Logo */}
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
//               <svg className="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
//               </svg>
//             </div>
//             <div>
//               <p className="font-bold text-sm leading-tight">Master School System</p>
//               <p className="text-[11px] text-indigo-200">Classes 5th – 12th Portal</p>
//             </div>
//           </div>

//           {/* Right: Back link & Mini Avatar */}
//           <div className="flex items-center gap-4">
//             <a href="/dashboard" className="text-xs font-medium text-indigo-200 hover:text-white transition hidden sm:inline">
//               ← Back to Dashboard
//             </a>
//             <div className="flex items-center gap-2.5 pl-4 border-l border-white/15">
//               <div className="w-8 h-8 rounded-full bg-[#4338ca] flex items-center justify-center text-xs font-bold">
//                 {initials}
//               </div>
//               <div className="hidden sm:block text-left">
//                 <p className="text-xs font-semibold leading-tight">{profile.fullName}</p>
//                 <p className="text-[11px] text-indigo-200">Student</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* ====================================================================
//           PAGE HEADER & TOAST
//       ==================================================================== */}
//       <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
//         <div className="mb-6">
//           <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Manage your student profile, academic details, security, and notification preferences.
//           </p>
//         </div>

//         {/* Success Toast Banner */}
//         {savedToast && (
//           <div className="mb-6 px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center justify-between">
//             <span>{savedToast}</span>
//             <button onClick={() => setSavedToast("")} className="text-emerald-600 hover:text-emerald-800 text-xs font-bold">
//               ✕
//             </button>
//           </div>
//         )}

//         {/* ====================================================================
//             TWO-COLUMN SETTINGS LAYOUT
//             Left: Vertical Navigation Sidebar | Right: Main Content Card
//         ==================================================================== */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
//           {/* LEFT SIDEBAR NAVIGATION (3 cols) */}
//           <aside className="md:col-span-3 bg-white rounded-xl border border-gray-200/80 shadow-sm p-2">
//             <nav className="space-y-1">
//               {navItems.map((item) => {
//                 const isActive = activeNav === item.id;
//                 return (
//                   <button
//                     key={item.id}
//                     type="button"
//                     onClick={() => setActiveNav(item.id)}
//                     className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
//                       isActive
//                         ? "bg-indigo-50 text-[#4338ca] font-semibold"
//                         : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
//                     }`}
//                   >
//                     {item.icon}
//                     <span>{item.label}</span>
//                   </button>
//                 );
//               })}
//             </nav>
//           </aside>

//           {/* RIGHT CONTENT AREA (9 cols) */}
//           <section className="md:col-span-9 space-y-6">
//             {/* --------------------------------------------------------------
//                 SECTION 1: GENERAL PROFILE
//             -------------------------------------------------------------- */}
//             {activeNav === "profile" && (
//               <form
//                 onSubmit={handleSaveProfile}
//                 className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden"
//               >
//                 {/* Card Header */}
//                 <div className="px-6 py-5 border-b border-gray-100">
//                   <h2 className="text-lg font-bold text-gray-900">General Profile</h2>
//                   <p className="text-xs text-gray-500 mt-0.5">
//                     Update your profile picture and personal contact details.
//                   </p>
//                 </div>

//                 {/* Card Body */}
//                 <div className="p-6 space-y-6">
//                   {/* Profile Photo Row */}
//                   <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-gray-100">
//                     <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#191d52] to-[#343bc2] text-white flex items-center justify-center text-xl font-bold shrink-0">
//                       {initials}
//                     </div>
//                     <div>
//                       <div className="flex items-center gap-3">
//                         <button
//                           type="button"
//                           onClick={() => showToast("Photo upload dialog opened (demo).")}
//                           className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white transition cursor-pointer"
//                         >
//                           Upload Photo
//                         </button>
//                         <button
//                           type="button"
//                           className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition cursor-pointer"
//                         >
//                           Remove
//                         </button>
//                       </div>
//                       <p className="text-xs text-gray-400 mt-2">
//                         JPG, PNG or GIF. Max size 2MB.
//                       </p>
//                     </div>
//                   </div>

//                   {/* Form Fields Grid */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                     <div>
//                       <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                         Full Name
//                       </label>
//                       <input
//                         type="text"
//                         name="fullName"
//                         value={profile.fullName}
//                         onChange={handleProfileChange}
//                         className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                         Username
//                       </label>
//                       <input
//                         type="text"
//                         name="username"
//                         value={profile.username}
//                         onChange={handleProfileChange}
//                         className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                         Email Address
//                       </label>
//                       <input
//                         type="email"
//                         name="email"
//                         value={profile.email}
//                         onChange={handleProfileChange}
//                         className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                         Mobile Number
//                       </label>
//                       <div className="flex rounded-lg border border-gray-200 overflow-hidden focus-within:ring-2 focus-within:ring-[#4338ca]">
//                         <span className="px-3 py-2.5 bg-gray-50 text-sm text-gray-500 border-r border-gray-200">
//                           +91
//                         </span>
//                         <input
//                           type="tel"
//                           name="mobile"
//                           maxLength={10}
//                           value={profile.mobile}
//                           onChange={handleProfileChange}
//                           className="w-full px-3 py-2.5 text-sm focus:outline-none"
//                         />
//                       </div>
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                         Gender
//                       </label>
//                       <select
//                         name="gender"
//                         value={profile.gender}
//                         onChange={handleProfileChange}
//                         className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                       >
//                         <option value="Male">Male</option>
//                         <option value="Female">Female</option>
//                         <option value="Other">Other</option>
//                       </select>
//                     </div>
//                     <div>
//                       <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                         Date of Birth
//                       </label>
//                       <input
//                         type="date"
//                         name="dob"
//                         value={profile.dob}
//                         onChange={handleProfileChange}
//                         className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                       />
//                     </div>
//                   </div>

//                   {/* Full-width Address & Bio */}
//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       Residential Address
//                     </label>
//                     <input
//                       type="text"
//                       name="address"
//                       value={profile.address}
//                       onChange={handleProfileChange}
//                       className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       Short Bio / Interests
//                     </label>
//                     <textarea
//                       name="bio"
//                       rows={3}
//                       value={profile.bio}
//                       onChange={handleProfileChange}
//                       className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                     />
//                   </div>
//                 </div>

//                 {/* Card Footer */}
//                 <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
//                   <button
//                     type="button"
//                     className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200/70 transition cursor-pointer"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white shadow-sm transition cursor-pointer"
//                   >
//                     Save Changes
//                   </button>
//                 </div>
//               </form>
//             )}

//             {/* --------------------------------------------------------------
//                 SECTION 2: ACADEMIC DETAILS (READ-ONLY)
//             -------------------------------------------------------------- */}
//             {activeNav === "academic" && (
//               <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
//                 <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
//                   <div>
//                     <h2 className="text-lg font-bold text-gray-900">Academic Details</h2>
//                     <p className="text-xs text-gray-500 mt-0.5">
//                       Official enrollment information maintained by the school administration.
//                     </p>
//                   </div>
//                   <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
//                     Active
//                   </span>
//                 </div>

//                 <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   {[
//                     { label: "Admission ID", value: "MSS-2026-0412" },
//                     { label: "Academic Year", value: "2026 – 2027" },
//                     { label: "Class & Section", value: "10th Standard — Section A" },
//                     { label: "Roll Number", value: "10A-04" },
//                     { label: "Class Teacher", value: "Mrs. Deshmukh" },
//                     { label: "Guardian Contact", value: "+91 9823011223" },
//                   ].map((item) => (
//                     <div key={item.label} className="p-4 rounded-lg bg-[#f4f6fb] border border-gray-200/60">
//                       <p className="text-xs text-gray-500 mb-1">{item.label}</p>
//                       <p className="text-sm font-bold text-gray-900">{item.value}</p>
//                     </div>
//                   ))}
//                 </div>

//                 <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 text-xs text-gray-500">
//                   To request a correction to your academic records, please contact your class teacher or school office.
//                 </div>
//               </div>
//             )}

//             {/* --------------------------------------------------------------
//                 SECTION 3: PASSWORD & SECURITY
//             -------------------------------------------------------------- */}
//             {activeNav === "security" && (
//               <form
//                 onSubmit={handleSavePassword}
//                 className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden"
//               >
//                 <div className="px-6 py-5 border-b border-gray-100">
//                   <h2 className="text-lg font-bold text-gray-900">Password & Security</h2>
//                   <p className="text-xs text-gray-500 mt-0.5">
//                     Keep your portal account secure by using a strong password.
//                   </p>
//                 </div>

//                 <div className="p-6 space-y-5 max-w-lg">
//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       Current Password
//                     </label>
//                     <input
//                       type="password"
//                       required
//                       value={passwords.current}
//                       onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
//                       placeholder="Enter current password"
//                       className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       New Password
//                     </label>
//                     <input
//                       type="password"
//                       required
//                       value={passwords.newPw}
//                       onChange={(e) => setPasswords({ ...passwords, newPw: e.target.value })}
//                       placeholder="Minimum 6 characters"
//                       className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-semibold text-gray-700 mb-1.5">
//                       Confirm New Password
//                     </label>
//                     <input
//                       type="password"
//                       required
//                       value={passwords.confirm}
//                       onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
//                       placeholder="Re-enter new password"
//                       className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
//                     />
//                   </div>
//                 </div>

//                 <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
//                   <button
//                     type="submit"
//                     className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white shadow-sm transition cursor-pointer"
//                   >
//                     Update Password
//                   </button>
//                 </div>
//               </form>
//             )}

//             {/* --------------------------------------------------------------
//                 SECTION 4: NOTIFICATION PREFERENCES
//             -------------------------------------------------------------- */}
//             {activeNav === "notifications" && (
//               <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
//                 <div className="px-6 py-5 border-b border-gray-100">
//                   <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
//                   <p className="text-xs text-gray-500 mt-0.5">
//                     Choose which school updates and alerts you want to receive.
//                   </p>
//                 </div>

//                 <div className="divide-y divide-gray-100">
//                   {[
//                     {
//                       key: "emailAnnouncements",
//                       title: "School Announcements",
//                       desc: "Receive circular notices, holiday updates, and event alerts via email.",
//                     },
//                     {
//                       key: "smsAttendance",
//                       title: "Attendance Alerts",
//                       desc: "Get instant SMS alerts if marked absent during morning roll call.",
//                     },
//                     {
//                       key: "examSchedules",
//                       title: "Exam & Result Updates",
//                       desc: "Notifications when timetables or report cards are published.",
//                     },
//                     {
//                       key: "feeReminders",
//                       title: "Fee Payment Reminders",
//                       desc: "Friendly reminders before upcoming tuition fee due dates.",
//                     },
//                   ].map((item) => (
//                     <div key={item.key} className="px-6 py-4 flex items-center justify-between gap-4">
//                       <div>
//                         <p className="text-sm font-semibold text-gray-900">{item.title}</p>
//                         <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={() => handleToggleNotification(item.key)}
//                         className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
//                           notifications[item.key] ? "bg-[#4338ca]" : "bg-gray-300"
//                         }`}
//                       >
//                         <div
//                           className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
//                             notifications[item.key] ? "translate-x-5" : "translate-x-0"
//                           }`}
//                         />
//                       </button>
//                     </div>
//                   ))}
//                 </div>

//                 <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
//                   <button
//                     type="button"
//                     onClick={() => showToast("Notification preferences saved.")}
//                     className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white shadow-sm transition cursor-pointer"
//                   >
//                     Save Preferences
//                   </button>
//                 </div>
//               </div>
//             )}
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// }



















import React, { useState } from "react";

export default function AccountSettings() {
  // =========================================================================
  // 1. SIMPLE VARIABLES (STATE)
  // =========================================================================

  // Which tab is open right now? ("profile", "academic", "security", or "notifications")
  const [activeTab, setActiveTab] = useState("profile");

  // Green success message shown at the top after saving
  const [message, setMessage] = useState("");

  // Student Profile fields (one simple variable for each input)
  const [fullName, setFullName] = useState("Aarav Sharma");
  const [username, setUsername] = useState("aarav_10a");
  const [email, setEmail] = useState("aarav.sharma@example.com");
  const [mobile, setMobile] = useState("9876543210");
  const [gender, setGender] = useState("Male");
  const [dob, setDob] = useState("2010-08-14");
  const [address, setAddress] = useState("Sector 14, Nigdi, Pimpri-Chinchwad, Maharashtra");
  const [bio, setBio] = useState("Class 10A student interested in Mathematics, Robotics, and Cricket.");

  // Password fields
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Notification toggle switches (true = ON, false = OFF)
  const [emailAnnouncements, setEmailAnnouncements] = useState(true);
  const [smsAttendance, setSmsAttendance] = useState(true);
  const [examSchedules, setExamSchedules] = useState(true);
  const [feeReminders, setFeeReminders] = useState(true);

  // =========================================================================
  // 2. SIMPLE FUNCTIONS
  // =========================================================================

  // Show green success message for 3 seconds
  function showSuccessMessage(text) {
    setMessage(text);
    setTimeout(() => {
      setMessage("");
    }, 3000);
  }

  // When user clicks "Save Changes" on General Profile
  function saveProfile(e) {
    e.preventDefault(); // stop page reload
    showSuccessMessage("Profile details updated successfully.");
  }

  // When user clicks "Update Password" on Password & Security
  function savePassword(e) {
    e.preventDefault();
    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    showSuccessMessage("Password updated successfully.");
  }

  // =========================================================================
  // 3. PAGE DESIGN (JSX)
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#f4f6fb] font-sans text-gray-900">

      {/* ---------- TOP NAVIGATION BAR ---------- */}
      <header className="bg-[#191d52] text-white shadow-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Left: Logo & School Name */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-sm leading-tight">Master School System</p>
              <p className="text-[11px] text-indigo-200">Classes 5th – 12th Portal</p>
            </div>
          </div>

          {/* Right: Back link & Mini Avatar */}
          <div className="flex items-center gap-4">
            <a href="/dashboard" className="text-xs font-medium text-indigo-200 hover:text-white transition hidden sm:inline">
              ← Back to Dashboard
            </a>
            <div className="flex items-center gap-2.5 pl-4 border-l border-white/15">
              <div className="w-8 h-8 rounded-full bg-[#4338ca] flex items-center justify-center text-xs font-bold">
                AS
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold leading-tight">{fullName}</p>
                <p className="text-[11px] text-indigo-200">Student</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- MAIN CONTENT ---------- */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Page Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your student profile, academic details, security, and notification preferences.
          </p>
        </div>

        {/* Green Success Banner (only shows when message is not empty) */}
        {message && (
          <div className="mb-6 px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium flex items-center justify-between">
            <span>{message}</span>
            <button onClick={() => setMessage("")} className="text-emerald-600 hover:text-emerald-800 text-xs font-bold">
              ✕
            </button>
          </div>
        )}

        {/* Two-Column Layout: Left Sidebar + Right Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">

          {/* ---------- LEFT SIDEBAR BUTTONS ---------- */}
          <aside className="md:col-span-3 bg-white rounded-xl border border-gray-200/80 shadow-sm p-2">
            <nav className="space-y-1">
              {/* Button 1: General Profile */}
              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                  activeTab === "profile" ? "bg-indigo-50 text-[#4338ca] font-semibold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>General Profile</span>
              </button>

              {/* Button 2: Academic Details */}
              <button
                type="button"
                onClick={() => setActiveTab("academic")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                  activeTab === "academic" ? "bg-indigo-50 text-[#4338ca] font-semibold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
                <span>Academic Details</span>
              </button>

              {/* Button 3: Password & Security */}
              <button
                type="button"
                onClick={() => setActiveTab("security")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                  activeTab === "security" ? "bg-indigo-50 text-[#4338ca] font-semibold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Password & Security</span>
              </button>

              {/* Button 4: Notifications */}
              <button
                type="button"
                onClick={() => setActiveTab("notifications")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                  activeTab === "notifications" ? "bg-indigo-50 text-[#4338ca] font-semibold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span>Notifications</span>
              </button>
            </nav>
          </aside>

          {/* ---------- RIGHT SIDE CARDS ---------- */}
          <section className="md:col-span-9 space-y-6">

            {/* ==============================================================
                TAB 1: GENERAL PROFILE
            ============================================================== */}
            {activeTab === "profile" && (
              <form onSubmit={saveProfile} className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900">General Profile</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Update your profile picture and personal contact details.
                  </p>
                </div>

                <div className="p-6 space-y-6">
                  {/* Avatar & Photo Buttons */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-gray-100">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#191d52] to-[#343bc2] text-white flex items-center justify-center text-xl font-bold shrink-0">
                      AS
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => showSuccessMessage("Photo upload dialog opened (demo).")}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white transition cursor-pointer"
                        >
                          Upload Photo
                        </button>
                        <button
                          type="button"
                          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="text-xs text-gray-400 mt-2">JPG, PNG or GIF. Max size 2MB.</p>
                    </div>
                  </div>

                  {/* Form Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Full Name</label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Username</label>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Mobile Number</label>
                      <div className="flex rounded-lg border border-gray-200 overflow-hidden focus-within:ring-2 focus-within:ring-[#4338ca]">
                        <span className="px-3 py-2.5 bg-gray-50 text-sm text-gray-500 border-r border-gray-200">+91</span>
                        <input
                          type="tel"
                          maxLength={10}
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Gender</label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">Date of Birth</label>
                      <input
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Residential Address</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Short Bio / Interests</label>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                    />
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200/70 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white shadow-sm transition cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}

            {/* ==============================================================
                TAB 2: ACADEMIC DETAILS
            ============================================================== */}
            {activeTab === "academic" && (
              <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Academic Details</h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Official enrollment information maintained by the school administration.
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active
                  </span>
                </div>

                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-[#f4f6fb] border border-gray-200/60">
                    <p className="text-xs text-gray-500 mb-1">Admission ID</p>
                    <p className="text-sm font-bold text-gray-900">MSS-2026-0412</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#f4f6fb] border border-gray-200/60">
                    <p className="text-xs text-gray-500 mb-1">Academic Year</p>
                    <p className="text-sm font-bold text-gray-900">2026 – 2027</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#f4f6fb] border border-gray-200/60">
                    <p className="text-xs text-gray-500 mb-1">Class & Section</p>
                    <p className="text-sm font-bold text-gray-900">10th Standard — Section A</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#f4f6fb] border border-gray-200/60">
                    <p className="text-xs text-gray-500 mb-1">Roll Number</p>
                    <p className="text-sm font-bold text-gray-900">10A-04</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#f4f6fb] border border-gray-200/60">
                    <p className="text-xs text-gray-500 mb-1">Class Teacher</p>
                    <p className="text-sm font-bold text-gray-900">Mrs. Deshmukh</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#f4f6fb] border border-gray-200/60">
                    <p className="text-xs text-gray-500 mb-1">Guardian Contact</p>
                    <p className="text-sm font-bold text-gray-900">+91 9823011223</p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 text-xs text-gray-500">
                  To request a correction to your academic records, please contact your class teacher or school office.
                </div>
              </div>
            )}

            {/* ==============================================================
                TAB 3: PASSWORD & SECURITY
            ============================================================== */}
            {activeTab === "security" && (
              <form onSubmit={savePassword} className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900">Password & Security</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Keep your portal account secure by using a strong password.
                  </p>
                </div>

                <div className="p-6 space-y-5 max-w-lg">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Current Password</label>
                    <input
                      type="password"
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">New Password</label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter new password"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4338ca]"
                    />
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white shadow-sm transition cursor-pointer"
                  >
                    Update Password
                  </button>
                </div>
              </form>
            )}

            {/* ==============================================================
                TAB 4: NOTIFICATIONS
            ============================================================== */}
            {activeTab === "notifications" && (
              <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Choose which school updates and alerts you want to receive.
                  </p>
                </div>

                <div className="divide-y divide-gray-100">
                  {/* Switch 1 */}
                  <div className="px-6 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">School Announcements</p>
                      <p className="text-xs text-gray-500 mt-0.5">Receive circular notices, holiday updates, and event alerts via email.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEmailAnnouncements(!emailAnnouncements)}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                        emailAnnouncements ? "bg-[#4338ca]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${emailAnnouncements ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                  </div>

                  {/* Switch 2 */}
                  <div className="px-6 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Attendance Alerts</p>
                      <p className="text-xs text-gray-500 mt-0.5">Get instant SMS alerts if marked absent during morning roll call.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSmsAttendance(!smsAttendance)}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                        smsAttendance ? "bg-[#4338ca]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${smsAttendance ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                  </div>

                  {/* Switch 3 */}
                  <div className="px-6 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Exam & Result Updates</p>
                      <p className="text-xs text-gray-500 mt-0.5">Notifications when timetables or report cards are published.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExamSchedules(!examSchedules)}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                        examSchedules ? "bg-[#4338ca]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${examSchedules ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                  </div>

                  {/* Switch 4 */}
                  <div className="px-6 py-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Fee Payment Reminders</p>
                      <p className="text-xs text-gray-500 mt-0.5">Friendly reminders before upcoming tuition fee due dates.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFeeReminders(!feeReminders)}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                        feeReminders ? "bg-[#4338ca]" : "bg-gray-300"
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${feeReminders ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => showSuccessMessage("Notification preferences saved.")}
                    className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#4338ca] hover:bg-[#3730a3] text-white shadow-sm transition cursor-pointer"
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            )}

          </section>
        </div>
      </main>
    </div>
  );
}
















