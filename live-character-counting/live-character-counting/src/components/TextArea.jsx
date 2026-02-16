function TextArea({ text, handleChange }) {
  return (
    <textarea
      value={text}
      onChange={handleChange}
      rows="4"
      cols="40"
      style={{ padding: "10px", fontSize: "16px" }}
    />
  );
}

export default TextArea;
