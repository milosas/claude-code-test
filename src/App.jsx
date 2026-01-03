import { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import UploadProgress from './components/UploadProgress';
import ResultDisplay from './components/ResultDisplay';
import './App.css';

// n8n webhook URL from environment variable
const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL;

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState('idle'); // idle, uploading, success, error
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleImageSelect = (imageData) => {
    setSelectedImage(imageData);
    setResult(null);
    setError(null);
    setStatus('idle');
  };

  const handleSubmit = async () => {
    if (!selectedImage) return;

    setStatus('uploading');
    setError(null);
    setResult(null);

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: selectedImage.base64,
          filename: selectedImage.file.name,
          mimeType: selectedImage.file.type,
          prompt: prompt,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
      setStatus('success');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Nuotraukų Apdorojimas</h1>
          <p className="subtitle">
            Įkelkite nuotrauką ir ji bus automatiškai klasifikuota ir apdorota
          </p>
        </header>

        <main className="main">
          <ImageUploader
            onImageSelect={handleImageSelect}
            disabled={status === 'uploading'}
          />

          <UploadProgress status={status} error={error} />

          {selectedImage && (
            <div className="prompt-section">
              <textarea
                className="prompt-input"
                placeholder="Įveskite prompt (pvz., 'Make it look vintage')"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={status === 'uploading'}
                rows={3}
              />
            </div>
          )}

          {selectedImage && prompt && status !== 'uploading' && (
            <button
              className="submit-button"
              onClick={handleSubmit}
              disabled={status === 'uploading'}
            >
              Apdoroti nuotrauką
            </button>
          )}

          <ResultDisplay result={result} />
        </main>

        <footer className="footer">
          <p>Powered by n8n</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
