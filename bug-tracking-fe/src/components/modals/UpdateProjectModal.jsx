import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { USER_ROLES } from '../../constants/enums';
import { projectRepository } from '../../repositories/projectRepository';
import { userRepository } from '../../repositories/userRepository';
import { buttonSecondaryClasses, inputClasses, labelClasses, selectClasses, textareaClasses } from '../ui/input-classes';
import Modal from './Modal';

const UpdateProjectModal = ({ project, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    assignedUserId: ''
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = useCallback(async () => {
    try {
      const data = await userRepository.getAll();
      // Filter to only show developers, but also include current assigned user if they're not a developer
      const developers = data.filter(user => user.role === USER_ROLES.DEVELOPER);

      // If project has an assigned user who is not a developer, include them too
      if (project?.assignedUserId) {
        const assignedUserId = typeof project.assignedUserId === 'object'
          ? project.assignedUserId.id
          : project.assignedUserId;
        const currentAssignedUser = data.find(user =>
          (user.id === assignedUserId || user.id === parseInt(assignedUserId))
        );

        if (currentAssignedUser && currentAssignedUser.role !== USER_ROLES.DEVELOPER) {
          // Include the current assigned user even if they're not a developer
          setUsers([...developers, currentAssignedUser]);
          return;
        }
      }

      setUsers(developers);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  }, [project]);

  useEffect(() => {
    if (project) {
      // Extract assignedUserId - handle both object and number formats
      const assignedUserId = typeof project.assignedUserId === 'object'
        ? project.assignedUserId.id?.toString()
        : project.assignedUserId?.toString() || '';

      setFormData({
        name: project.name || '',
        description: project.description || '',
        assignedUserId: assignedUserId
      });
    }
    fetchUsers();
  }, [project, fetchUsers]);



  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate that assigned user is a developer (if assigned)
      if (formData.assignedUserId) {
        const assignedUser = users.find(user => user.id === parseInt(formData.assignedUserId));
        if (assignedUser && assignedUser.role !== USER_ROLES.DEVELOPER) {
          toast.error('Projects can only be assigned to developers');
          setLoading(false);
          return;
        }
      }

      const projectData = {
        name: formData.name,
        description: formData.description,
        assignedUserId: formData.assignedUserId ? parseInt(formData.assignedUserId) : null
      };
      await projectRepository.update(project.id, projectData);
      toast.success('Project updated successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      const errorMessage = 'Failed to update project';
      console.log(err);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Update Project">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className={labelClasses}>Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className={inputClasses}
            placeholder="Enter project name"
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className={textareaClasses}
            placeholder="Enter project description"
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Assigned User</label>
          <select
            value={formData.assignedUserId}
            onChange={(e) => setFormData({ ...formData, assignedUserId: e.target.value })}
            className={selectClasses}
          >
            <option value="">None</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.email})
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className={buttonSecondaryClasses}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-amber-500 text-white hover:bg-amber-600"
          >
            {loading ? 'Updating...' : 'Update'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default UpdateProjectModal;

