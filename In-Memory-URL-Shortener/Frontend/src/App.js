function App() {
  const [longUrl, setLongUrl] = React.useState("");
  const [shortUrl, setShortUrl] = React.useState("");

  const shorten = async () => {
    if (!longUrl) {
      alert("Please enter a URL");
      return;
    }

    const res = await fetch("http://localhost:5000/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ longUrl })
    });

    const data = await res.json();
    setShortUrl(data.shortUrl);
  };

  return (
    <div className="container">
      <h1>In-Memory URL Shortener</h1>

      <input
        type="text"
        placeholder="Enter a long URL"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
      />

      <button onClick={shorten}>Shorten</button>

      {shortUrl && (
        <div className="result">
          <p>Short URL:</p>
          <a href={shortUrl} target="_blank">{shortUrl}</a>
        </div>
      )}
    </div>
  );
}

// ✅ Mounting React App Properly
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
