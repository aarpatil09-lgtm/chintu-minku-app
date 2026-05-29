import { useState } from "react";

export default function HolidayActivities({ goBack }) {

  const activities = [
    {
      title: "🎨 Colour Practice",
      desc: "Tap and learn colours in English + Marathi",
      type: "colors"
    },
    {
      title: "✏️ New Words",
      desc: "Learn 5 easy English words daily",
      type: "words"
    },
    {
      title: "📖 Story Time",
      desc: "Read small simple stories",
      type: "story"
    },
    {
      title: "🔤 Marathi → English",
      desc: "Practice translation easily",
      type: "translate"
    },
    {
      title: "🎤 Speak Practice",
      desc: "Say words loudly and learn pronunciation",
      type: "speak"
    },
    {
      title: "🧠 Quick Quiz",
      desc: "Fun 3-question game for revision",
      type: "quiz"
    }
  ];

  const [active, setActive] = useState(null);

  const colors = [
    { en: "Red", mr: "लाल" },
    { en: "Blue", mr: "निळा" },
    { en: "Green", mr: "हिरवा" },
    { en: "Yellow", mr: "पिवळा" },
    { en: "Pink", mr: "गुलाबी" }
  ];

  const words = [
    { en: "Apple", mr: "सफरचंद" },
    { en: "Book", mr: "पुस्तक" },
    { en: "School", mr: "शाळा" },
    { en: "Dog", mr: "कुत्रा" },
    { en: "Cat", mr: "मांजर" }
  ];

  const stories = [
    "A boy helps his mother every day.",
    "A cat and dog become friends.",
    "The sun shines and children play happily."
  ];

  const renderContent = () => {
    if (!active) return null;

    if (active === "colors") {
      return (
        <div className="mt-4 space-y-3">
          {colors.map((c, i) => (
            <div key={i} className="bg-pink-50 p-3 rounded-xl shadow">
              <p className="font-black text-lg">{c.en} - {c.mr}</p>
            </div>
          ))}
        </div>
      );
    }

    if (active === "words") {
      return (
        <div className="mt-4 space-y-3">
          {words.map((w, i) => (
            <div key={i} className="bg-blue-50 p-3 rounded-xl shadow">
              <p className="font-black text-lg">{w.en} - {w.mr}</p>
            </div>
          ))}
        </div>
      );
    }

    if (active === "story") {
      return (
        <div className="mt-4 space-y-3">
          {stories.map((s, i) => (
            <div key={i} className="bg-yellow-50 p-3 rounded-xl shadow">
              <p className="font-semibold">{s}</p>
            </div>
          ))}
        </div>
      );
    }

    if (active === "translate") {
      return (
        <div className="mt-4 space-y-3">
          <div className="bg-green-50 p-3 rounded-xl shadow">
            <p className="font-black">Apple = सफरचंद</p>
          </div>
          <div className="bg-green-50 p-3 rounded-xl shadow">
            <p className="font-black">Book = पुस्तक</p>
          </div>
          <div className="bg-green-50 p-3 rounded-xl shadow">
            <p className="font-black">School = शाळा</p>
          </div>
        </div>
      );
    }

    if (active === "speak") {
      return (
        <div className="mt-4 bg-purple-50 p-4 rounded-xl text-center">
          <p className="text-lg font-bold">👉 Speak these words:</p>
          <p className="mt-2">Apple 🍎</p>
          <p>School 🏫</p>
          <p>Dog 🐶</p>
        </div>
      );
    }

    if (active === "quiz") {
      return (
        <div className="mt-4 bg-indigo-50 p-4 rounded-xl text-center">
          <p className="font-black">Q: Apple means?</p>
          <button className="block w-full mt-2 bg-white p-2 rounded">A) सफरचंद</button>
          <button className="block w-full mt-2 bg-white p-2 rounded">B) कुत्रा</button>
          <button className="block w-full mt-2 bg-white p-2 rounded">C) शाळा</button>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 to-blue-200 p-4 flex justify-center">

      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-blue-300">

        {/* TOP BAR */}
        <div className="bg-blue-500 text-white px-5 py-4 flex justify-between items-center">
          <button onClick={goBack} className="text-2xl font-black">
            ←
          </button>

          <h1 className="font-black text-lg sm:text-xl">
            ⛱️ Holiday Learning
          </h1>

          <span>🌞</span>
        </div>

        {/* HEADER */}
        <div className="text-center p-5">
          <h2 className="text-2xl font-black text-blue-700">
            Learn by Playing 🎉
          </h2>
          <p className="text-gray-600 font-semibold mt-2">
            Tap any activity and start learning
          </p>
        </div>

        {/* CARDS */}
        <div className="p-4 grid gap-4">
          {activities.map((item, i) => (
            <div
              key={i}
              onClick={() =>
                setActive(active === item.type ? null : item.type)
              }
              className="p-4 rounded-2xl shadow-md text-center bg-gradient-to-r from-blue-100 to-purple-100 cursor-pointer hover:scale-[1.02] transition"
            >
              <h2 className="text-lg font-black text-gray-800">
                {item.title}
              </h2>
              <p className="text-gray-600 font-medium mt-1">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* DYNAMIC CONTENT */}
        <div className="p-4">
          {renderContent()}
        </div>

        {/* FOOTER */}
        <div className="text-center p-4 text-sm text-gray-500">
          🌟 Learn little every day, become strong every day 🌟
        </div>

      </div>
    </div>
  );
}