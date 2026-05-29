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

import Pronouns from "./pages/Pronouns";
import DailySentences from "./pages/DailySentences";
import SchoolThings from "./pages/SchoolThings";
import FamilyFriends from "./pages/FamilyFriends";

import AnimalsActions from "./pages/AnimalsActions";

import MyDay from "./pages/MyDaily";
import Opposites from "./pages/Opposites";
import Stories from "./pages/Stories";

import ReadingPractices from "./pages/ReadingPractices";
import WritingPractices from "./pages/WritingPractices";

import Quiz from "./pages/Quiz";

// ⭐ ADDED THIS (IMPORTANT FIX)
import HolidayActivities from "./pages/HolidayActivities";

export default function App() {

  const [page, setPage] = useState("home");
  const [entry, setEntry] = useState("home");

  const go = (next) => {
    setEntry(page);
    setPage(next);
  };

  const goBack = () => {

    if (entry === "home") {
      setPage("home");
      return;
    }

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

    if (
      page === "alphabet" ||
      page === "numbers" ||
      page === "colors" ||
      page === "animals"
    ) {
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

      {page === "friend" && (
        <ChooseFriend goBack={goBack} goNext={() => go("selectclass")} />
      )}

      {page === "selectclass" && (
        <SelectClass goBack={goBack} goNext={(val) => setPage(val)} />
      )}

      {page === "firststd" && (
        <FirstStdChapters goBack={goBack} />
      )}

      {page === "secondstd" && (
        <SecondStdChapters goBack={goBack} openPage={setPage} />
      )}

      {page === "holiday" && (
        <HolidayZone
          goBack={goBack}
          goToSelfLearning={() => go("selflearning")}
          goToFun={() => go("fun")}
        />
      )}

      {page === "selflearning" && (
        <SelfLearning
          goBack={goBack}
          goToAlphabet={() => go("alphabet")}
          goToNumbers={() => go("numbers")}
          goToColors={() => go("colors")}
          goToAnimals={() => go("animals")}
        />
      )}

      {page === "alphabet" && <Alphabet goBack={goBack} />}
      {page === "numbers" && <Numbers goBack={goBack} />}
      {page === "colors" && <Colors goBack={goBack} />}
      {page === "animals" && <Animals goBack={goBack} />}

      {page === "pronouns" && (
        <Pronouns goBack={() => setPage("secondstd")} />
      )}

      {page === "dailysentences" && (
        <DailySentences goBack={() => setPage("secondstd")} />
      )}

      {page === "schoolthings" && (
        <SchoolThings goBack={() => setPage("secondstd")} />
      )}

      {page === "familyfriends" && (
        <FamilyFriends goBack={() => setPage("secondstd")} />
      )}

      {page === "animalsactions" && (
        <AnimalsActions goBack={() => setPage("secondstd")} />
      )}

      {page === "myday" && (
        <MyDay goBack={() => setPage("secondstd")} />
      )}

      {page === "opposites" && (
        <Opposites goBack={() => setPage("secondstd")} />
      )}

      {page === "stories" && (
        <Stories goBack={() => setPage("secondstd")} />
      )}

      {page === "reading" && (
        <ReadingPractices goBack={() => setPage("secondstd")} />
      )}

      {page === "writing" && (
        <WritingPractices goBack={() => setPage("secondstd")} />
      )}

      {/* ⭐ FIXED: HOLIDAY ACTIVITIES PAGE */}
      {page === "holidayactivities" && (
        <HolidayActivities goBack={() => setPage("secondstd")} />
      )}

      {page === "quiz" && (
        <Quiz goBack={() => setPage("secondstd")} />
      )}

      {page === "fun" && (
        <Fun goBack={() => setPage("home")} />
      )}

    </div>
  );
}