import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { projectRepository } from '../repositories/projectRepository';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProject = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await projectRepository.getById(id);
      setProject(data);
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch project details';
      setError(errorMessage);
      toast.error(errorMessage);

      // If unauthorized, redirect to login
      if (err.status === 401) {
        setTimeout(() => {
          navigate(ROUTES.LOGIN);
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading...</div>;
  }

  if (error || !project) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error || 'Project not found'}</p>
        <button
          onClick={() => navigate(ROUTES.PROJECTS)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  const assignedUser = project.assignedUserId && typeof project.assignedUserId === 'object'
    ? project.assignedUserId
    : null;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => navigate(ROUTES.PROJECTS)}
          className="text-blue-600 hover:text-blue-800 font-medium mb-4"
        >
          ← Back to Projects
        </button>
        <h1 className="text-4xl text-gray-800 font-semibold">Project Details</h1>
      </div>

      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Project ID</label>
            <p className="text-gray-900 text-lg">{project.id}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <p className="text-gray-900 text-lg font-semibold">{project.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <p className="text-gray-900 text-lg">{project.description || 'No description provided'}</p>
          </div>
          {assignedUser && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Assigned User</label>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-900 font-medium">{assignedUser.name}</p>
                <p className="text-gray-600 text-sm">{assignedUser.email}</p>
                <span className={`inline-block mt-2 px-2 py-1 text-xs font-semibold rounded-full ${assignedUser.role === 'MANAGER' ? 'bg-purple-100 text-purple-800' :
                    assignedUser.role === 'DEVELOPER' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                  }`}>
                  {assignedUser.role}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;

