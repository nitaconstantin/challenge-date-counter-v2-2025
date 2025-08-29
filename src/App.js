import { useState } from "react";

function App() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);
  const date = new Date();
  date.setDate(date.getDate() + count);

  function handleReset() {
    setStep(1);
    setCount(0);
  }
  return (
    <div className="App">
      <div>
        <input
          type="range"
          name=""
          id=""
          value={step}
          min={0}
          max={10}
          onChange={(e) => setStep(Number(e.target.value))}
        />{" "}
        {step}
      </div>
      <div>
        <button onClick={() => setCount((c) => c - step)}>-</button>
        <input
          type="text"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        />
        <button onClick={() => setCount((c) => c + step)}>+</button>
      </div>
      <div>
        <span>
          {count === 0
            ? "Today is "
            : count >= 1
            ? `${count} days from Today is `
            : count < 0
            ? `${Math.abs(count)} days ago was `
            : ""}
        </span>
        {date.toDateString()}
      </div>
      {count !== 0 || step !== 1 ? (
        <div>
          <button type="reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default App;
