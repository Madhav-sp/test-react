import { useState } from "react";
import reactLogo from "./assets/react.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <img
        src={heroImg}
        alt="Hero"
        width="200"
      />

      <h1>ShipIt Deployment 🚀</h1>

      <img
        src={reactLogo}
        alt="React Logo"
        width="100"
      />

      <p>
        Successfully deployed through
        ShipIt + S3 + CloudFront
      </p>

      <button
        onClick={() =>
          setCount(count + 1)
        }
      >
        Count is {count}
      </button>
    </div>
  );
}

export default App;