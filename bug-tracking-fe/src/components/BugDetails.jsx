import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import { BUG_PRIORITY, BUG_STATUS } from '../constants/enums';
import { ROUTES } from '../constants/routes';
import { bugRepository } from '../repositories/bugRepository';
import UpdateBugStatusModal from './modals/UpdateBugStatusModal';

const BugDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bug, setBug] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUpdateModal, setShowUpdateModal] = useState(false);



  const fetchBug = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await bugRepository.getById(id);
      setBug(data);
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch bug details';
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
    fetchBug();
  }, [fetchBug]);

  const getStatusColor = (status) => {
    switch (status) {
      case BUG_STATUS.OPEN:
        return 'bg-blue-100 text-blue-800';
      case BUG_STATUS.IN_PROGRESS:
        return 'bg-yellow-100 text-yellow-800';
      case BUG_STATUS.RESOLVED:
        return 'bg-green-100 text-green-800';
      case BUG_STATUS.CLOSED:
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case BUG_PRIORITY.CRITICAL:
        return 'bg-red-100 text-red-800';
      case BUG_PRIORITY.HIGH:
        return 'bg-orange-100 text-orange-800';
      case BUG_PRIORITY.MEDIUM:
        return 'bg-yellow-100 text-yellow-800';
      case BUG_PRIORITY.LOW:
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading...</div>;
  }

  if (error || !bug) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error || 'Bug not found'}</p>
        <button
          onClick={() => navigate(ROUTES.BUGS)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Back to Bugs
        </button>
      </div>
    );
  }

  const assignedUser = bug.assignedUser || null;
  const project = bug.project || null;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => navigate(ROUTES.BUGS)}
          className="text-blue-600 hover:text-blue-800 font-medium mb-4"
        >
          ← Back to Bugs
        </button>
        <h1 className="text-4xl text-gray-800 font-semibold">Bug Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bug ID</label>
                <p className="text-gray-900 text-lg">{bug.id}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <p className="text-gray-900 text-xl font-semibold">{bug.title}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <p className="text-gray-900 text-lg">{bug.description || 'No description provided'}</p>
              </div>
              <div className="flex gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(bug.status)}`}>
                    {bug.status}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getPriorityColor(bug.priority)}`}>
                    {bug.priority}
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Created At</label>
                <p className="text-gray-900">{new Date(bug.createdAt).toLocaleString()}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Updated At</label>
                <p className="text-gray-900">{new Date(bug.updatedAt).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {assignedUser && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Assigned User</h3>
              <div className="space-y-2">
                <p className="text-gray-900 font-medium">{assignedUser.name}</p>
                <p className="text-gray-600 text-sm">{assignedUser.email}</p>
                <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${assignedUser.role === 'MANAGER' ? 'bg-purple-100 text-purple-800' :
                  assignedUser.role === 'DEVELOPER' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                  {assignedUser.role}
                </span>
              </div>
            </div>
          )}

          {project && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Project</h3>
              <div className="space-y-2">
                <p className="text-gray-900 font-medium">{project.name}</p>
                <p className="text-gray-600 text-sm">{project.description || 'No description'}</p>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-md p-6">
            <button
              onClick={() => setShowUpdateModal(true)}
              className="w-full px-4 py-2.5 bg-amber-600 text-white rounded-md font-medium hover:bg-amber-700 transition-colors"
            >
              Update Status
            </button>
          </div>
        </div>
      </div>

      {showUpdateModal && (
        <UpdateBugStatusModal
          bug={bug}
          onClose={() => {
            setShowUpdateModal(false);
          }}
          onSuccess={() => {
            setShowUpdateModal(false);
            fetchBug();
          }}
        />
      )}
    </div>
  );
};

export default BugDetails;

