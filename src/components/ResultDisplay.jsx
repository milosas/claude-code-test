function ResultDisplay({ result }) {
  if (!result) return null;

  const { category, processedImage, metadata } = result;

  return (
    <div className="result-container">
      <h2 className="result-title">Rezultatai</h2>

      {category && (
        <div className="result-section">
          <h3>Kategorija</h3>
          <div className="category-badge">{category}</div>
        </div>
      )}

      {processedImage && (
        <div className="result-section">
          <h3>Apdorota nuotrauka</h3>
          <div className="processed-image-container">
            <img src={processedImage} alt="Processed" className="processed-image" />
            <a href={processedImage} download="processed-image.jpg" className="download-button">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Atsisiųsti
            </a>
          </div>
        </div>
      )}

      {metadata && (
        <div className="result-section">
          <h3>Papildoma informacija</h3>
          <div className="metadata-list">
            {Object.entries(metadata).map(([key, value]) => (
              <div key={key} className="metadata-item">
                <span className="metadata-key">{key}:</span>
                <span className="metadata-value">{String(value)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ResultDisplay;
