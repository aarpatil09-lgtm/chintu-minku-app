export default function SelfLearning({
  goBack,
  goToAlphabet,
  goToNumbers,
  goToColors,
  goToAnimals
}) {

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-pink-50 to-yellow-50 p-5">

      <button
        onClick={goBack}
        className="mb-4 bg-white px-4 py-2 rounded-full font-bold shadow"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-black text-center text-blue-700 mb-6">
        🌈 Self Learning
      </h1>

      <div className="grid grid-cols-2 gap-5 max-w-md mx-auto">

        <div
          onClick={goToAlphabet}
          className="bg-pink-100 p-6 rounded-2xl text-center font-bold shadow cursor-pointer"
        >
          🔤 Alphabet
        </div>

        <div
          onClick={goToNumbers}
          className="bg-sky-100 p-6 rounded-2xl text-center font-bold shadow cursor-pointer"
        >
          🔢 Numbers
        </div>

        <div
          onClick={goToColors}
          className="bg-yellow-100 p-6 rounded-2xl text-center font-bold shadow cursor-pointer"
        >
          🎨 Colors
        </div>

        <div
          onClick={goToAnimals}
          className="bg-green-100 p-6 rounded-2xl text-center font-bold shadow cursor-pointer"
        >
          🐾 Animals
        </div>

      </div>
    </div>
  );
}