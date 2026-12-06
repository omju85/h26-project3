import type { Question } from "../questions";

type QuestionCardProps = {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onAnswer: (index: number) => void;
};

function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswer,
}: QuestionCardProps) {
  const hasAnswered = selectedAnswer !== null;

  function getButtonClass(index: number) {
    if (selectedAnswer === null) {
      return "";
    }
    if (index === question.correctIndex) {
      return "correct";
    }
    if (index === selectedAnswer) {
      return "wrong";
    }
    return "";
  }

  return (
    <div className="card">
      <p className="question-number">
        Spurning {questionNumber} af {totalQuestions}
      </p>
      <h2>{question.question}</h2>
      <div className="options">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            disabled={hasAnswered}
            className={getButtonClass(index)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;
