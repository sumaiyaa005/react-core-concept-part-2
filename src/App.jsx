import Counter from "./Counter";
import Batsman from "./Batsman";
import "./App.css";

function App() {
  function handleClick() {
    alert("i am sumaiya");
  }

  const click3 = () => {
    alert("hii ami 3");
  };

  const click5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  };

  return (
    <>
      <h1>Vite + React</h1>

      <Batsman></Batsman>
      <Counter></Counter>

      <button onClick={handleClick}>Click me</button>
      <button
        onClick={function clicked2() {
          alert("i am razve");
        }}
      >
        Click me
      </button>

      <button onClick={click3}> Click Me</button>
      <button onClick={() => alert("click4")}> Click Me</button>
      <button onClick={() => click5(10)}> Click Me</button>
    </>
  );
}

export default App;
