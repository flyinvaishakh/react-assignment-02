import useCharCounter from "./hooks/useCharCounter";
import TextArea from "./components/TextArea";
import CounterInfo from "./components/CounterInfo";

function App() {
  const { text, count, remaining, handleChange } = useCharCounter(50);

  return (
    <div style={{ padding: "40px", fontFamily: "serif" }}>
      <h1>Live Character Counter</h1>

      <TextArea text={text} handleChange={handleChange} />

      <CounterInfo count={count} remaining={remaining} />
    </div>
  );
}

export default App;
