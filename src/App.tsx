import "./App.css";
import { questions } from "./questions";
import QuestionCard from "./components/QuestionCard";
import { useState } from "react";

type Screen = "start" | "quiz" | "results";

function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];

  function handleAnswer(index: number) {
    setSelectedAnswer(index);
    if (index === currentQuestion.correctIndex) {
      setScore(score + 1);
    }
  }

  return (
    <main>
      <h1>The "Unbearable Questions of Being" Quiz</h1>
      <p>Stig: {score}</p>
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
      {screen === "quiz" && (
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          selectedAnswer={selectedAnswer}
          onAnswer={handleAnswer}
        />
      )}
      {screen === "results" && <p>Hér koma niðurstöður</p>}
    </main>
  );
}

export default App;
