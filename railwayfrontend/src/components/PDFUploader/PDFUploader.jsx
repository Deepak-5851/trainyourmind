// src/components/PDFUploader/PDFUploader.jsx
import { useState } from 'react';
import { Upload, X, Loader, FileText } from 'lucide-react';
import { studyMaterialService } from '../../services/api';
import toast from 'react-hot-toast';

export default function PDFUploader({ onUploadComplete, categories = [] }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    categoryId: '',
    durationMinutes: 30,
    difficultyLevel: 'INTERMEDIATE',
    isPremium: false
  });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      setFile(selectedFile);
    } else {
      toast.error('Please select a valid PDF file');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      toast.error('Please select a PDF file');
      return;
    }
    
    if (!formData.title.trim()) {
      toast.error('Please enter a title');
      return;
    }
    
    if (!formData.categoryId) {
      toast.error('Please select a category');
      return;
    }

    setUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('title', formData.title);
    uploadData.append('description', formData.description || '');
    uploadData.append('categoryId', formData.categoryId);
    uploadData.append('durationMinutes', formData.durationMinutes);
    uploadData.append('difficultyLevel', formData.difficultyLevel);
    uploadData.append('isPremium', formData.isPremium);

    try {
      console.log('Uploading PDF:', {
        title: formData.title,
        categoryId: formData.categoryId,
        fileName: file.name,
        fileSize: file.size
      });
      
      const response = await studyMaterialService.uploadPDF(uploadData);
      console.log('Upload response:', response.data);
      
      toast.success('PDF uploaded successfully!');
      resetForm();
      if (onUploadComplete) onUploadComplete();
      
    } catch (error) {
      console.error('Upload failed:', error);
      
      if (error.response) {
        // Server responded with error
        console.error('Server error:', error.response.data);
        toast.error(error.response.data?.message || `Server error: ${error.response.status}`);
      } else if (error.request) {
        // Request was made but no response
        console.error('No response from server');
        toast.error('Cannot connect to server. Is the backend running?');
      } else {
        // Something else happened
        toast.error('Upload failed: ' + error.message);
      }
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    setFile(null);
    setFormData({
      title: '',
      description: '',
      categoryId: '',
      durationMinutes: 30,
      difficultyLevel: 'INTERMEDIATE',
      isPremium: false
    });
    const fileInput = document.getElementById('pdf-upload');
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="bg-white rounded-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-display font-semibold text-lg text-navy-900">
          Upload Study Material PDF
        </h3>
        <button onClick={onUploadComplete} className="text-gray-400 hover:text-gray-600">
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* File Drop Zone */}
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-rail-500 transition-colors">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
            id="pdf-upload"
          />
          <label htmlFor="pdf-upload" className="cursor-pointer block">
            {file ? (
              <>
                <FileText size={32} className="mx-auto text-rail-500 mb-2" />
                <p className="text-gray-700 font-body">{file.name}</p>
                <p className="text-gray-400 text-xs mt-1">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </>
            ) : (
              <>
                <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                <p className="text-gray-500 font-body">Click or drag PDF file to upload</p>
                <p className="text-gray-400 text-xs mt-1">Maximum file size: 10MB</p>
              </>
            )}
          </label>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="input w-full"
              required
              placeholder="Enter PDF title"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input w-full"
              rows="3"
              placeholder="Enter description (optional)"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Category *
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              className="input w-full"
              required
            >
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Read Time (minutes)
            </label>
            <input
              type="number"
              value={formData.durationMinutes}
              onChange={(e) => setFormData({ ...formData, durationMinutes: parseInt(e.target.value) })}
              className="input w-full"
              min="1"
              max="300"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Difficulty Level
            </label>
            <select
              value={formData.difficultyLevel}
              onChange={(e) => setFormData({ ...formData, difficultyLevel: e.target.value })}
              className="input w-full"
            >
              <option value="BEGINNER">Beginner</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="ADVANCED">Advanced</option>
            </select>
          </div>

          <div className="flex items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isPremium}
                onChange={(e) => setFormData({ ...formData, isPremium: e.target.checked })}
                className="rounded border-gray-300 text-rail-500 focus:ring-rail-500"
              />
              <span className="text-sm text-gray-600">Premium Content</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={uploading || !file}
          className="btn-rail w-full"
        >
          {uploading ? (
            <>
              <Loader className="animate-spin" size={16} />
              Uploading...
            </>
          ) : (
            <>
              <Upload size={16} />
              Upload PDF
            </>
          )}
        </button>
      </form>
    </div>
  );
}