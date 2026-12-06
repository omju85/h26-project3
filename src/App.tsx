import "./App.css";
import { questions } from "./questions";
import QuestionCard from "./components/QuestionCard";
import Results from "./components/Results";
import { useState } from "react";

type Screen = "start" | "quiz" | "results";

function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  function handleAnswer(index: number) {
    setSelectedAnswer(index);
    if (index === currentQuestion.correctIndex) {
      setScore(score + 1);
    }
  }

  function handleNext() {
    if (isLast) {
      setScreen("results");
    } else {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
    }
  }

  function resetQuiz() {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
  }

  function handleRestart() {
    resetQuiz();
    setScreen("quiz");
  }

  function handleBackToStart() {
    resetQuiz();
    setScreen("start");
  }

  return (
    <main>
      <h1>The "Unbearable Questions of Being" Quiz</h1>
      {screen === "start" && (
        <>
          <p>
            Í gegnum mannkynssöguna hafa komið upp tímabil þar sem fólk var að
            leika sér með hættulega þekkingu eins og t.d. witchcraft. Sumt fólk
            tapaði lífinu bara við það eitt að eltast við svona visku.
          </p>
          <p>Hérna koma nokkur dæmi um hættulega visku.</p>
          <button onClick={() => setScreen("quiz")}>
            Start the quiz at your own peril
          </button>
        </>
      )}
      {screen === "quiz" && (
        <>
          <QuestionCard
            question={currentQuestion}
            questionNumber={currentIndex + 1}
            totalQuestions={questions.length}
            selectedAnswer={selectedAnswer}
            onAnswer={handleAnswer}
          />

          <button onClick={handleNext} disabled={selectedAnswer === null}>
            Næsta spurning
          </button>
        </>
      )}
      {screen === "results" && (
        <Results
          score={score}
          totalQuestions={questions.length}
          onRestart={handleRestart}
          onBackToStart={handleBackToStart}
        />
      )}
    </main>
  );
}

export default App;
