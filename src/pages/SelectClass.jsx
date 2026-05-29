import { useState } from "react";

export default function SelectClass({ goBack, goNext }) {

  const [hovered, setHovered] = useState(null);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-sky-100 via-pink-50 to-yellow-50 overflow-hidden">

      {/* BACK */}
      <button
        onClick={goBack}
        className="absolute top-5 left-5 bg-white/70 backdrop-blur px-4 py-2 rounded-full font-bold text-gray-600 shadow"
      >
        ← Back
      </button>

      {/* FLOATING DECOR (VERY LIGHT MOVEMENT) */}
      <div className="absolute top-10 left-10 w-16 h-16 bg-pink-100 rounded-full animate-bounce opacity-60"></div>
      <div className="absolute bottom-20 right-10 w-20 h-20 bg-sky-100 rounded-full animate-bounce opacity-60"></div>

      {/* MAIN CARD */}
      <div className="w-full max-w-md bg-white/70 backdrop-blur-xl rounded-[35px] shadow-lg p-6">

        {/* TITLE */}
        <h1 className="text-center text-3xl font-black text-gray-700">
          📚 Select Class
        </h1>

        <p className="text-center text-gray-500 font-semibold mt-2">
          Choose your learning path ✨
        </p>

        {/* OPTIONS */}
        <div className="mt-8 space-y-5">

          {/* 1st STD */}
          <div
            onClick={() => goNext("firststd")}
            onMouseEnter={() => setHovered(1)}
            onMouseLeave={() => setHovered(null)}
            className={`cursor-pointer transition-all duration-300 p-5 rounded-3xl font-bold text-xl shadow-sm
              ${hovered === 1 ? "scale-105" : "scale-100"}
              bg-pink-50 text-gray-700`}
          >
            📘 1st Standard
          </div>

          {/* 2nd STD */}
          <div
            onClick={() => goNext("secondstd")}
            onMouseEnter={() => setHovered(2)}
            onMouseLeave={() => setHovered(null)}
            className={`cursor-pointer transition-all duration-300 p-5 rounded-3xl font-bold text-xl shadow-sm
              ${hovered === 2 ? "scale-105" : "scale-100"}
              bg-sky-50 text-gray-700`}
          >
            ✏️ 2nd Standard
          </div>

          {/* HOLIDAY */}
          <div
            onClick={() => goNext("holiday")}
            onMouseEnter={() => setHovered(3)}
            onMouseLeave={() => setHovered(null)}
            className={`cursor-pointer transition-all duration-300 p-5 rounded-3xl font-bold text-xl shadow-sm
              ${hovered === 3 ? "scale-105" : "scale-100"}
              bg-purple-50 text-gray-700`}
          >
            🎨 Holiday Zone
          </div>

        </div>

        {/* FOOTER */}
        <p className="text-center mt-6 text-sm text-gray-400 font-semibold">
          🌈 Learn with joy
        </p>

      </div>
    </div>
  );
}