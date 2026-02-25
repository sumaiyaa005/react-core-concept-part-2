import { useState } from "react";

export default function Batsman() {
  let [runs, setRuns] = useState(0);

  const handelSingle = () => {
    const updateRuns = runs + 1;
    setRuns(updateRuns);
  };

  const handelFour = () => {
    const updateRuns = runs + 4;
    setRuns(updateRuns);
  };

  const handelSix = () => {
    const updateRuns = runs + 6;
    setRuns(updateRuns);
  };

  return (
    <div>
      <h3>Player: Bangla Batsman</h3>
      <p>Score:{runs}</p>
      <button onClick={handelSingle}>Single</button>
      <button onClick={handelFour}>Four</button>
      <button onClick={handelSix}>Six</button>
    </div>
  );
}
