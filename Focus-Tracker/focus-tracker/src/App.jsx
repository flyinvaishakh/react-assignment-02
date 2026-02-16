import { useState, useRef, useEffect } from "react";
import InputBox from "./components/InputBox";
import MessageList from "./components/MessageList";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [focusCount, setFocusCount] = useState(0);

  const inputRef = useRef(null);
  const historyRef = useRef([]); 

  useEffect(() => {
    if (messages.length > 0) {
      console.log("New message added:", messages[messages.length - 1]);
    }
  }, [messages]);

  const handleFocus = () => {
    setFocusCount((prev) => prev + 1);
  };

  const handleSubmit = () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, input]);

    historyRef.current.push(input); 

    setInput("");
  };

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div style={{ padding: "40px", fontFamily: "serif" }}>
      <h2>Focus Tracker & Message History</h2>

      <InputBox
        input={input}
        setInput={setInput}
        handleSubmit={handleSubmit}
        handleFocus={handleFocus}
        focusInput={focusInput}
        inputRef={inputRef}
      />

      <p>Focus count: {focusCount}</p>

      <MessageList messages={messages} />

      <p>
        <b>History in Ref (no re-render):</b>{" "}
        {historyRef.current.join(", ")}
      </p>
    </div>
  );
}

export default App;
