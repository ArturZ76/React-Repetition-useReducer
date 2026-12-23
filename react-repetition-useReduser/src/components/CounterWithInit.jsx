import { useReducer } from "react";

const initialState = 0;

const reducer = (state, action) => {
  switch (action) {
    case "increment":
      return state + 1;

    case "decrement":
      return state - 1;
    case "reset":
      return initialState;
    default:
      return state;
  }
};

//Lazy initialization

const init = (initialState) => {
  console.log("init called: only once");
  const savedCount = localStorage.getItem("count");
  if (savedCount !== null) {
    console.log("Found saved count: ", savedCount);
    return parseInt(savedCount);
  }
  console.log("Now savedCount, using initialState: ", initialState);
  return initialState;
};

export const CounterWithInit = () => {
  const [count, dispatch] = useReducer(reducer, initialState, init);

  return (
    <div>
      <h2>Counter</h2>
      <p>{count}</p>
      <button onClick={() => dispatch("increment")}>Increment</button>
      <button onClick={() => dispatch("decrement")}>Decrement</button>
      <button onClick={() => dispatch("reset")}>Reset</button>
    </div>
  );
};
