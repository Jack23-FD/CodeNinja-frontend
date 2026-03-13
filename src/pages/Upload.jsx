import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { UploadCloud, FileArchive, X, CheckCircle2, AlertCircle } from 'lucide-react';

const Upload = () => {
  const [projectName, setProjectName] = useState('');
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      validateAndSetFile(droppedFile);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    setError('');
    if (!selectedFile.name.endsWith('.zip')) {
      setError('Please upload a ZIP file containing your static website.');
      setFile(null);
      return;
    }
    
    if (selectedFile.size > 50 * 1024 * 1024) { // 50MB
      setError('File size must be less than 50MB.');
      setFile(null);
      return;
    }
    
    setFile(selectedFile);
    
    // Auto-fill project name if empty
    if (!projectName) {
      setProjectName(selectedFile.name.replace('.zip', ''));
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !projectName) {
      setError('Please provide a project name and a ZIP file.');
      return;
    }

    const formData = new FormData();
    formData.append('name', projectName);
    formData.append('file', file);

    setUploading(true);
    setError('');

    try {
      const response = await api.post('/projects/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setSuccess(true);
      setTimeout(() => {
        navigate(`/projects/${response.data.id}`);
      }, 1500);
    } catch (err) {
      setError('Failed to upload project. Please try again.');
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Upload Project</h1>
        <p className="text-gray-500 mt-2">Deploy your static site in seconds via ZIP</p>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 flex items-center">
            <AlertCircle className="text-red-500 mr-3" size={20} />
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        )}
        
        {success && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 flex items-center">
            <CheckCircle2 className="text-green-500 mr-3" size={20} />
            <p className="text-green-700 font-medium">Project uploaded successfully! Redirecting...</p>
          </div>
        )}

        <form onSubmit={handleUpload} className="p-8">
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Project Name</label>
            <input
              type="text"
              required
              disabled={uploading || success}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              placeholder="e.g., my-awesome-portfolio"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
          </div>

          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Upload ZIP File</label>
            
            {!file ? (
              <div
                className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                  isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400 bg-gray-50 hover:bg-gray-100'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <UploadCloud className="mx-auto text-blue-500 mb-4" size={48} />
                <p className="text-gray-700 font-medium text-lg mb-1">Click or drag & drop</p>
                <p className="text-gray-500 text-sm mb-4">ZIP files containing index.html, CSS, and JS (Max 50MB)</p>
                <button
                  type="button"
                  className="px-6 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:border-gray-300 shadow-sm transition-all"
                >
                  Browse Files
                </button>
              </div>
            ) : (
              <div className="border border-blue-200 bg-blue-50 rounded-2xl p-6 relative flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-3 bg-white rounded-xl shadow-sm mr-4">
                    <FileArchive className="text-blue-600" size={28} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{file.name}</h4>
                    <p className="text-sm text-gray-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  disabled={uploading || success}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-white rounded-full transition-all"
                >
                  <X size={20} />
                </button>
              </div>
            )}
            
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".zip"
              className="hidden"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!file || !projectName || uploading || success}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 flex items-center"
            >
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Uploading & Extracting...
                </>
              ) : (
                'Deploy Project'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Upload;
