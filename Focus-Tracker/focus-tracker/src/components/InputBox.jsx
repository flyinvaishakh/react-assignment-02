function InputBox({
  input,
  setInput,
  handleSubmit,
  handleFocus,
  focusInput,
  inputRef,
}) {
  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={input}
        placeholder="Type message..."
        onChange={(e) => setInput(e.target.value)}
        onFocus={handleFocus}
      />

      <button onClick={handleSubmit}>Submit</button>
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

export default InputBox;
