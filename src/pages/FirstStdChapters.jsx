import { useState } from "react";
import Colors1 from "./Colors1";

export default function FirstStdChapters({ goBack }) {

  const [showColors, setShowColors] = useState(false);

  // OPEN COLORS PAGE
  if (showColors) {
    return <Colors1 goBack={() => setShowColors(false)} />;
  }

  const chapters = [
    { id: 1, title: "Alphabets A–Z", emoji: "🔤", color: "#dcfce7" },
    { id: 2, title: "Numbers 1–100", emoji: "🔢", color: "#dbeafe" },
    { id: 3, title: "Colors", emoji: "🎨", color: "#ede9fe" },
    { id: 4, title: "Fruits", emoji: "🍎", color: "#fef3c7" },
    { id: 5, title: "Vegetables", emoji: "🥕", color: "#d1fae5" },
    { id: 6, title: "Animals", emoji: "🐶", color: "#fee2e2" },
    { id: 7, title: "Birds", emoji: "🐦", color: "#e0f2fe" },
    { id: 8, title: "Body Parts", emoji: "🧠", color: "#fce7f3" },
    { id: 9, title: "Family Members", emoji: "👨‍👩‍👧‍👦", color: "#fef9c3" },
    { id: 10, title: "Things at Home", emoji: "🏠", color: "#e0e7ff" },
    { id: 11, title: "Things in School", emoji: "🏫", color: "#cffafe" },
    { id: 12, title: "Action Words", emoji: "🏃", color: "#f1f5f9" },
    { id: 13, title: "Daily Questions", emoji: "❓", color: "#fee2e2" },
    { id: 14, title: "Fun Revision Quiz", emoji: "🎯", color: "#fef3c7" },
  ];

  const getMaxPoints = (id) => {
    const values = [10, 15, 20];
    return values[id % values.length];
  };

  return (
    <div className="min-h-screen bg-green-100 p-4 flex flex-col items-center">

      {/* HEADER */}
      <div className="w-full max-w-3xl flex items-center justify-between mb-6">

        {/* BACK BUTTON */}
        <button
          onClick={goBack}
          className="text-green-700 font-bold text-lg"
        >
          ← Back
        </button>

        <h1 className="text-xl sm:text-2xl font-black text-green-800">
          1st Standard Learning Path
        </h1>

        <div></div>
      </div>

      {/* SUBTITLE */}
      <p className="text-green-700 font-semibold mb-4 text-center">
        Earn points by completing lessons 🚀
      </p>

      {/* CHAPTER GRID */}
      <div className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-3 gap-4">

        {chapters.map((ch) => {

          const maxPoints = getMaxPoints(ch.id);
          const currentPoints = 0;

          return (
            <div
              key={ch.id}
              onClick={() => {
                if (ch.title === "Colors") {
                  setShowColors(true);
                }
              }}
              className="rounded-2xl p-4 shadow-md text-center font-bold cursor-pointer hover:scale-105 transition duration-300"
              style={{ backgroundColor: ch.color }}
            >

              <div className="text-4xl">{ch.emoji}</div>

              <h2 className="mt-2 text-gray-800 text-sm">
                Chapter {ch.id}
              </h2>

              <p className="text-green-900 font-black text-sm">
                {ch.title}
              </p>

              <div className="mt-2 text-sm font-bold text-green-900 opacity-80">
                ⭐ {currentPoints}/{maxPoints} Points
              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}