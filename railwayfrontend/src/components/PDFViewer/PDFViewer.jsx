// src/components/PDFViewer/PDFViewer.jsx
import { useState, useEffect } from 'react';
import { X, Download, Maximize2, Minimize2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PDFViewer({ materialId, title, onClose }) {
  const [pdfUrl, setPdfUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const url = `${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api/study-materials/${materialId}/download`;
    setPdfUrl(url);
    setLoading(false);
  }, [materialId]);

  const toggleFullscreen = () => {
    const element = document.getElementById('pdf-container');
    if (!fullscreen) {
      element?.requestFullscreen();
      setFullscreen(true);
    } else {
      document.exitFullscreen();
      setFullscreen(false);
    }
  };

  const handleDownload = () => {
    window.open(pdfUrl, '_blank');
  };

  const handleIframeError = () => {
    setError(true);
    toast.error('Failed to load PDF. Please try downloading it instead.');
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
        <div className="bg-white rounded-xl p-6 max-w-md text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h3 className="text-lg font-semibold mb-2">Failed to Load PDF</h3>
          <p className="text-gray-500 mb-4">The PDF could not be loaded. Please try downloading it.</p>
          <button onClick={handleDownload} className="btn-rail">
            <Download size={16} />
            Download PDF
          </button>
          <button onClick={onClose} className="btn-outline ml-3">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="pdf-container" className="fixed inset-0 bg-black/90 z-50 flex flex-col">
      {/* Header */}
      <div className="bg-gray-900 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-1 hover:bg-gray-700 rounded-lg">
            <X size={20} />
          </button>
          <h2 className="font-medium">{title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleDownload} 
            className="p-2 hover:bg-gray-700 rounded-lg" 
            title="Download PDF"
          >
            <Download size={18} />
          </button>
          <button 
            onClick={toggleFullscreen} 
            className="p-2 hover:bg-gray-700 rounded-lg" 
            title="Fullscreen"
          >
            {fullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
        </div>
      </div>

      {/* PDF Viewer using iframe - Most reliable method */}
      <div className="flex-1 overflow-auto bg-gray-800">
        <iframe
          src={`${pdfUrl}#toolbar=0`}
          className="w-full h-full"
          title={title}
          onError={handleIframeError}
        />
      </div>
    </div>
  );
}