export default function HolidayFun({ goBack }) {

  const activities = [
    {
      id: 1,
      title: "Drawing Fun",
      emoji: "🎨",
      color: "#ffe4ec",
      points: 15,
    },
    {
      id: 2,
      title: "Music Time",
      emoji: "🎵",
      color: "#efe3ff",
      points: 20,
    },
    {
      id: 3,
      title: "Video Games",
      emoji: "🎮",
      color: "#dff4ff",
      points: 25,
    },
    {
      id: 4,
      title: "Story Books",
      emoji: "📚",
      color: "#fff4d6",
      points: 10,
    },
    {
      id: 5,
      title: "Dance Party",
      emoji: "💃",
      color: "#ffe6ef",
      points: 15,
    },
    {
      id: 6,
      title: "Beach Picnic",
      emoji: "🏖",
      color: "#ddfbff",
      points: 20,
    },
  ];

  return (

    <div
      className="min-h-screen p-4 sm:p-6"
      style={{
        background:
          "linear-gradient(to bottom, #fef7ff, #f8fbff, #fffdf7)",
      }}
    >

      {/* MAIN BOX */}
      <div className="max-w-7xl mx-auto bg-white rounded-[45px] overflow-hidden shadow-2xl border border-[#ececff]">

        {/* HERO */}
        <div
          className="relative overflow-hidden px-6 sm:px-10 py-14"
          style={{
            background:
              "linear-gradient(to right, #fff1f5, #f5f3ff, #eff6ff)",
          }}
        >

          {/* FLOATING CIRCLES */}
          <div className="absolute top-10 left-10 w-24 h-24 rounded-full bg-pink-200 opacity-40"></div>

          <div className="absolute bottom-10 right-16 w-36 h-36 rounded-full bg-yellow-200 opacity-40"></div>

          <div className="absolute top-24 right-1/3 w-20 h-20 rounded-full bg-violet-200 opacity-40"></div>

          {/* BACK */}
          <button
            onClick={goBack}
            className="relative z-10 text-pink-500 font-black text-lg"
          >
            ← Back
          </button>

          {/* CONTENT */}
          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center mt-8">

            {/* LEFT */}
            <div>

              <div className="bg-white inline-block px-5 py-2 rounded-full shadow text-pink-500 font-black">
                🌈 HOLIDAY SPECIAL
              </div>

              <h1 className="mt-6 text-5xl sm:text-7xl font-black leading-tight text-gray-800">
                Holiday
                <br />
                Fun Zone
              </h1>

              <p className="mt-6 text-lg sm:text-2xl text-gray-500 font-bold leading-relaxed max-w-xl">
                Enjoy games, drawing, dancing,
                stories and exciting activities
                with Chintu & Minku.
              </p>

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-4 mt-8">

                <button className="bg-pink-500 text-white px-8 py-4 rounded-full text-lg font-black shadow-xl hover:scale-105 duration-300">
                  Start Fun
                </button>

                <button className="bg-white px-8 py-4 rounded-full text-lg font-black shadow border text-gray-700 hover:scale-105 duration-300">
                  Explore
                </button>

              </div>

            </div>

            {/* RIGHT */}
            <div className="flex justify-center">

              <div className="bg-white rounded-[40px] p-8 shadow-2xl border border-[#f0f0f0] rotate-3 hover:rotate-0 duration-300">

                <div
                  className="rounded-[35px] px-10 py-12 text-center"
                  style={{
                    background:
                      "linear-gradient(to bottom, #fff7ed, #fdf2f8)",
                  }}
                >

                  <div className="text-[120px]">
                    🌴
                  </div>

                  <h2 className="text-3xl font-black text-gray-800 mt-2">
                    Happy Holidays
                  </h2>

                  <p className="text-gray-500 font-bold mt-3">
                    Learn & Enjoy Everyday
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ACTIVITIES */}
        <div className="px-6 sm:px-10 py-14">

          {/* TOP */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10">

            <div>

              <h2 className="text-4xl font-black text-gray-800">
                Fun Activities
              </h2>

              <p className="text-gray-500 font-bold mt-2">
                Complete activities and earn stars ⭐
              </p>

            </div>

            <div className="bg-yellow-100 text-yellow-700 px-6 py-3 rounded-full font-black shadow">
              ⭐ 0/105 Points
            </div>

          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {activities.map((item) => (

              <div
                key={item.id}
                className="rounded-[35px] p-7 shadow-xl hover:-translate-y-2 duration-300 cursor-pointer relative overflow-hidden"
                style={{ backgroundColor: item.color }}
              >

                {/* SHAPE */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-white opacity-40 rounded-full"></div>

                {/* TOP */}
                <div className="flex items-center justify-between relative z-10">

                  <div className="text-6xl">
                    {item.emoji}
                  </div>

                  <div className="bg-white px-4 py-2 rounded-full text-sm font-black text-gray-700 shadow">
                    ⭐ 0/{item.points}
                  </div>

                </div>

                {/* TITLE */}
                <h3 className="mt-8 text-3xl font-black text-gray-800 relative z-10">
                  {item.title}
                </h3>

                {/* TEXT */}
                <p className="mt-4 text-gray-600 font-semibold leading-relaxed relative z-10">
                  Enjoy exciting holiday activities
                  and learn with games, stories
                  and creativity.
                </p>

                {/* BUTTON */}
                <button className="mt-7 bg-white w-full py-4 rounded-2xl font-black text-gray-700 shadow-lg hover:scale-105 duration-300 relative z-10">
                  Start Activity
                </button>

              </div>

            ))}

          </div>

        </div>

        {/* FOOTER */}
        <div
          className="px-6 sm:px-10 py-8 border-t"
          style={{
            background:
              "linear-gradient(to right, #fff1f2, #f5f3ff, #eff6ff)",
          }}
        >

          <div className="flex flex-wrap justify-center gap-8 text-center">

            <div className="font-black text-pink-500 text-lg">
              🎨 Creative Learning
            </div>

            <div className="font-black text-violet-500 text-lg">
              🎵 Music & Dance
            </div>

            <div className="font-black text-sky-500 text-lg">
              🎮 Fun Games
            </div>

            <div className="font-black text-orange-500 text-lg">
              🌈 Happy Holidays
            </div>

          </div>

        </div>

      </div>

    </div>

  );
}