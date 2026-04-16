

import React from 'react'

const Slide3 = () => {
  return (
    <div className="panel w-screen min-h-screen flex items-center justify-center px-4 py-6 overflow-hidden">
      <div className="max-w-6xl w-full mx-auto">

        {/* TOP PART */}
        <div className="relative flex items-center justify-center gap-10 md:gap-16 h-[130px] mb-8">

          

          {/* Left Circle */}
          <div className="w-24 h-24 rounded-full border border-purple-500/40 flex items-center justify-center text-[10px] text-purple-300 text-center relative z-10 bg-black">
            REVIEW <br /> AI RESUME <br /> BUILDER
          </div>

          {/* Center */}
          <div className="text-center relative z-10">
            <p className="text-[10px] tracking-[3px] text-white/40">
              RESUME UPDATED
            </p>
            <h2 className="text-5xl md:text-6xl font-semibold">09</h2>
          </div>

          {/* Right Circle */}
          <div className="w-24 h-24 rounded-full border border-purple-500/40 flex items-center justify-center text-[10px] text-purple-300 text-center relative z-10 bg-black">
            REVIEW <br /> OPPORTUNITIES
          </div>

        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* LEFT */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              AI Resume Builder
            </h2>

            <ul className="space-y-4 text-white/60 text-sm">
              <li>
                <span className="text-white font-medium">
                  ATS-Optimized Templates
                </span><br />
                Clean, minimal designs for global standards.
              </li>

              <li>
                <span className="text-white font-medium">
                  Real-Time Preview
                </span><br />
                See changes instantly as you build.
              </li>

              <li>
                <span className="text-white font-medium">
                  AI Content Suggestions
                </span><br />
                Smart inputs for summaries, skills, and projects.
              </li>

              <li>
                <span className="text-white font-medium">
                  One-Click Export
                </span><br />
                Download ready-to-use resumes in seconds.
              </li>
            </ul>
          </div>

          {/* RIGHT CARD */}
          <div className="bg-[#111118] border border-white/10 rounded-2xl p-3 shadow-lg w-full max-w-md mx-auto">

            <div className="bg-[#f4f5f7] rounded-xl p-4 text-[#1a1a1a]">

              {/* Top Bar */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium">Preview</span>

                <div className="flex items-center gap-2">
                  <button className="text-[10px] bg-gray-200 px-2 py-1 rounded">
                    ⛶
                  </button>
                  <button className="text-[10px] bg-blue-600 text-white px-2 py-1 rounded">
                    Download
                  </button>
                </div>
              </div>

              <div className="flex gap-3">

                {/* LEFT RESUME */}
                <div className="bg-white rounded-lg p-3 flex-1">

                  <h2 className="text-[13px] font-semibold">ANIRUDH</h2>
                  <p className="text-[10px] text-blue-600 mb-2">
                    SENIOR FRONTEND ENGINEER
                  </p>

                  <p className="text-[9px] text-gray-500 mb-2">
                    anirudh@email.com · SF
                  </p>

                  <div className="mb-2">
                    <p className="text-[9px] font-medium mb-1">
                      SUMMARY
                    </p>
                    <p className="text-[9px] text-gray-600">
                      Innovative Frontend Engineer with 8+ years experience.
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] font-medium mb-1">
                      EXPERIENCE
                    </p>
                    <p className="text-[9px]">Lead Engineer · 2020—Present</p>
                    <p className="text-[9px]">Frontend Dev · 2018—2020</p>
                  </div>

                </div>

                {/* RIGHT TEMPLATES */}
                <div className="w-[100px]">

                  <p className="text-[9px] text-gray-500 mb-2">TEMPLATES</p>

                  <div className="bg-white border-2 border-blue-500 rounded-lg p-2 mb-2 text-center">
                    <div className="h-8 bg-gray-100 rounded mb-1"></div>
                    <p className="text-[8px] text-blue-600">Mono</p>
                  </div>

                  <div className="bg-white border rounded-lg p-2 mb-2">
                    <div className="h-6 bg-gray-100 rounded"></div>
                  </div>

                  <div className="bg-white border rounded-lg p-2">
                    <div className="h-6 bg-gray-100 rounded"></div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Slide3;