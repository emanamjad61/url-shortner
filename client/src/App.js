import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Sending request to http://localhost:5000/shorten with URL:', longUrl);
    try {
      const res = await axios.post('http://localhost:5000/shorten', { longUrl }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log('Response received:', res.data);
      const url = res.data.shortUrl ? res.data.shortUrl : res.data;
      setShortUrl(`http://localhost:5000/${url}`);
    } catch (err) {
      console.error('Full axios error object:', err);
      if (err.response) {
        console.error('Error data:', err.response.data);
        console.error('Error status:', err.response.status);
      }
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>URL Shortener</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter URL"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
          />
          <button type="submit">Shorten</button>
        </form>
        {shortUrl && (
          <div className="short-url">
            <h2>Shortened URL:</h2>
            <a href={shortUrl} target="_blank" rel="noopener noreferrer">
              {shortUrl}
            </a>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
