import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { FolderGit2, Calendar, Link as LinkIcon, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import Loader from '../components/Loader';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await api.get('/projects');
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader fullScreen={false} text="Fetching projects..." />;
  }

  return (
    <div className="max-w-7xl mx-auto p-12 animate-in">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight">Your Projects</h1>
          <p className="text-slate-500 mt-3 text-lg">Manage and monitor your deployed static sites.</p>
        </div>
        <Link
          to="/upload"
          className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 hover:shadow-2xl hover:shadow-indigo-500/30 hover:-translate-y-1 transition-all duration-300"
        >
          New Project
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="glass-card bg-white p-20 text-center flex flex-col items-center">
          <div className="w-24 h-24 bg-indigo-50 rounded-3xl flex items-center justify-center mb-8 rotate-3 hover:rotate-0 transition-transform duration-500">
            <FolderGit2 className="text-indigo-500" size={48} />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-3">Launch Your Vision</h3>
          <p className="text-slate-500 mb-10 max-w-lg text-lg leading-relaxed">
            You haven't deployed any projects yet. Upload your static HTML site now and see it live in seconds.
          </p>
          <Link
            to="/upload"
            className="inline-flex items-center px-10 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-xl"
          >
            Get Started
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="group glass-card bg-white p-8 hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-50/50 to-transparent -mr-8 -mt-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="flex items-start justify-between mb-8">
                <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-indigo-50 group-hover:rotate-12 transition-all duration-500">
                  <FolderGit2 className="text-slate-600 group-hover:text-indigo-600 transition-colors" size={28} />
                </div>
                <div className="flex items-center text-xs font-bold text-slate-400 bg-slate-50 px-4 py-2 rounded-full uppercase tracking-widest">
                  <Calendar size={14} className="mr-2" />
                  {format(new Date(project.createdAt), 'MMM d, yyyy')}
                </div>
              </div>

              <h3 className="text-2xl font-extrabold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">
                {project.projectName}
              </h3>
              <p className="text-slate-400 text-sm mb-8 font-mono">{project.projectSlug}</p>

              <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-50">
                <div className="flex items-center text-sm font-bold text-slate-600 group-hover:text-indigo-600 transition-colors">
                  <LinkIcon size={18} className="mr-2" />
                  PROJECT ASSETS
                </div>
                <ChevronRight size={20} className="text-slate-300 group-hover:text-indigo-500 transform group-hover:translate-x-2 transition-all duration-500" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
