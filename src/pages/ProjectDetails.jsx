import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { FileCode2, ExternalLink, Calendar, ChevronLeft, Layout, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import Loader from '../components/Loader';

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProjectDetails();
  }, [id]);

  const fetchProjectDetails = async () => {
    try {
      const [projectRes, filesRes] = await Promise.all([
        api.get('/projects'), // Getting all to find this one since backend currently has only get all
        api.get(`/projects/${id}/files`)
      ]);
      setProject(projectRes.data.find(p => p.id === parseInt(id)));
      setFiles(filesRes.data);
    } catch (error) {
      console.error('Error fetching project details', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !project) {
    return <Loader fullScreen={false} text="Loading project details..." />;
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) return;
    setIsDeleting(true);
    try {
      await api.delete(`/projects/${id}`);
      navigate('/');
    } catch (error) {
      console.error('Error deleting project', error);
      alert('Failed to delete project. Please try again.');
      setIsDeleting(false);
    }
  };

  const mainFile = files.find(f => f.mainFile);

  return (
    <div className="max-w-5xl mx-auto p-8">
      <div className="mb-8">
        <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-4">
          <ChevronLeft size={16} className="mr-1" /> Back to Dashboard
        </Link>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center mb-1">
              <Layout className="mr-3 text-blue-500" size={32} />
              {project.projectName}
            </h1>
            <a href={`http://localhost:8080/preview/${project.projectSlug}/`} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm font-medium hover:underline flex items-center mb-2">
              <ExternalLink size={14} className="mr-1" /> localhost:8080/preview/{project.projectSlug}/
            </a>
            <div className="flex items-center text-sm text-gray-500">
              <Calendar size={14} className="mr-2" />
              Deployed on {format(new Date(project.createdAt), 'MMMM d, yyyy')}
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="px-4 py-3 bg-white text-red-600 font-medium rounded-xl border border-gray-200 hover:border-red-500 hover:bg-red-50 transition-all duration-200 shadow-sm flex items-center disabled:opacity-50"
            >
              <Trash2 size={18} className="mr-2" />
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
            {mainFile && (
               <a
                href={`http://localhost:8080/preview/${project.projectSlug}/${mainFile.filePath}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all duration-200 flex items-center"
              >
                <ExternalLink size={18} className="mr-2" />
                Live Preview
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="font-semibold text-gray-900">Deployed HTML Files ({files.length})</h3>
        </div>
        
        {files.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            No HTML files were found in this deployment.
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {files.map((file) => (
              <li key={file.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg mr-4 ${file.mainFile ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                    <FileCode2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{file.filePath}</h4>
                    {file.mainFile && (
                      <span className="inline-block mt-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full items-center">
                        Entry Point
                      </span>
                    )}
                  </div>
                </div>
                
                <a
                  href={`http://localhost:8080/preview/${project.projectSlug}/${file.filePath}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-white rounded-xl shadow-sm opacity-0 group-hover:opacity-100 transition-all border border-transparent hover:border-blue-100"
                  title="View File"
                >
                  <ExternalLink size={20} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
