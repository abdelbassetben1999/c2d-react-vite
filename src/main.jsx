import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { VERSION } from "./version";

function App() {
  const [status, setStatus] = useState("loading");
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/notes`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        setNotes(data);
        setStatus("ok");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <main>
      <h1>c2d-react-vite</h1>
      <p>Version: {VERSION}</p>
      <p>Message: {import.meta.env.VITE_APP_MESSAGE || "hello"}</p>
      <p>API: {status}</p>
      <ul>{notes.map((n) => <li key={n.id}>{n.text}</li>)}</ul>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
