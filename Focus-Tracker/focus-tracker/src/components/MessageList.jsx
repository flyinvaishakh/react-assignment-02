function MessageList({ messages }) {
  return (
    <div>
      <p><b>Messages:</b></p>
      {messages.map((msg, i) => (
        <p key={i}>- {msg}</p>
      ))}
    </div>
  );
}

export default MessageList;
