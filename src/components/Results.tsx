type ResultsProps = {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
  onBackToStart: () => void;
};

function Results({
  score,
  totalQuestions,
  onRestart,
  onBackToStart,
}: ResultsProps) {
  const wrong = totalQuestions - score;

  return (
    <div className="card">
      <h2>Niðurstöðurnar</h2>
      <p>Rétt svör: {score}</p>
      <p>Röng svör: {wrong}</p>
      <button onClick={onRestart}>Reyna aftur</button>
      <button onClick={onBackToStart}>Aftur á byrjunarreit</button>
    </div>
  );
}

export default Results;
