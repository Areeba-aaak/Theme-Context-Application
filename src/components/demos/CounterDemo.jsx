import { useState } from "react";

function CounterDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="demo">
      <button className="btn btn--ghost" onClick={() => setCount((c) => c - 1)}>
        −
      </button>
      <span className="demo__value">{count}</span>
      <button className="btn btn--primary" onClick={() => setCount((c) => c + 1)}>
        +
      </button>
    </div>
  );
}

export default CounterDemo;
