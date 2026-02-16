function CounterInfo({ count, remaining }) {
  return (
    <div>
      <p>Characters: {count}</p>
      <p>Remaining: {remaining}</p>

      {remaining <= 10 && remaining > 0 && (
        <p style={{ color: "red" }}>
          ⚠ Only {remaining} characters left!
        </p>
      )}
    </div>
  );
}

export default CounterInfo;
