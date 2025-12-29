import { FileText, FolderOpen, Hash, User } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { projectRepository } from '../../repositories/projectRepository';
import { buttonSecondaryClasses } from '../ui/input-classes';
import Modal from './Modal';

const ViewProjectModal = ({ projectId, onClose }) => {
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProject = useCallback(async () => {
    setLoading(true);
    try {
      const data = await projectRepository.getById(projectId);
      setProject(data);
    } catch (error) {
      console.error('Failed to fetch project:', error);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);

  if (loading) {
    return (
      <Modal isOpen={true} onClose={onClose} title="Project Details">
        <div className="text-center py-8 text-gray-600">Loading...</div>
      </Modal>
    );
  }

  if (!project) {
    return (
      <Modal isOpen={true} onClose={onClose} title="Project Details">
        <div className="text-center py-8 text-red-600">Failed to load project details</div>
        <div className="flex justify-end pt-4 border-t border-gray-200">
          <button onClick={onClose} className={buttonSecondaryClasses}>
            Close
          </button>
        </div>
      </Modal>
    );
  }

  const assignedUser = project.assignedUserId && typeof project.assignedUserId === 'object'
    ? project.assignedUserId
    : null;

  return (
    <Modal isOpen={true} onClose={onClose} title="Project Details">
      <div className="space-y-6">
        {/* Project Header */}
        <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
            <FolderOpen className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{project?.name}</h3>
            <p className="text-sm text-gray-600">Project ID: {project?.id}</p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 gap-4">
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <Hash className="w-5 h-5 text-gray-500 mt-0.5" />
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">ID</label>
              <p className="text-sm font-medium text-gray-900">{project?.id}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <FolderOpen className="w-5 h-5 text-gray-500 mt-0.5" />
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Name</label>
              <p className="text-sm font-medium text-gray-900">{project?.name}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <FileText className="w-5 h-5 text-gray-500 mt-0.5" />
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Description</label>
              <p className="text-sm font-medium text-gray-900">{project?.description || 'No description provided'}</p>
            </div>
          </div>

          {/* Assigned User - Only show for MANAGER */}
          {user?.role === 'MANAGER' && assignedUser && (
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <User className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Assigned User</label>
                <div className="mt-1">
                  <p className="text-sm font-medium text-gray-900">{assignedUser.name}</p>
                  <p className="text-xs text-gray-600">{assignedUser.email}</p>
                  <span className={`inline-block mt-1 px-2 py-1 text-xs font-semibold rounded-full ${assignedUser.role === 'MANAGER' ? 'bg-purple-100 text-purple-800' :
                    assignedUser.role === 'DEVELOPER' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                    {assignedUser.role}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className={buttonSecondaryClasses}
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ViewProjectModal;

