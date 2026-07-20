import { useEffect, useState } from "react";

function TitleDemo() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = count === 0 ? "React Hooks Guide" : `(${count}) React Hooks Guide`;

    return () => {
      document.title = "React Hooks Guide";
    };
  }, [count]);

  return (
    <div className="demo">
      <button className="btn btn--primary" onClick={() => setCount((c) => c + 1)}>
        Click me ({count})
      </button>
      <span className="demo__hint">Watch the browser tab title change</span>
    </div>
  );
}

export default TitleDemo;
