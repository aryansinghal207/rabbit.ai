import React, { useState } from 'react';

function App() {
  const [file, setFile] = useState(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !email) return;
    setStatus('Uploading...');
    const form = new FormData();
    form.append('file', file);
    form.append('email', email);

    // base URL for API, set via VITE_API_URL at build-time.
    // In development we also support the vite proxy, so default to '/api' when
    // no API_BASE is provided.
    const API_BASE = import.meta.env.VITE_API_URL || '';
    const url = API_BASE ? `${API_BASE}/process` : '/api/process';
    console.log('calling backend at', url);
    try {
      const res = await fetch(url, {
        method: 'POST',
        body: form,
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('Success! Check your email.');
      } else {
        setStatus(`Error: ${data.detail || 'unknown'}`);
      }
    } catch (err) {
      setStatus(`Network error: ${err.message}`);
    }
  };

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      maxWidth: '600px',
      margin: '50px auto',
      padding: '20px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      backgroundColor: '#f9f9f9'
    }}>
      <h1 style={{
        textAlign: 'center',
        color: '#333',
        marginBottom: '20px'
      }}>Sales Insight Automator</h1>
      <p style={{
        textAlign: 'center',
        fontSize: '14px',
        color: '#666',
        marginBottom: '20px'
      }}>Upload your sales data (CSV or XLSX) and receive an AI-generated summary via email.</p>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#555'
          }}>
            Select File:
          </label>
          <input
            type="file"
            accept=".csv,.xlsx"
            onChange={(e) => setFile(e.target.files[0])}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '16px'
            }}
          />
        </div>
        <div>
          <label style={{
            display: 'block',
            marginBottom: '5px',
            fontWeight: 'bold',
            color: '#555'
          }}>
            Recipient Email:
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontSize: '16px'
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: '12px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
        >
          Generate Summary & Send Email
        </button>
      </form>
      {status && (
        <p style={{
          textAlign: 'center',
          marginTop: '20px',
          fontSize: '16px',
          color: status.startsWith('Success') ? 'green' : 'red'
        }}>
          {status}
        </p>
      )}
      <p style={{
        textAlign: 'center',
        fontSize: '12px',
        color: '#888',
        marginTop: '20px'
      }}>
        Backend is on Render; it may take time to respond on first request.
      </p>
    </div>
  );
}

export default App;
