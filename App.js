import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [vibe, setVibe] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!vibe) return alert('Type a vibe first!');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/vibe', {
  vibe: vibe,
});;

      const reply = res.data.result;
      alert(reply); // We’ll make this display nicely later
    } catch (err) {
      console.error(err);
      alert('Something went wrong.');
    }

    setLoading(false);
  };

  return (
    <div className="App" style={{ textAlign: 'center', padding: '40px' }}>
      <h1>🎧 VibeLoop</h1>
      <input
        type="text"
        placeholder="Type your vibe... eg 'Cozy Autumn evening'"
        value={vibe}
        onChange={(e) => setVibe(e.target.value)}
        style={{
          padding: '10px',
          width: '300px',
          borderRadius: '8px',
          fontSize: '1rem',
        }}
      />
      <br /><br />
      <button
        onClick={handleGenerate}
        disabled={loading}
        style={{
          padding: '10px 20px',
          fontSize: '1rem',
          borderRadius: '8px',
          backgroundColor: '#333',
          color: 'white',
          cursor: 'pointer',
        }}
      >
        {loading ? 'Generating...' : 'Generate Vibe'}
      </button>
    </div>
  );
}

export default App;