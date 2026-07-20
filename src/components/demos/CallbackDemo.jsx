import { memo, useCallback, useState } from "react";

const ChildButton = memo(function ChildButton({ onIncrement }) {
  console.log("ChildButton rendered");
  return (
    <button className="btn btn--primary" onClick={onIncrement}>
      Increment
    </button>
  );
});

function CallbackDemo() {
  const [count, setCount] = useState(0);
  const [unrelated, setUnrelated] = useState(0);

  // Without useCallback, this would be a brand-new function on every
  // render, which would defeat React.memo on ChildButton below.
  const increment = useCallback(() => setCount((c) => c + 1), []);

  return (
    <div className="demo demo--column">
      <div className="demo">
        <span className="demo__value">Count: {count}</span>
        <ChildButton onIncrement={increment} />
      </div>
      <button className="btn btn--ghost" onClick={() => setUnrelated((u) => u + 1)}>
        Re-render parent ({unrelated}) — check the console, child won't log again
      </button>
    </div>
  );
}

export default CallbackDemo;
