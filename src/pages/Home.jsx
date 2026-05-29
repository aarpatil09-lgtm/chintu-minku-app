import boy from "../assets/boy.png";
import girl from "../assets/girl.png";
import holiday from "../assets/holiday.png";

export default function Home({
  goToFriend,
  goToFirstStd,
  goToSecondStd,
  goToHolidayZone,
}) {
  return (
    <div className="min-h-screen bg-[#cfefff] p-2 sm:p-4">

      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto bg-[#eefcff] rounded-[30px] overflow-hidden border-[5px] border-[#7ed0ff] shadow-xl">

        {/* NAVBAR */}
        <div className="bg-white px-4 sm:px-6 py-3 flex items-center justify-between flex-wrap gap-4">

          {/* LOGO */}
          <div className="flex items-center gap-3">
            <img
              src={boy}
              alt=""
              className="w-12 h-12 object-contain"
            />

            <div>
              <h1 className="text-xl sm:text-2xl font-black text-blue-700 leading-none">
                Chintu Minku
              </h1>

              <p className="text-gray-500 text-sm font-semibold">
                English Adventure
              </p>
            </div>
          </div>

          {/* NAV BUTTONS */}
          <div className="flex items-center gap-2 sm:gap-4 flex-wrap">

            <button className="bg-blue-500 text-white px-4 py-2 rounded-full font-bold shadow">
              Home
            </button>

            <button
              onClick={goToFirstStd}
              className="font-bold text-gray-700 hover:text-blue-600"
            >
              1st Standard
            </button>

            <button
              onClick={goToSecondStd}
              className="font-bold text-gray-700 hover:text-blue-600"
            >
              2nd Standard
            </button>

            <button
              onClick={goToHolidayZone}
              className="font-bold text-gray-700 hover:text-blue-600"
            >
              Holiday Fun
            </button>

          </div>
        </div>

        {/* HERO SECTION */}
        <div className="relative overflow-hidden bg-gradient-to-b from-[#f7fdff] to-[#dff6ff] px-4 py-10 sm:py-14 text-center">

          {/* CLOUDS */}
          <div className="absolute top-6 left-10 text-6xl opacity-30">☁️</div>
          <div className="absolute top-12 right-16 text-5xl opacity-30">☁️</div>

          {/* TREES */}
          <div className="absolute bottom-0 left-0 text-[110px]">🌳</div>
          <div className="absolute bottom-0 right-0 text-[110px]">🌳</div>

          <p className="text-xl sm:text-2xl font-bold text-gray-700">
            Welcome to
          </p>

          <h1 className="text-5xl sm:text-7xl font-black leading-none mt-3">
            <span className="text-blue-600">Chintu</span>{" "}
            <span className="text-pink-500">Minku</span>
          </h1>

          <h2 className="text-2xl sm:text-4xl font-black text-gray-800 mt-4">
            English Adventure
          </h2>

          <p className="mt-5 text-lg sm:text-2xl text-green-700 font-black">
            चला खेळत खेळत इंग्रजी शिकुया!
          </p>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">

            {/* 1ST STD */}
            <div className="bg-gradient-to-b from-green-400 to-green-600 rounded-[28px] p-5 text-white shadow-lg relative overflow-hidden">

              <div className="text-4xl">📘</div>

              <h2 className="text-3xl font-black mt-3">
                1st
              </h2>

              <p className="font-bold text-lg">
                Standard
              </p>

              <img
                src={boy}
                alt=""
                className="w-24 h-24 object-contain mx-auto mt-2"
              />

              <button
                onClick={goToFriend}
                className="mt-4 bg-green-800 hover:bg-green-900 px-8 py-3 rounded-full font-black text-lg shadow-md"
              >
                Start
              </button>
            </div>

            {/* 2ND STD */}
            <div className="bg-gradient-to-b from-blue-400 to-blue-700 rounded-[28px] p-5 text-white shadow-lg relative overflow-hidden">

              <div className="text-4xl">📗</div>

              <h2 className="text-3xl font-black mt-3">
                2nd
              </h2>

              <p className="font-bold text-lg">
                Standard
              </p>

              <img
                src={girl}
                alt=""
                className="w-24 h-24 object-contain mx-auto mt-2"
              />

              <button
                onClick={goToFriend}
                className="mt-4 bg-blue-900 hover:bg-blue-950 px-8 py-3 rounded-full font-black text-lg shadow-md"
              >
                Start
              </button>
            </div>

            {/* HOLIDAY */}
            <div className="bg-gradient-to-b from-purple-400 to-purple-700 rounded-[28px] p-5 text-white shadow-lg relative overflow-hidden">

              <div className="text-4xl">☀️</div>

              <h2 className="text-3xl font-black mt-3">
                Holiday
              </h2>

              <p className="font-bold text-lg">
                Fun
              </p>

              <img
                src={holiday}
                alt=""
                className="w-24 h-24 object-contain mx-auto mt-2"
              />

              <button
                onClick={goToFriend}
                className="mt-4 bg-purple-900 hover:bg-purple-950 px-8 py-3 rounded-full font-black text-lg shadow-md"
              >
                Start
              </button>
            </div>

          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="bg-white px-4 py-3 flex flex-wrap justify-center sm:justify-between gap-3 text-sm font-bold">

          <div className="flex items-center gap-2 text-green-700">
            🛡️ Safe Learning
          </div>

          <div className="flex items-center gap-2 text-yellow-600">
            🌟 Fun Activities
          </div>

          <div className="flex items-center gap-2 text-blue-700">
            🎤 Voice Learning
          </div>

          <div className="flex items-center gap-2 text-orange-600">
            ⭐ Learn with Fun
          </div>

        </div>
      </div>
    </div>
  );
}