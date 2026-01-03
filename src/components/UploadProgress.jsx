function UploadProgress({ status, error }) {
  if (status === 'idle') return null;

  return (
    <div className={`progress-container ${status}`}>
      {status === 'uploading' && (
        <>
          <div className="spinner"></div>
          <p className="progress-text">Apdorojama nuotrauka...</p>
        </>
      )}

      {status === 'success' && (
        <div className="success-indicator">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <p className="progress-text">Sėkmingai apdorota!</p>
        </div>
      )}

      {status === 'error' && (
        <div className="error-indicator">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="15" y1="9" x2="9" y2="15"></line>
            <line x1="9" y1="9" x2="15" y2="15"></line>
          </svg>
          <p className="progress-text">Klaida: {error || 'Nepavyko apdoroti'}</p>
        </div>
      )}
    </div>
  );
}

export default UploadProgress;
