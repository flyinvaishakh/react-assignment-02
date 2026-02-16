import { useState, useEffect } from "react";

export default function useTemperature() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [lastEdited, setLastEdited] = useState("c");

  // When Celsius changes → update Fahrenheit
  useEffect(() => {
    if (lastEdited === "c") {
      if (celsius === "") {
        setFahrenheit("");
        return;
      }
      const f = (parseFloat(celsius) * 9) / 5 + 32;
      setFahrenheit(f.toFixed(2));
    }
  }, [celsius]);

  // When Fahrenheit changes → update Celsius
  useEffect(() => {
    if (lastEdited === "f") {
      if (fahrenheit === "") {
        setCelsius("");
        return;
      }
      const c = ((parseFloat(fahrenheit) - 32) * 5) / 9;
      setCelsius(c.toFixed(2));
    }
  }, [fahrenheit]);

  const handleCelsiusChange = (value) => {
    setLastEdited("c");
    setCelsius(value);
  };

  const handleFahrenheitChange = (value) => {
    setLastEdited("f");
    setFahrenheit(value);
  };

  return {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange,
  };
}
