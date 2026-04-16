// import React from 'react'
// import {
//   CalendarDays,
//   GraduationCap,
//   ClipboardList,
//   FileText,
//   Plus,
//   BookOpen,
// } from "lucide-react";

// const slide1 = () => {
//   return (
    
//            <div className="panel w-screen h-screen flex items-center justify-center px-6 py-8 mt-28 mb-30">
//         <div className="max-w-6xl w-full mx-auto">

//           {/* TOP HEADING */}
//           <div className="text-center mb-2">
//             <h1 className="text-3xl md:text-4xl font-semibold">
//               The AI-powered campus platform redefining student success
//             </h1>
//             <p className="mt-3 text-white/60 text-sm max-w-2xl mx-auto">
//               CampusDice is an all-in-one platform designed to help students
//               prepare, improve, and succeed—faster with AI.
//             </p>
//           </div>

//           {/* CIRCLES */}
//           <div className="flex items-center justify-center gap-16 h-[160px] relative mb-[50px]">
//             <div className="w-28 h-28 rounded-full border border-purple-500/40 flex items-center justify-center text-xs text-purple-300 text-center relative z-10">
//               REVIEW <br /> ACADEMIC <br /> ASSIGNMENT
//             </div>

//             <div className="text-center">
//               <p className="text-[10px] tracking-[4px] text-white/40">
//                 ASSIGNMENTS
//               </p>
//               <h2 className="text-7xl font-semibold counter" data-target="27">0</h2>
//             </div>

//             <div className="w-28 h-28 rounded-full border border-purple-500/40 flex items-center justify-center text-xs text-purple-300 text-center">
//               REVIEW <br /> MOCKTEST <br /> HUB
//             </div>
//           </div>

//           {/* CONTENT */}
//           <div className="grid md:grid-cols-2 gap-12 items-start ">

//             {/* LEFT */}
//             <div>
//               <h2 className="text-3xl font-semibold mb-6">
//                 Academic Management
//               </h2>

//               <ul className="space-y-5 text-white/60 text-sm">
//                 <li>
//                   <span className="text-white font-medium">
//                     Academic Planner
//                   </span>
//                   <br />
//                   Organize classes, exams, and events with a clear calendar view.
//                 </li>

//                 <li>
//                   <span className="text-white font-medium">
//                     Assignments Tracking
//                   </span>
//                   <br />
//                   Monitor submissions and deadlines.
//                 </li>

//                 <li>
//                   <span className="text-white font-medium">
//                     Performance Insights
//                   </span>
//                   <br />
//                   Track progress with analytics.
//                 </li>

//                 <li>
//                   <span className="text-white font-medium">
//                     Notes & Resources
//                   </span>
//                   <br />
//                   Access study materials anytime.
//                 </li>
//               </ul>
//             </div>

//             {/* RIGHT DASHBOARD (UNCHANGED) */}
//             <div className="bg-[#111118] border border-white/10 rounded-2xl p-4 shadow-[0_0_40px_rgba(0,0,0,0.4)] ">
//               <div className="bg-[#f7f8fa] rounded-xl p-5 w-[380px] text-[#101828] mb-8">

//                 {/* Title */}
//                 <h3 className="text-[15px] font-semibold mb-1">
//                   Academic Dashboard
//                 </h3>
//                 <p className="text-[12px] text-[#667085] mb-4">
//                   Your weekly progress
//                 </p>

//                 {/* Top Cards */}
//                 <div className="grid grid-cols-4 gap-3 mb-5">

//                   <div className="bg-white border border-[#e4e7ec] rounded-lg p-3">
//                     <p className="text-blue-500 text-sm mb-1">📅</p>
//                     <p className="text-[14px] font-semibold">11</p>
//                     <p className="text-[10px] text-[#98a2b3] uppercase">Total</p>
//                   </div>

//                   <div className="bg-white border border-[#e4e7ec] rounded-lg p-3">
//                     <p className="text-gray-400 text-sm mb-1">🎓</p>
//                     <p className="text-[14px] font-semibold">9</p>
//                     <p className="text-[10px] text-[#98a2b3] uppercase">Classes</p>
//                   </div>

//                   <div className="bg-white border border-[#e4e7ec] rounded-lg p-3">
//                     <p className="text-gray-400 text-sm mb-1">📋</p>
//                     <p className="text-[14px] font-semibold">2</p>
//                     <p className="text-[10px] text-[#98a2b3] uppercase">Tasks</p>
//                   </div>

//                   <div className="bg-white border border-[#e4e7ec] rounded-lg p-3">
//                     <p className="text-gray-300 text-sm mb-1">📄</p>
//                     <p className="text-[14px] font-semibold text-gray-300">0</p>
//                     <p className="text-[10px] text-[#98a2b3] uppercase">Exams</p>
//                   </div>

//                 </div>

//                 {/* Assignments */}
//                 <div className="mb-5">
//                   <div className="flex justify-between items-center mb-3">
//                     <h4 className="text-[13px] font-medium text-[#344054]">
//                       Assignments Overview
//                     </h4>
//                     <span className="text-[12px] text-blue-600 cursor-pointer">
//                       View all
//                     </span>
//                   </div>

//                   <div className="grid grid-cols-2 gap-3 text-[12px]">

//                     <div className="bg-white border border-[#e4e7ec] rounded-lg p-3">
//                       <p className="text-[#667085]">Total</p>
//                       <p className="text-[#98a2b3] text-[11px]">4 items</p>
//                     </div>

//                     <div className="bg-white border border-[#e4e7ec] rounded-lg p-3">
//                       <p className="text-green-600">Submitted</p>
//                       <p className="text-[#98a2b3] text-[11px]">2 items</p>
//                     </div>

//                     <div className="bg-white border border-[#e4e7ec] rounded-lg p-3">
//                       <p className="text-yellow-500">Pending</p>
//                       <p className="text-[#98a2b3] text-[11px]">1 item</p>
//                     </div>

//                     <div className="bg-white border border-[#e4e7ec] rounded-lg p-3">
//                       <p className="text-red-500">Overdue</p>
//                       <p className="text-[#98a2b3] text-[11px]">1 item</p>
//                     </div>

//                   </div>
//                 </div>

//                 {/* Notes */}
//                 <div>
//                   <div className="flex justify-between items-center mb-2">
//                     <h4 className="text-[13px] font-medium text-[#344054]">
//                       Academic Notes
//                     </h4>
//                     <span className="text-gray-400 text-lg">+</span>
//                   </div>

//                   <div className="bg-white border border-[#e4e7ec] rounded-lg p-3 flex justify-between items-center mb-3">
//                     <div>
//                       <p className="text-[13px] font-medium">
//                         Software Engineering
//                       </p>
//                       <p className="text-[11px] text-[#98a2b3]">
//                         SEM 1 · Updated Mar 10
//                       </p>
//                     </div>
//                     <span className="text-gray-400">{">"}</span>
//                   </div>

//                   <div className="border border-dashed border-[#d0d5dd] rounded-lg p-3 text-center text-[12px] text-[#98a2b3]">
//                     + New Course Note
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//   )
// }

// export default slide1

import React from 'react'

const Slide1 = () => {
  return (
    <div className="panel w-screen min-h-screen flex items-center justify-center px-4 py-6 overflow-hidden">
      
      <div className="max-w-6xl w-full mx-auto">

        {/* TOP HEADING */}
        <div className="text-center mb-6">
          <h1 className="text-2xl md:text-4xl font-semibold">
            The AI-powered campus platform redefining student success
          </h1>
          <p className="mt-2 text-white/60 text-sm max-w-2xl mx-auto">
            CampusDice is an all-in-one platform designed to help students
            prepare, improve, and succeed—faster with AI.
          </p>
        </div>

        {/* CIRCLES */}
        <div className="flex items-center justify-center gap-8 md:gap-16 h-[120px] mb-6 flex-wrap">

          <div className="w-24 h-24 rounded-full border border-purple-500/40 flex items-center justify-center text-[10px] text-purple-300 text-center">
            REVIEW <br /> ACADEMIC <br /> ASSIGNMENT
          </div>

          <div className="text-center">
            <p className="text-[10px] tracking-[3px] text-white/40">
              ASSIGNMENTS
            </p>
            <h2 className="text-5xl md:text-6xl font-semibold">27</h2>
          </div>

          <div className="w-24 h-24 rounded-full border border-purple-500/40 flex items-center justify-center text-[10px] text-purple-300 text-center">
            REVIEW <br /> MOCKTEST <br /> HUB
          </div>

        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* LEFT */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Academic Management
            </h2>

            <ul className="space-y-4 text-white/60 text-sm">
              <li>
                <span className="text-white font-medium">Academic Planner</span><br />
                Organize classes, exams, and events with a clear calendar view.
              </li>

              <li>
                <span className="text-white font-medium">Assignments Tracking</span><br />
                Monitor submissions and deadlines.
              </li>

              <li>
                <span className="text-white font-medium">Performance Insights</span><br />
                Track progress with analytics.
              </li>

              <li>
                <span className="text-white font-medium">Notes & Resources</span><br />
                Access study materials anytime.
              </li>
            </ul>
          </div>

          {/* RIGHT DASHBOARD */}
          <div className="bg-[#111118] border border-white/10 rounded-2xl p-3 shadow-lg w-full max-w-md mx-auto">

            <div className="bg-[#f7f8fa] rounded-xl p-4 text-[#101828]">

              <h3 className="text-sm font-semibold mb-1">
                Academic Dashboard
              </h3>
              <p className="text-xs text-[#667085] mb-3">
                Your weekly progress
              </p>

              {/* Cards */}
              <div className="grid grid-cols-4 gap-2 mb-4 text-center">
                <div className="bg-white border rounded p-2">
                  <p>📅</p><p className="font-semibold text-sm">11</p>
                </div>
                <div className="bg-white border rounded p-2">
                  <p>🎓</p><p className="font-semibold text-sm">9</p>
                </div>
                <div className="bg-white border rounded p-2">
                  <p>📋</p><p className="font-semibold text-sm">2</p>
                </div>
                <div className="bg-white border rounded p-2">
                  <p>📄</p><p className="font-semibold text-sm">0</p>
                </div>
              </div>

              {/* Assignments */}
              <div className="mb-4">
                <h4 className="text-xs font-medium mb-2">Assignments Overview</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-white border rounded p-2">Total: 4</div>
                  <div className="bg-white border rounded p-2 text-green-600">Submitted: 2</div>
                  <div className="bg-white border rounded p-2 text-yellow-500">Pending: 1</div>
                  <div className="bg-white border rounded p-2 text-red-500">Overdue: 1</div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <h4 className="text-xs font-medium mb-2">Academic Notes</h4>
                <div className="bg-white border rounded p-2 text-xs mb-2">
                  Software Engineering
                </div>
                <div className="border-dashed border rounded p-2 text-center text-xs">
                  + New Course Note
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Slide1