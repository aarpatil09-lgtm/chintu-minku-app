import boy from "../assets/boy.png";
import girl from "../assets/girl.png";

export default function ChooseFriend({ goBack, goNext }) {

  const handleSelect = (friend) => {
    goNext(friend);
  };

  return (

    <div className="min-h-screen bg-sky-200 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-[#eefcff] rounded-3xl border-4 border-sky-300 shadow-2xl overflow-hidden">

        {/* BACK */}
        <div className="p-4">
          <button
            onClick={goBack}
            className="text-blue-700 font-bold text-lg"
          >
            ← Back
          </button>
        </div>

        {/* TITLE */}
        <div className="text-center px-4">
          <h1 className="text-3xl font-black text-gray-800">
            Choose Your Friend
          </h1>

          <p className="text-green-700 font-bold mt-2 text-lg">
            तुमचा मित्र निवडा
          </p>
        </div>

        {/* FRIEND CARDS */}
        <div className="grid grid-cols-3 gap-3 p-4 mt-6">

          {/* CHINTU */}
          <div className="bg-white rounded-2xl p-3 shadow border text-center">
            <img src={boy} className="w-20 h-24 object-contain mx-auto" />

            <h2 className="font-black mt-2">Chintu</h2>

            <button
              onClick={() => handleSelect("Chintu")}
              className="bg-green-500 text-white rounded-full w-full mt-3 py-2 shadow-md text-lg"
            >
              🔊
            </button>
          </div>

          {/* MINKU */}
          <div className="bg-white rounded-2xl p-3 shadow border text-center">
            <img src={girl} className="w-20 h-24 object-contain mx-auto" />

            <h2 className="font-black mt-2">Minku</h2>

            <button
              onClick={() => handleSelect("Minku")}
              className="bg-pink-500 text-white rounded-full w-full mt-3 py-2 shadow-md text-lg"
            >
              🔊
            </button>
          </div>

          {/* TEACHER */}
          <div className="bg-white rounded-2xl p-3 shadow border text-center">
            <img src={girl} className="w-20 h-24 object-contain mx-auto" />

            <h2 className="font-black mt-2">Teacher</h2>

            <button
              onClick={() => handleSelect("Teacher")}
              className="bg-purple-500 text-white rounded-full w-full mt-3 py-2 shadow-md text-lg"
            >
              🔊
            </button>
          </div>

        </div>

        {/* MESSAGE */}
        <div className="p-4 pt-1">
          <div className="bg-white rounded-2xl p-3 shadow flex items-center gap-3 border">

            <img src={boy} className="w-14 h-14 object-contain" />

            <div>
              <p className="font-bold text-gray-800">
                नमस्कार! मी चिंटू.
              </p>

              <p className="text-sm text-gray-600 font-semibold mt-1">
                चला खेळत खेळत इंग्रजी शिकुया!
              </p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}