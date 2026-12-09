import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [status, setStatus] = useState("Connecting...");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((res) => {
        if (!res.ok) {
          throw new Error("API request failed");
        }
        return res.json();
      })
      .then((data) => {
        setStatus(
          data.success ? "Backend Connected" : "API Error"
        );
      })
      .catch(() => {
        setStatus("Backend Disconnected");
      });
  }, []);

  return (
    <main>
      <h1>BizDesk Pro</h1>
      <p>Hybrid Business Management Software</p>
      <h3>System Status</h3>
      <p
        style={{
          color:
            status === "Backend Connected"
              ? "green"
              : status === "Connecting..."
                ? "orange"
                : "red"
        }}
      >
        {status}
      </p>
    </main>
  );
}

export default App;