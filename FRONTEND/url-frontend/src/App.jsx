import { useState } from "react";
import "./App.css";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  const shortenUrl = async () => {
    setError("");

    if (!longUrl) {
      setError("Please enter a URL");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/shorten", {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: longUrl,
      });

      const data = await response.text();

      setShortUrl(data);
    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (
    <div className="container">
      <h1>URL Shortener</h1>

      <div className="box">
        <input
          type="text"
          placeholder="Enter long URL..."
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
        />

        <button onClick={shortenUrl}>Shorten</button>
      </div>

      {error && <p className="error">{error}</p>}

      {shortUrl && (
        <div className="result">
          <p>Short URL:</p>
          <a href={shortUrl} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
}

export default App;