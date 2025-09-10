import React, { useState } from "react";

const App = () => {
  let [num, setNum] = useState(0);

  const handleAdd = () => {
    setNum((currValue) => currValue + 1);
  };

  const handleSubtract = () => {
    setNum((currValue) => currValue - 1);
  };

  const handleReset = () => {
    setNum(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 className="title">
        <u>
        Counter App
        </u>
        </h1>
      <h1 className="number">{num}</h1>
      <button onClick={handleAdd}>Add</button>
      <button onClick={handleSubtract} style={{ marginLeft: "10px" }}>
        Subtract
      </button>
      <button onClick={handleReset} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
};

export default App;