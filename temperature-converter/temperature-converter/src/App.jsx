
import TemperatureInput from "./components/TemperatureInput";
import useTemperature from "./hooks/useTemperature";

function App() {
  const {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange,
  } = useTemperature();

  return (
    <div style={{ padding: "40px" }}>
      <TemperatureInput
        celsius={celsius}
        fahrenheit={fahrenheit}
        onCelsiusChange={handleCelsiusChange}
        onFahrenheitChange={handleFahrenheitChange}
      />
    </div>
  );
}

export default App;
