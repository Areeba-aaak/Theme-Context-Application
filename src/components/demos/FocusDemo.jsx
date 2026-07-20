import { useRef } from "react";


function FocusDemo() {
  const inputRef = useRef(null);

  return (
    <div className="demo">
      <input ref={inputRef} type="text" placeholder="Click the button to focus me" className="demo__input" />
      <button className="btn btn--ghost" onClick={() => inputRef.current.focus()}>
        Focus input
      </button>
    </div>
  );
}

export default FocusDemo;
