import { useState, useEffect } from 'react';
import { downloadAPI } from '../api/api';
import '../styles/Downloads.css';

export default function MyDownloads() {
  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDownloads = async () => {
      try {
        setLoading(true);
        const response = await downloadAPI.getMyDownloads();
        setDownloads(response.data);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to fetch downloads');
      } finally {
        setLoading(false);
      }
    };

    fetchDownloads();
  }, []);

  const handleDownload = async (product, downloadLink) => {
    try {
      const response = await downloadAPI.generateLink({
        productId: product._id,
        token: downloadLink.downloadToken,
      });

      // Create a download link
      const link = document.createElement('a');
      link.href = response.data.downloadUrl;
      link.download = response.data.fileName;
      link.click();
    } catch (err) {
      alert(err.response?.data?.error || 'Download failed');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="downloads-page">
      <h1>My Downloads</h1>

      {error && <div className="error-message">{error}</div>}

      {downloads.length === 0 ? (
        <div className="empty-message">
          <p>You haven't purchased any products yet</p>
        </div>
      ) : (
        <div className="downloads-grid">
          {downloads.map((product) => (
            <div key={product._id} className="download-card">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p className="purchase-date">
                Purchased: {new Date(product.purchaseDate).toLocaleDateString()}
              </p>
              <button
                onClick={() =>
                  handleDownload(product, product.downloadLinks)
                }
                className="btn btn-primary"
              >
                Download
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
