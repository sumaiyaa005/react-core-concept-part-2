import { useState } from "react";

export default function Counter() {
  const useStyle = {
    border: "2px solid red",
  };

  const [count, setCount] = useState(0);

  const handelAdd = () => {
    const newCount = count + 1;
    setCount(newCount);
  };

  return (
    <>
      <div style={useStyle}>
        <h3>Count:{count}</h3>
        <button onClick={handelAdd}>Add</button>
      </div>
    </>
  );
}
