import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { USER_ROLES } from '../../constants/enums';
import { projectRepository } from '../../repositories/projectRepository';
import { userRepository } from '../../repositories/userRepository';
import { buttonPrimaryClasses, buttonSecondaryClasses, inputClasses, labelClasses, selectClasses, textareaClasses } from '../ui/input-classes';
import Modal from './Modal';

const CreateProjectModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    assignedUserId: ''
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await userRepository.getAll();
      // Filter to only show developers
      setUsers(data.filter(user => user.role === USER_ROLES.DEVELOPER));
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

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
      await projectRepository.create(projectData);
      toast.success('Project created successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      const errorMessage = 'Failed to create project';
      console.log(err);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Create Project">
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
            className={buttonPrimaryClasses}
          >
            {loading ? 'Creating...' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateProjectModal;

