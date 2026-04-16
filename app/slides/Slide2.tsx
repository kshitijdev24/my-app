// import React from 'react'
// import {
//   CalendarDays,
//   GraduationCap,
//   ClipboardList,
//   FileText,
//   Plus,
//   BookOpen,
// } from "lucide-react";
// const Slide2 = () => {
//   return (
//       <div className="panel w-screen h-screen flex items-center justify-center px-6 py-8">
//         <div className="max-w-6xl w-full mx-auto">

//           <div className="flex items-center justify-center gap-16 h-[160px] relative mb-[50px]">
//             <div className="w-28 h-28 rounded-full border border-purple-500/40 flex items-center justify-center text-xs text-purple-300 text-center">
//               REVIEW <br /> MOCK TEST <br /> HUB
//             </div>

//             <div className="text-center">
//               <p className="text-[10px] tracking-[4px] text-white/40">
//                 MOCK TESTS
//               </p>
//               <h2 className="text-7xl font-semibold counter" data-target="78">0</h2>
//             </div>

//             <div className="w-28 h-28 rounded-full border border-purple-500/40 flex items-center justify-center text-xs text-purple-300 text-center">
//               REVIEW <br /> RESUME <br /> BUILDER
//             </div>

        
//           </div>

//           <div className="grid md:grid-cols-2 gap-12 items-start mt-6">
//             <div>
//               <h2 className="text-3xl font-semibold mb-6">
//                 Mock Test Hub
//               </h2>
//               <p className="text-white/60">
//                 Build, analyze and improve with AI powered mock tests.
//               </p>
//             </div>

//             <div className="bg-[#111118] border border-white/10 rounded-2xl p-3 shadow-xl flex justify-center">
//               <div className="bg-[#f4f5f7] rounded-xl p-4 w-[420px] scale-[0.9] origin-top">
//                 {/* Top Stats */}
//                 <div className="grid grid-cols-3 gap-3 mb-4 text-[11px]">
//                   <div className="bg-white rounded-md p-2 border text-center">
//                     <p className="font-semibold">5+</p>
//                     <p className="text-gray-500">Exam Categories</p>
//                   </div>
//                   <div className="bg-white rounded-md p-2 border text-center">
//                     <p className="font-semibold">1000+</p>
//                     <p className="text-gray-500">Question Bank</p>
//                   </div>
//                   <div className="bg-white rounded-md p-2 border text-center">
//                     <p className="font-semibold">Live</p>
//                     <p className="text-gray-500">Analytics</p>
//                   </div>
//                 </div>

//                 {/* Skills */}
//                 <div className="mb-4">
//                   <p className="text-[12px] text-black font-medium mb-1">Choose Your Skills</p>
//                   <p className="text-[10px] text-gray-500 mb-2">
//                     Select from standardized skills to test your own tests.
//                   </p>

//                   <div className="flex flex-wrap gap-2 text-[10px]">
//                     {["Java", "AWS", "SQL", "MongoDB"].map((skill) => (
//                       <span
//                         key={skill}
//                         className="px-2 py-1 bg-white border rounded-md"
//                       >
//                         {skill}
//                       </span>
//                     ))}
//                     <span className="px-2 py-1 bg-white border rounded-md">
//                       + More Skills
//                     </span>
//                   </div>
//                 </div>

//                 {/* Middle Cards */}
//                 <div className="grid grid-cols-2 gap-3 mb-4 text-[11px]">

//                   {/* Create Test */}
//                   <div className="bg-[#1f2937] text-white rounded-lg p-3 relative">
//                     <div className="absolute top-2 right-2 text-[10px] bg-gray-700 px-2 py-0.5 rounded">
//                       Custom
//                     </div>
//                     <p className="font-semibold mb-1">Create Custom Test</p>
//                     <p className="text-[10px] text-gray-300 mb-2">
//                       Design your own test based on selected skills.
//                     </p>
//                     <button className="text-[10px] bg-white text-black px-2 py-1 rounded">
//                       Start Custom Test
//                     </button>
//                   </div>

//                   {/* Full Mock */}
//                   <div className="bg-white border rounded-lg p-3">
//                     <div className="flex justify-between mb-1">
//                       <span className="font-semibold">Full Mock Assessment</span>
//                       <span className="text-[10px] bg-yellow-100 px-1 rounded">
//                         Medium
//                       </span>
//                     </div>
//                     <p className="text-[10px] text-gray-500 mb-2">
//                       A curated AI-powered exam covering dynamic questions.
//                     </p>
//                     <button className="text-[10px] bg-green-600 text-white px-2 py-1 rounded">
//                       Start Test
//                     </button>
//                   </div>

//                 </div>

//                 {/* Table */}
//                 <div className="text-[10px]">
//                   <div className="grid grid-cols-4 text-gray-500 mb-1">
//                     <span>Test Name</span>
//                     <span>Score</span>
//                     <span>Date</span>
//                     <span>Status</span>
//                   </div>

//                   {[
//                     ["Java Programming Test", "85%", "Apr 21", "Completed"],
//                     ["AWS Fundamentals Quiz", "78%", "Apr 15", "Completed"],
//                     ["Intro to MongoDB", "92%", "Apr 08", "Completed"],
//                   ].map((row, i) => (
//                     <div
//                       key={i}
//                       className="grid grid-cols-4 py-1 border-t text-gray-700"
//                     >
//                       <span>{row[0]}</span>
//                       <span>{row[1]}</span>
//                       <span>{row[2]}</span>
//                       <span className="text-green-600">{row[3]}</span>
//                     </div>
//                   ))}
//                 </div>

//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//   );
// }

// export default Slide2

import React from "react";

const Slide2 = () => {
  return (
    <div className="panel w-screen min-h-screen flex flex-col justify-center px-4 py-6 overflow-hidden">
      <div className="max-w-6xl w-full mx-auto">

        {/* TOP (CENTERED FOR LINE PASS) */}
        <div className="flex items-center justify-center gap-8 md:gap-16 h-[100px] mb-6">

          <div className="w-24 h-24 rounded-full border border-purple-500/40 flex items-center justify-center text-[10px] text-purple-300 text-center">
            REVIEW <br /> MOCK TEST <br /> HUB
          </div>

          <div className="text-center">
            <p className="text-[10px] tracking-[3px] text-white/40">
              MOCK TESTS
            </p>
            <h2 className="text-5xl md:text-6xl font-semibold">78</h2>
          </div>

          <div className="w-24 h-24 rounded-full border border-purple-500/40 flex items-center justify-center text-[10px] text-purple-300 text-center">
            REVIEW <br /> RESUME <br /> BUILDER
          </div>

        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* LEFT */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Mock Test Hub
            </h2>
            <p className="text-white/60 text-sm">
              Build, analyze and improve with AI powered mock tests.
            </p>
          </div>

          {/* RIGHT */}
          <div className="bg-[#111118] border border-white/10 rounded-2xl p-3 shadow-lg w-full max-w-md mx-auto">

            <div className="bg-[#f4f5f7] rounded-xl p-4 text-[#1a1a1a]">

              {/* Top Stats */}
              <div className="grid grid-cols-3 gap-2 mb-3 text-[10px] text-center">
                <div className="bg-white rounded p-2 border">
                  <p className="font-semibold">5+</p>
                  <p className="text-gray-500">Categories</p>
                </div>
                <div className="bg-white rounded p-2 border">
                  <p className="font-semibold">1000+</p>
                  <p className="text-gray-500">Questions</p>
                </div>
                <div className="bg-white rounded p-2 border">
                  <p className="font-semibold">Live</p>
                  <p className="text-gray-500">Analytics</p>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-3">
                <p className="text-[11px] font-medium mb-1">Skills</p>
                <div className="flex flex-wrap gap-1 text-[9px]">
                  {["Java", "AWS", "SQL", "MongoDB"].map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-white border rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cards */}
              <div className="grid grid-cols-2 gap-2 mb-3 text-[10px]">

                <div className="bg-[#1f2937] text-white rounded p-2">
                  <p className="font-semibold mb-1">Custom Test</p>
                  <button className="bg-white text-black px-2 py-1 rounded text-[9px]">
                    Start
                  </button>
                </div>

                <div className="bg-white border rounded p-2">
                  <p className="font-semibold mb-1">Full Mock</p>
                  <button className="bg-green-600 text-white px-2 py-1 rounded text-[9px]">
                    Start
                  </button>
                </div>

              </div>

              {/* Table */}
              <div className="text-[9px]">
                {[
                  ["Java Test", "85%"],
                  ["AWS Quiz", "78%"],
                  ["MongoDB", "92%"],
                ].map((row, i) => (
                  <div key={i} className="flex justify-between border-t py-1">
                    <span>{row[0]}</span>
                    <span className="text-green-600">{row[1]}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Slide2;