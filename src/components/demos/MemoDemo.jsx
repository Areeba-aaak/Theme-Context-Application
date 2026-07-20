import { useMemo, useState } from "react";


function slowSquare(n) {
  let result = 0;
  for (let i = 0; i < 60_000_000; i++) {
    result = n * n;
  }
  return result;
}


function MemoDemo() {
  const [number, setNumber] = useState(4);
  const [renders, setRenders] = useState(0);

  const squared = useMemo(() => slowSquare(number), [number]);

  return (
    <div className="demo demo--column">
      <div className="demo">
        <input
          type="number"
          className="demo__input demo__input--small"
          value={number}
          onChange={(e) => setNumber(Number(e.target.value) || 0)}
        />
        <span className="demo__value">{number}² = {squared}</span>
      </div>
      <button className="btn btn--ghost" onClick={() => setRenders((r) => r + 1)}>
        Re-render ({renders}) without recalculating
      </button>
    </div>
  );
}

export default MemoDemo;
