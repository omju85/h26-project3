import type { Question } from "../questions";

type QuestionCardProps = {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
};

function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
}: QuestionCardProps) {
  return (
    <div>
      <p>
        Spurning {questionNumber} af {totalQuestions}
      </p>
      <h2>{question.question}</h2>
      <div className="options">
        {question.options.map((option, index) => (
          <button key={index}>{option}</button>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;
