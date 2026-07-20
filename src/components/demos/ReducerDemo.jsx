import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}

function ReducerDemo() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div className="demo">
      <button className="btn btn--ghost" onClick={() => dispatch({ type: "decrement" })}>
        −
      </button>
      <span className="demo__value">{state.count}</span>
      <button className="btn btn--primary" onClick={() => dispatch({ type: "increment" })}>
        +
      </button>
      <button className="btn btn--ghost" onClick={() => dispatch({ type: "reset" })}>
        Reset
      </button>
    </div>
  );
}

export default ReducerDemo;
