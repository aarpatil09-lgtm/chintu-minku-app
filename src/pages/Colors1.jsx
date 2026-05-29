import { useState } from "react";

export default function Colors1({ goBack }) {

  const colors = [
  {
    english: "RED",
    marathi: "लाल",
    pronunciation: "Red",
bg: "from-red-700 via-red-500 to-red-300",
    text: "text-red-700",
    button: "bg-red-500",
  },

  {
    english: "BLUE",
    marathi: "निळा",
    pronunciation: "Blue",
bg: "from-blue-700 via-blue-500 to-blue-300",
    text: "text-blue-700",
    button: "bg-blue-500",
  },

  {
    english: "GREEN",
    marathi: "हिरवा",
    pronunciation: "Green",
bg: "from-green-700 via-green-500 to-green-300",
    text: "text-green-700",
    button: "bg-green-500",
  },

  {
    english: "YELLOW",
    marathi: "पिवळा",
    pronunciation: "Yellow",
bg: "from-yellow-500 via-yellow-300 to-yellow-100",
    text: "text-yellow-700",
    button: "bg-yellow-400",
  },

  {
    english: "PINK",
    marathi: "गुलाबी",
    pronunciation: "Pink",
bg: "from-pink-700 via-pink-500 to-pink-300",
    text: "text-pink-700",
    button: "bg-pink-500",
  },

  {
    english: "PURPLE",
    marathi: "जांभळा",
    pronunciation: "Purple",
bg: "from-purple-700 via-purple-500 to-purple-300",
    text: "text-purple-700",
    button: "bg-purple-500",
  },

  {
    english: "ORANGE",
    marathi: "नारिंगी",
    pronunciation: "Orange",
bg: "from-orange-700 via-orange-500 to-orange-300",
    text: "text-orange-700",
    button: "bg-orange-500",
  },

  {
    english: "BROWN",
    marathi: "तपकिरी",
    pronunciation: "Brown",
bg: "from-amber-900 via-amber-700 to-amber-300",
    text: "text-amber-900",
    button: "bg-amber-700",
  },

  {
    english: "BLACK",
    marathi: "काळा",
    pronunciation: "Black",
bg: "from-amber-900 via-amber-700 to-amber-300",
    text: "text-black",
    button: "bg-black",
  },

  {
    english: "WHITE",
    marathi: "पांढरा",
    pronunciation: "White",
bg: "from-gray-200 via-white to-slate-100",
    text: "text-gray-500",
    button: "bg-gray-400",
  },
];

  const [index, setIndex] = useState(0);

  const current = colors[index];

  // SPEAK
  const speakWord = () => {
    const speech = new SpeechSynthesisUtterance(current.pronunciation);

    speech.rate = 0.8;
    speech.pitch = 1;
    speech.lang = "en-US";

    window.speechSynthesis.speak(speech);
  };

  // NEXT
  const nextColor = () => {
    if (index < colors.length - 1) {
      setIndex(index + 1);
    }
  };

  // PREVIOUS
  const prevColor = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
<div
  className={`w-80 h-44 rounded-[40px]
  ${current.card}
  shadow-2xl relative overflow-hidden`}
>


      {/* BACKGROUND BLOBS */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-white/20 rounded-full blur-3xl animate-bounce"></div>

      {/* PAGE */}
      <div className="min-h-screen flex flex-col px-5 py-6 relative z-10">

        {/* TOP BAR */}
        <div className="flex items-center justify-between">

          {/* BACK */}
          <button
            onClick={goBack}
            className="px-6 py-3 rounded-2xl
            bg-white/50 backdrop-blur-md
            shadow-xl text-gray-700 font-black
            hover:scale-105 transition"
          >
            ← Back
          </button>

          {/* LISTEN */}
          <button
            onClick={speakWord}
            className={`${current.button}
            px-6 py-3 rounded-2xl
            shadow-2xl text-white font-black text-lg
            hover:scale-105 transition`}
          >
            🔊 Listen
          </button>

        </div>

        {/* CENTER */}
        <div className="flex-1 flex flex-col items-center justify-center">

          {/* BIG COLOR CARD */}
          <div
            className={`w-80 h-44 rounded-[40px]
            ${current.card}
            shadow-2xl relative overflow-hidden`}
          >

            {/* SHINE */}
            <div className="absolute top-0 left-0 w-44 h-44 bg-white/20 rounded-full blur-3xl"></div>

            <div className="absolute bottom-0 right-0 w-56 h-56 bg-white/20 rounded-full blur-3xl"></div>

          </div>

          {/* BIG ENGLISH NAME */}
          <h1
            className={`mt-12 text-8xl font-black tracking-wide
            ${current.text}`}
          >
            {current.english}
          </h1>

          {/* MARATHI */}
          <h2
            className={`mt-5 text-5xl font-black
            ${current.text}`}
          >
            {current.marathi}
          </h2>

          {/* PRONUNCIATION */}
          <p className="mt-6 text-2xl font-bold text-gray-700">
            Pronunciation : {current.pronunciation}
          </p>

        </div>

        {/* BOTTOM */}
        <div className="flex items-center justify-between">

          {/* PREV */}
          <div className="w-28">

            {index !== 0 && (
              <button
                onClick={prevColor}
                className="w-full py-4 rounded-2xl
                bg-white/50 backdrop-blur-md
                shadow-xl text-gray-700 font-black
                hover:scale-105 transition"
              >
                ← Prev
              </button>
            )}

          </div>

          {/* PAGE */}
          <div
            className="px-5 py-3 rounded-2xl
            bg-white/50 backdrop-blur-md
            shadow-xl"
          >
            <p className="font-black text-lg text-gray-700">
              {index + 1} / {colors.length}
            </p>
          </div>

          {/* NEXT */}
          <div className="w-28">

            {index !== colors.length - 1 && (
              <button
                onClick={nextColor}
                className="w-full py-4 rounded-2xl
                bg-white/50 backdrop-blur-md
                shadow-xl text-gray-700 font-black
                hover:scale-105 transition"
              >
                Next →
              </button>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}