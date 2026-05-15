import { useEffect, useState } from "react";

export default function App() {
  const [count, setCount] = useState(5);

  useEffect(() => {
    if (count <= 0) return;
    const timer = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [count]);

  return (
    <div style={styles.page}>
      <h1>Happy Birthday 💖</h1>
      <h2>Yasmonty 🎂</h2>

      <p>Wishing you a beautiful year full of love ✨</p>

      <div style={styles.count}>
        Countdown: {count}
      </div>

      {count === 0 && (
        <h2>🎉 Happy Birthday Yasmonty 🎉</h2>
      )}
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    background: "linear-gradient(to bottom, #ffb6c1, #ff69b4)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    color: "white",
    fontFamily: "Arial"
  },
  count: {
    marginTop: "20px",
    fontSize: "30px",
    fontWeight: "bold"
  }
};