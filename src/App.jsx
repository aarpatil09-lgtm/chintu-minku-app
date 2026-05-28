import { useState } from "react";

import Home from "./components/Home";
import FirstStdChapters from "./components/FirstStdChapters";
import SecondStdChapters from "./components/SecondStdChapters";
import HolidayZone from "./components/HolidayZone";

export default function App() {

  const [page, setPage] = useState("home");

  return (

    <div>

      {/* HOME PAGE */}
      {page === "home" && (

        <Home
          goToFirstStd={() => setPage("firststd")}
          goToSecondStd={() => setPage("secondstd")}
          goToHolidayZone={() => setPage("holiday")}
        />

      )}

      {/* FIRST STANDARD PAGE */}
      {page === "firststd" && (

        <FirstStdChapters
          goBack={() => setPage("home")}
        />

      )}

      {/* SECOND STANDARD PAGE */}
      {page === "secondstd" && (

        <SecondStdChapters
          goBack={() => setPage("home")}
        />

      )}

      {/* HOLIDAY ZONE PAGE */}
      {page === "holiday" && (

        <HolidayZone
          goBack={() => setPage("home")}
        />

      )}

    </div>

  );
}