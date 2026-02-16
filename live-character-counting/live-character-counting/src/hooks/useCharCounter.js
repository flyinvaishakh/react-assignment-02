import { useState, useEffect } from "react";

export default function useCharCounter(limit = 50) {
  const [text, setText] = useState("");
  const [showWarning, setShowWarning] = useState(false);

  const count = text.length;
  const remaining = limit - count;

  useEffect(() => {
    if (remaining <= 10) {
      setShowWarning(true);
    } else {
      setShowWarning(false);
    }
  }, [remaining]);

  const handleChange = (e) => {
    const value = e.target.value;

    if (value.length <= limit) {
      setText(value);
    }
  };

  return {
    text,
    count,
    remaining,
    showWarning,
    handleChange,
  };
}

