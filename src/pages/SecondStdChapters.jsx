export default function SecondStdChapters({ goBack }) {

  const chapters = [
    { id: 1, title: "Pronouns", emoji: "👦", color: "#dbeafe" },
    { id: 2, title: "Daily Sentences", emoji: "💬", color: "#e0f2fe" },
    { id: 3, title: "School Things", emoji: "🎒", color: "#dbeafe" },
    { id: 4, title: "Family & Friends", emoji: "👨‍👩‍👧", color: "#e0f2fe" },
    { id: 5, title: "Animals & Actions", emoji: "🐶", color: "#dbeafe" },
    { id: 6, title: "My Day", emoji: "⏰", color: "#e0f2fe" },
    { id: 7, title: "Opposites", emoji: "🍦", color: "#dbeafe" },
    { id: 8, title: "Simple Stories", emoji: "📖", color: "#e0f2fe" },
    { id: 9, title: "Reading Practice", emoji: "🧒", color: "#dbeafe" },
    { id: 10, title: "Writing Practice", emoji: "✏️", color: "#e0f2fe" },
    { id: 11, title: "Holiday Activities", emoji: "⛱️", color: "#dbeafe" },
    { id: 12, title: "Final Quiz", emoji: "🏆", color: "#e0f2fe" },
  ];

  const getMaxPoints = (id) => {
    const values = [15, 20, 25];
    return values[id % values.length];
  };

  return (

    <div className="min-h-screen bg-sky-200 p-4 flex justify-center">

      <div className="w-full max-w-5xl bg-[#eefcff] rounded-3xl shadow-2xl overflow-hidden border-4 border-sky-300">

        {/* TOP BAR */}
        <div className="bg-blue-500 text-white px-5 py-4 flex items-center justify-between">

          <button
            onClick={goBack}
            className="font-bold text-lg"
          >
            ←
          </button>

          <h1 className="font-black text-lg sm:text-2xl">
            2nd Standard - Chapters
          </h1>

          <div className="text-xl">
            🔊
          </div>

        </div>

        {/* CHAPTER GRID */}
        <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">

          {chapters.map((ch) => {

            const maxPoints = getMaxPoints(ch.id);

            return (

              <div
                key={ch.id}
                className="bg-white rounded-2xl p-3 shadow hover:scale-105 duration-300 cursor-pointer border"
              >

                {/* NUMBER */}
                <div className="bg-green-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm font-black">
                  {ch.id}
                </div>

                {/* TITLE */}
                <h2 className="mt-2 text-sm font-black text-gray-800 leading-tight">
                  {ch.title}
                </h2>

                {/* EMOJI */}
                <div className="text-5xl text-center my-3">
                  {ch.emoji}
                </div>

                {/* POINTS */}
                <div className="text-sm font-bold text-gray-600 text-center">
                  ⭐ 0/{maxPoints}
                </div>

              </div>

            );
          })}

        </div>

        {/* PROGRESS BAR */}
        <div className="px-4 pb-5">

          <div className="flex justify-between items-center mb-2">

            <p className="font-bold text-blue-700">
              Your Progress
            </p>

            <p className="font-black text-blue-700">
              0/220
            </p>

          </div>

          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">

            <div className="bg-yellow-400 h-full w-[0%] rounded-full"></div>

          </div>

        </div>

      </div>

    </div>

  );
}