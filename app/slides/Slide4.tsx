

// const Slide4 = () => {
//   return (
// <div className="panel w-screen h-screen flex items-center justify-center px-6 py-8">
//   <div className="max-w-6xl w-full mx-auto">

//     {/* TOP */}
//    <div className="flex items-center justify-center gap-16 h-[160px] relative mt-[50px]">

//       <div className="w-28 h-28 rounded-full border border-purple-500/40 flex items-center justify-center text-xs text-purple-300 text-center">
//         REVIEW <br /> OPPORTUNITIES
//       </div>

//       <div className="text-center">
//         <p className="text-[10px] tracking-[4px] text-white/40">
//           OPPORTUNITIES APPLIED
//         </p>
//         <h2 className="text-7xl font-semibold counter" data-target="17">0</h2>
//       </div>

//       <div className="w-28 h-28 rounded-full border border-purple-500/40 flex items-center justify-center text-xs text-purple-300 text-center">
//         REVIEW <br /> AI JD ANALYZER
//       </div>

      
//     </div>

//     {/* CONTENT */}
//     <div className="grid md:grid-cols-2 gap-12 items-start mt-20">

//       {/* LEFT */}
//       <div>
//         <h2 className="text-3xl font-semibold mb-6">
//           Opportunity
//         </h2>

//         <ul className="space-y-5 text-white/60 text-sm">

//           <li>
//             <span className="text-white font-medium">
//               Smart Opportunity Feed
//             </span>
//             <br />
//             Curated roles based on your profile and eligibility.
//           </li>

//           <li>
//             <span className="text-white font-medium">
//               Application Tracking
//             </span>
//             <br />
//             Real-time status from applied to selected.
//           </li>

//           <li>
//             <span className="text-white font-medium">
//               Process Visibility
//             </span>
//             <br />
//             Track every stage of the hiring journey.
//           </li>

//           <li>
//             <span className="text-white font-medium">
//               Eligibility & Insights
//             </span>
//             <br />
//             Clear requirements, skills, and fit analysis.
//           </li>

//         </ul>
//       </div>

//       {/* RIGHT DASHBOARD */}
//       <div className="bg-[#111118] border border-white/10 rounded-2xl p-3 shadow-xl flex justify-center">
//   <div className="bg-[#f4f5f7] rounded-xl p-4 w-[460px] scale-[0.92] origin-top text-[#1a1a1a]">

//     {/* HEADER */}
//     <p className="text-[12px] font-semibold mb-3 text-gray-700 tracking-wide">
//       PROCESS TRACKER
//     </p>

//     {/* TOP STEPS */}
//     <div className="flex items-center justify-between text-[11px] mb-4">
//       <div className="flex items-center gap-2">
//         <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[9px]">✓</span>
//         <div>
//           <p className="text-blue-600 font-medium">Find Jobs</p>
//           <p className="text-[9px] text-blue-500">In Progress</p>
//         </div>
//       </div>

//       <div className="text-gray-400">View Jobs</div>
//       <div className="text-gray-400">Apply</div>
//     </div>

//     {/* APPLY BAR */}
//     <div className="bg-white border rounded-md p-2 mb-4 flex justify-between items-center text-[11px]">
//       <span>Apply for a job</span>
//       <span className="text-green-600 text-[10px]">Available</span>
//     </div>

//     {/* GRID JOB CARDS */}
//     <div className="grid grid-cols-2 gap-3 text-[11px]">

//       {[
//         "Data Scientist",
//         "Software Engineer",
//         "Cloud Architect",
//         "Cybersecurity Analyst",
//         "Frontend Developer",
//         "Data Analyst",
//         "AI Researcher",
//         "UX Designer",
//       ].map((job, i) => (
//         <div
//           key={i}
//           className="bg-white rounded-lg p-3 border hover:shadow-sm transition"
//         >
//           <p className="font-medium mb-1">{job}</p>

//           <div className="flex justify-between text-[9px] text-gray-500">
//             <span>India</span>
//             <span>₹100k+</span>
//           </div>

//           <div className="text-[9px] text-gray-400 mt-1">
//             Apr {10 + i}, 2025
//           </div>
//         </div>
//       ))}

//     </div>

//   </div>
// </div>

//     </div>
//   </div>
// </div>
//   );
// }

// export default Slide4

// import React from "react";

// const Slide4 = () => {
//   return (
//     <div className="panel w-screen min-h-screen flex items-center justify-center px-4 py-6 overflow-hidden">
//       <div className="max-w-6xl w-full mx-auto">

//         {/* TOP */}
//         <div
//           className="
//             flex items-center justify-center gap-8 md:gap-16 h-[120px] mb-6
//             relative
//             before:absolute before:top-1/2 before:left-1/2
//             before:w-[60%] before:h-[1px]
//             before:-translate-x-1/2 before:-translate-y-1/2
//             before:bg-gradient-to-r before:from-transparent before:via-purple-500/50 before:to-transparent
//           "
//         >

//           {/* LEFT */}
//           <div className="w-24 h-24 rounded-full border border-purple-500/40 flex items-center justify-center text-[10px] text-purple-300 text-center relative z-10 bg-black">
//             REVIEW <br /> OPPORTUNITIES
//           </div>

//           {/* CENTER */}
//           <div className="text-center relative z-10">
//             <p className="text-[10px] tracking-[3px] text-white/40">
//               OPPORTUNITIES APPLIED
//             </p>
//             <h2 className="text-5xl md:text-6xl font-semibold">17</h2>
//           </div>

//           {/* RIGHT */}
//           <div className="w-24 h-24 rounded-full border border-purple-500/40 flex items-center justify-center text-[10px] text-purple-300 text-center relative z-10 bg-black">
//             REVIEW <br /> AI JD ANALYZER
//           </div>

//         </div>

//         {/* CONTENT */}
//         <div className="grid md:grid-cols-2 gap-8 items-start">

//           {/* LEFT */}
//           <div>
//             <h2 className="text-2xl md:text-3xl font-semibold mb-4">
//               Opportunity
//             </h2>

//             <ul className="space-y-4 text-white/60 text-sm">
//               <li>
//                 <span className="text-white font-medium">
//                   Smart Opportunity Feed
//                 </span><br />
//                 Curated roles based on your profile and eligibility.
//               </li>

//               <li>
//                 <span className="text-white font-medium">
//                   Application Tracking
//                 </span><br />
//                 Real-time status from applied to selected.
//               </li>

//               <li>
//                 <span className="text-white font-medium">
//                   Process Visibility
//                 </span><br />
//                 Track every stage of the hiring journey.
//               </li>

//               <li>
//                 <span className="text-white font-medium">
//                   Eligibility & Insights
//                 </span><br />
//                 Clear requirements, skills, and fit analysis.
//               </li>
//             </ul>
//           </div>

//           {/* RIGHT DASHBOARD */}
//           <div className="bg-[#111118] border border-white/10 rounded-2xl p-3 shadow-lg w-full max-w-md mx-auto">

//             <div className="bg-[#f4f5f7] rounded-xl p-4 text-[#1a1a1a]">

//               <p className="text-xs font-semibold mb-3 text-gray-700 tracking-wide">
//                 PROCESS TRACKER
//               </p>

//               <div className="flex items-center justify-between text-[10px] mb-3">
//                 <div className="flex items-center gap-2">
//                   <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[9px]">
//                     ✓
//                   </span>
//                   <div>
//                     <p className="text-blue-600 font-medium">Find Jobs</p>
//                     <p className="text-[9px] text-blue-500">In Progress</p>
//                   </div>
//                 </div>

//                 <div className="text-gray-400">Apply</div>
//               </div>

//               <div className="bg-white border rounded-md p-2 mb-3 flex justify-between text-[10px]">
//                 <span>Apply for a job</span>
//                 <span className="text-green-600">Available</span>
//               </div>

//               <div className="grid grid-cols-2 gap-2 text-[10px]">
//                 {[
//                   "Data Scientist",
//                   "Software Engineer",
//                   "Cloud Architect",
//                   "Cybersecurity Analyst",
//                   "Frontend Developer",
//                   "Data Analyst",
//                 ].map((job, i) => (
//                   <div key={i} className="bg-white rounded-lg p-2 border">
//                     <p className="font-medium mb-1">{job}</p>

//                     <div className="flex justify-between text-[9px] text-gray-500">
//                       <span>India</span>
//                       <span>₹100k+</span>
//                     </div>

//                     <div className="text-[9px] text-gray-400 mt-1">
//                       Apr {10 + i}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Slide4;

import React from "react";

const Slide4 = () => {
  return (
    <div className="panel w-screen min-h-screen flex flex-col justify-center px-4 py-6">

      <div className="max-w-6xl w-full mx-auto">

        {/* TOP (CENTERED EXACTLY) */}
        <div className="flex items-center justify-center gap-8 md:gap-16 h-[100px] mt-30">

          {/* LEFT */}
          <div className="w-24 h-24 rounded-full border border-purple-500/40 flex items-center justify-center text-[10px] text-purple-300 text-center">
            REVIEW <br /> OPPORTUNITIES
          </div>

          {/* CENTER */}
          <div className="text-center">
            <p className="text-[10px] tracking-[3px] text-white/40">
              OPPORTUNITIES APPLIED
            </p>
            <h2 className="text-5xl md:text-6xl font-semibold">17</h2>
          </div>

          {/* RIGHT */}
          <div className="w-24 h-24 rounded-full border border-purple-500/40 flex items-center justify-center text-[10px] text-purple-300 text-center">
            REVIEW <br /> AI JD ANALYZER
          </div>

        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-8 items-start mt-10">

          {/* LEFT */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Opportunity
            </h2>

            <ul className="space-y-4 text-white/60 text-sm">
              <li>
                <span className="text-white font-medium">
                  Smart Opportunity Feed
                </span><br />
                Curated roles based on your profile and eligibility.
              </li>

              <li>
                <span className="text-white font-medium">
                  Application Tracking
                </span><br />
                Real-time status from applied to selected.
              </li>

              <li>
                <span className="text-white font-medium">
                  Process Visibility
                </span><br />
                Track every stage of the hiring journey.
              </li>

              <li>
                <span className="text-white font-medium">
                  Eligibility & Insights
                </span><br />
                Clear requirements, skills, and fit analysis.
              </li>
            </ul>
          </div>

          {/* RIGHT */}
          <div className="bg-[#111118] border border-white/10 rounded-2xl p-3 shadow-lg w-full max-w-md mx-auto">

            <div className="bg-[#f4f5f7] rounded-xl p-4 text-[#1a1a1a]">

              <p className="text-xs font-semibold mb-3 text-gray-700 tracking-wide">
                PROCESS TRACKER
              </p>

              <div className="flex items-center justify-between text-[10px] mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[9px]">
                    ✓
                  </span>
                  <div>
                    <p className="text-blue-600 font-medium">Find Jobs</p>
                    <p className="text-[9px] text-blue-500">In Progress</p>
                  </div>
                </div>

                <div className="text-gray-400">Apply</div>
              </div>

              <div className="bg-white border rounded-md p-2 mb-3 flex justify-between text-[10px]">
                <span>Apply for a job</span>
                <span className="text-green-600">Available</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px]">
                {["Data Scientist","Software Engineer","Cloud Architect","Cybersecurity Analyst","Frontend Developer","Data Analyst"]
                  .map((job, i) => (
                    <div key={i} className="bg-white rounded-lg p-2 border">
                      <p className="font-medium mb-1">{job}</p>

                      <div className="flex justify-between text-[9px] text-gray-500">
                        <span>India</span>
                        <span>₹100k+</span>
                      </div>

                      <div className="text-[9px] text-gray-400 mt-1">
                        Apr {10 + i}
                      </div>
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

export default Slide4;