import './Summary.css';

function Summary({ scenarios, choices, onPlayAgain }) {
  let matches = 0;
  scenarios.forEach((scenario) => {
    if (choices[scenario.id] === scenario.poemChoice) {
      matches++;
    }
  });

  return (
    <section className="summary">
      <h2 className="summary-heading">Your Journey</h2>
      <p className="summary-score">
        You made the same choice as the story in {matches} of {scenarios.length} scenarios.
      </p>

      <p>TODO</p>

      <button className="summary-button" onClick={onPlayAgain}>
        Play again
      </button>
    </section>
  );
}

export default Summary;
