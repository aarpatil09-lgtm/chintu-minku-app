import { useState } from "react";

import Home from "./pages/Home";
import ChooseFriend from "./pages/ChooseFriend";
import SelectClass from "./pages/SelectClass";
import FirstStdChapters from "./pages/FirstStdChapters";
import SecondStdChapters from "./pages/SecondStdChapters";
import HolidayFun from "./pages/HolidayZone";

function App() {

  const [page, setPage] = useState("home");

  const [selectedFriend, setSelectedFriend] = useState("");

  // OPEN FRIEND PAGE
  const openFriendPage = () => {
    setPage("friend");
  };

  // AFTER FRIEND SELECT
  const handleFriendSelect = (friend) => {
    setSelectedFriend(friend);
    setPage("class");
  };

  return (
    <>

      {/* HOME */}
      {page === "home" && (
        <Home
          goToFriend={openFriendPage}
        />
      )}

      {/* FRIEND PAGE */}
      {page === "friend" && (
        <ChooseFriend
          goBack={() => setPage("home")}
          goNext={handleFriendSelect}
        />
      )}

      {/* SELECT CLASS */}
      {page === "class" && (
        <SelectClass
          goBack={() => setPage("friend")}
          goToFirstStd={() => setPage("firstStd")}
          goToSecondStd={() => setPage("secondStd")}
          goToHoliday={() => setPage("holiday")}
        />
      )}

      {/* FIRST STD */}
      {page === "firstStd" && (
        <FirstStdChapters
          goBack={() => setPage("class")}
        />
      )}

      {/* SECOND STD */}
      {page === "secondStd" && (
        <SecondStdChapters
          goBack={() => setPage("class")}
        />
      )}

      {/* HOLIDAY PAGE */}
      {page === "holiday" && (
        <HolidayFun
          goBack={() => setPage("class")}
        />
      )}

    </>
  );
}

export default App;