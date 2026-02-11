import './App.css';
import { useState } from 'react';

function App() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const apiUrl = 'http://localhost:4000/api/hello';

  const callApi = async () => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>No Proxy Example</h1>
        <p>Direct cross-origin call → expect CORS error</p>
        <button onClick={callApi} disabled={loading}>
          {loading ? 'Calling...' : 'Call API'}
        </button>
        <p className="App-status">
          Request URL: <code>{apiUrl}</code>
        </p>
        {result && (
          <pre className="App-result">{JSON.stringify(result, null, 2)}</pre>
        )}
        {error && <p className="App-error">Error: {error}</p>}
      </header>
    </div>
  );
}

export default App;
