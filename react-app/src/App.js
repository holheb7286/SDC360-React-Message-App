import { useState } from 'react';

function App() {
  const [message, setMessage] = useState('');
  const [displayText, setDisplayText] = useState('Hello World');

  const displayMessage = () => {
    setDisplayText(message);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>React Message Display</h1>

      <label>
        Message to Display:
      </label>

      <br /><br />

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br /><br />

      <button onClick={displayMessage}>
        Display Message
      </button>

      <h2>{displayText}</h2>
    </div>
  );
}

export default App;