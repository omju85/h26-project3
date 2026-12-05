import "./App.css";
import { questions } from "./questions";
import { useState } from "react";

type Screen = "start" | "quiz" | "results";

function App() {
  const [screen, setScreen] = useState<Screen>("start");

  return (
    <main>
      <h1>The "Unbearable Questions of Being" Quiz</h1>
      {screen === "start" && (
        <>
          <p>
            Í gegnum mannkynssöguna hafa komið upp tímabil þar sem fólk var að
            leika sér með hættulega þekkingu eins og t.d. witchcraft. Sumt fólk
            tapaði lífinu bara við það að eltast við svona visku.
          </p>
          <p>Hérna koma nokkur dæmi um hættulega visku.</p>
          <button onClick={() => setScreen("quiz")}>
            Start the quiz at your own peril
          </button>
        </>
      )}
      {screen === "quiz" && <p>Hér koma spurningarnar</p>}
      {screen === "results" && <p>Hér koma niðurstöður</p>}
    </main>
  );
}

export default App;
