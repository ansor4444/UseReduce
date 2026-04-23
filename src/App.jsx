import React, { useReducer } from "react";

let initialState = {
  count: 0,
  step: 1,
};

function reducer(state, action) {
  switch (action.type) {
    case "INC":
      return { ...state, count: state.count + state.step };
    case "DEC":
      return { ...state, count: state.count - state.step };
    case "STEP":
      return { ...state, step: action.payload };
    case "INP":
      return { ...state, step: action.payload };
    default:
      throw new Error("Bunday action type mavjud emas");
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  let date = new Date();
  date.setDate(date.getDay() + state.count);

  return (
    <div>
      <input
        type="range"
        onChange={(e) =>
          dispatch({ type: "STEP", payload: Number(e.target.value) })
        }
        value={state.step}
        min={0}
        max={10}
      />
      <h2>Date : {date.toLocaleString("en-GB")}</h2>
      <button onClick={() => dispatch({ type: "INC" })}>+</button>
      <input
        type="text"
        onChange={(e) =>
          dispatch({ type: "INP", payload: Number(e.target.value) })
        }
        placeholder="num"
        value={state.count}
      />
      <button onClick={() => dispatch({ type: "DEC" })}>-</button>
    </div>
  );
}

export default App;
