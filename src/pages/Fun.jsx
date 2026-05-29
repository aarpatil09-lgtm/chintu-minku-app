import { useState } from "react";

export default function Fun({ goBack }) {

  // ✅ 100% CORRECT DATA
  const data = [
    { marathi: "सफरचंद", en: "Apple" },
    { marathi: "केळे", en: "Banana" },
    { marathi: "कुत्रा", en: "Dog" },
    { marathi: "मांजर", en: "Cat" },
    { marathi: "गाय", en: "Cow" },
    { marathi: "पाणी", en: "Water" },
    { marathi: "झाड", en: "Tree" },
    { marathi: "घर", en: "House" },
    { marathi: "पुस्तक", en: "Book" },
    { marathi: "शाळा", en: "School" }
  ];

  const [game, setGame] = useState(null);

  // GAME 1 STATES
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState("");
  const [options, setOptions] = useState([]);

  // GAME 2 STATES
  const [selectedM, setSelectedM] = useState(null);
  const [matched, setMatched] = useState([]);

  const colors = [
    "#fde68a",
    "#a7f3d0",
    "#bfdbfe",
    "#fbcfe8",
    "#ddd6fe",
    "#fecaca",
    "#fef9c3",
    "#bae6fd",
    "#bbf7d0",
    "#fcd34d"
  ];

  // ================= GAME 1 (MCQ) =================
  const startMCQ = () => {
    setGame("mcq");
    setIndex(0);
    setScore(0);
    setMsg("");
    setTimeout(() => setOptions(getOptions(0)), 100);
  };

  const getOptions = (i) => {
    const current = data[i];

    const wrong = data
      .filter(x => x.en !== current.en)
      .slice(0, 3)
      .map(x => x.en);

    return [...wrong, current.en].sort(() => 0.5 - Math.random());
  };

  const handleMCQ = (opt) => {
    const current = data[index];

    if (opt === current.en) {
      setScore(score + 1);
      setMsg("🎉 Correct!");

      setTimeout(() => {
        setMsg("");

        if (index + 1 < data.length) {
          const next = index + 1;
          setIndex(next);
          setOptions(getOptions(next));
        } else {
          setGame("end");
        }
      }, 700);

    } else {
      setMsg("❌ Try Again!");
      setTimeout(() => setMsg(""), 700);
    }
  };

  // ================= GAME 2 (MATCH) =================
  const handleMatch = (marathi, english) => {

    const correct = data.find(d => d.marathi === marathi)?.en;

    if (correct === english) {
      setMatched([...matched, { marathi, english }]);
      setMsg("🎉 Correct!");
    } else {
      setMsg("❌ Wrong!");
    }

    setSelectedM(null);
    setTimeout(() => setMsg(""), 700);
  };

  const getColor = (word) => {
    const index = matched.findIndex(
      m => m.marathi === word || m.english === word
    );
    return index !== -1 ? colors[index % colors.length] : null;
  };

  const isMatchedEnglish = (en) =>
    matched.find(m => m.english === en);

  const shuffledEnglish = [...data]
    .map(d => d.en)
    .sort(() => 0.5 - Math.random());

  // ================= UI =================
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-pink-100 p-4">

      {/* HEADER */}
      <div className="flex justify-between items-center bg-white p-3 rounded-xl shadow">

        <button onClick={goBack} className="font-bold text-blue-600">
          ← Back
        </button>

        <h1 className="font-black text-xl text-pink-500">
          🎮 Fun Learning Game
        </h1>

        <div className="font-bold text-green-600">
          ⭐ {score + matched.length}
        </div>

      </div>

      {/* MENU */}
      {!game && (
        <div className="mt-10 grid gap-6">

          <button
            onClick={startMCQ}
            className="bg-white p-6 rounded-3xl shadow font-black text-xl"
          >
            📚 Game 1: MCQ Quiz (Marathi → English)
          </button>

          <button
            onClick={() => setGame("match")}
            className="bg-white p-6 rounded-3xl shadow font-black text-xl"
          >
            🔗 Game 2: Match Game
          </button>

        </div>
      )}

      {/* ================= GAME 1 ================= */}
      {game === "mcq" && game !== "end" && data[index] && (
        <>
          <div className="mt-8 bg-white p-6 rounded-3xl shadow text-center">

            <h2 className="text-2xl font-black">Marathi Word</h2>

            <div className="text-4xl mt-3 font-black text-blue-600">
              {data[index].marathi}
            </div>

          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">

            {options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleMCQ(opt)}
                className="bg-white p-4 rounded-2xl shadow font-bold text-lg"
              >
                {opt}
              </button>
            ))}

          </div>

          {msg && (
            <div className="text-center mt-4 font-black text-2xl">
              {msg}
            </div>
          )}

          <div className="text-center mt-4 font-bold">
            {index + 1} / {data.length}
          </div>
        </>
      )}

      {/* ================= GAME 2 ================= */}
      {game === "match" && (
        <>
          <div className="text-center mt-4 font-bold text-gray-700">
            👉 Click Marathi word then English word
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">

            {/* MARATHI */}
            <div className="space-y-3">

              {data.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedM(item.marathi)}
                  className="h-16 w-full flex items-center justify-center rounded-xl shadow font-bold text-lg"
                  style={{
                    backgroundColor:
                      selectedM === item.marathi
                        ? "#fde68a"
                        : getColor(item.marathi) || "white"
                  }}
                >
                  {item.marathi}
                </button>
              ))}

            </div>

            {/* ENGLISH RANDOM */}
            <div className="space-y-3">

              {shuffledEnglish.map((en, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (selectedM) {
                      handleMatch(selectedM, en);
                    }
                  }}
                  className="h-16 w-full flex items-center justify-center rounded-xl shadow font-bold text-lg"
                  style={{
                    backgroundColor: isMatchedEnglish(en)
                      ? "#a7f3d0"
                      : "white"
                  }}
                >
                  {en}
                </button>
              ))}

            </div>

          </div>

          {msg && (
            <div className="text-center mt-4 font-black text-2xl">
              {msg}
            </div>
          )}
        </>
      )}

      {/* ================= END ================= */}
      {game === "end" && (
        <div className="mt-20 text-center bg-white p-8 rounded-3xl shadow">

          <h1 className="text-4xl font-black text-green-600">
            🎉 Excellent Work!
          </h1>

          <p className="mt-4 text-xl font-bold">
            Score: ⭐ {score}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 bg-blue-500 text-white px-6 py-3 rounded-full font-bold"
          >
            🔄 Play Again
          </button>

        </div>
      )}

    </div>
  );
}