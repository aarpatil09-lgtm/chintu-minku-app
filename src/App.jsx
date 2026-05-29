import { useState } from "react";

import Home from "./pages/Home";
import ChooseFriend from "./pages/ChooseFriend";
import SelectClass from "./pages/SelectClass";

import SelfLearning from "./pages/SelfLearning";
import Fun from "./pages/Fun";

import FirstStdChapters from "./pages/FirstStdChapters";
import SecondStdChapters from "./pages/SecondStdChapters";
import HolidayZone from "./pages/HolidayZone";

import Alphabet from "./pages/Alphabet";
import Numbers from "./pages/Numbers";
import Colors from "./pages/Colors";
import Animals from "./pages/Animals";

export default function App() {

  const [page, setPage] = useState("home");

  // 🧠 track entry path
  const [entry, setEntry] = useState("home");

  // navigation helper
  const go = (next) => {
    setEntry(page);
    setPage(next);
  };

  // 🎯 SMART BACK LOGIC (IMPORTANT PART)
  const goBack = () => {

    // 🔵 FLOW 1: NAVBAR ENTRY → ALWAYS HOME
    if (entry === "home") {
      setPage("home");
      return;
    }

    // 🟢 FLOW 2: START FLOW BACK RULES
    if (page === "selectclass") {
      setPage("friend");
      return;
    }

    if (page === "friend") {
      setPage("home");
      return;
    }

    if (page === "firststd" || page === "secondstd" || page === "holiday") {
      setPage("selectclass");
      return;
    }

    if (page === "alphabet" || page === "numbers" || page === "colors" || page === "animals") {
      setPage("selflearning");
      return;
    }

    if (page === "selflearning") {
      setPage("holiday");
      return;
    }

    setPage("home");
  };

  return (
    <div>

      {/* HOME */}
      {page === "home" && (
        <Home
          goToFriend={() => go("friend")}
          goToSelfLearning={() => go("selflearning")}
          goToFun={() => go("fun")}
          goToFirstStd={() => go("firststd")}
          goToSecondStd={() => go("secondstd")}
          goToHolidayZone={() => go("holiday")}
        />
      )}

      {/* FRIEND */}
      {page === "friend" && (
        <ChooseFriend
          goBack={goBack}
          goNext={() => go("selectclass")}
        />
      )}

      {/* CLASS */}
      {page === "selectclass" && (
        <SelectClass
          goBack={goBack}
          goNext={(val) => setPage(val)}
        />
      )}

      {/* STD PAGES */}
      {page === "firststd" && (
        <FirstStdChapters goBack={goBack} />
      )}

      {page === "secondstd" && (
        <SecondStdChapters goBack={goBack} />
      )}

      {page === "holiday" && (
        <HolidayZone
          goBack={goBack}
          goToSelfLearning={() => go("selflearning")}
          goToFun={() => go("fun")}
        />
      )}

      {/* SELF LEARNING */}
      {page === "selflearning" && (
        <SelfLearning
          goBack={goBack}
          goToAlphabet={() => go("alphabet")}
          goToNumbers={() => go("numbers")}
          goToColors={() => go("colors")}
          goToAnimals={() => go("animals")}
        />
      )}

      {/* GAME PAGES */}
      {page === "alphabet" && (
        <Alphabet goBack={goBack} />
      )}

      {page === "numbers" && (
        <Numbers goBack={goBack} />
      )}

      {page === "colors" && (
        <Colors goBack={goBack} />
      )}

      {page === "animals" && (
        <Animals goBack={goBack} />
      )}

      {/* FUN */}
      {page === "fun" && (
        <Fun goBack={() => setPage("home")} />
      )}

    </div>
  );
}