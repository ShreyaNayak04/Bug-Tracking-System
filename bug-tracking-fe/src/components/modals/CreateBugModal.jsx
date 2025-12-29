import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { BUG_PRIORITY, BUG_STATUS } from '../../constants/enums';
import { bugRepository } from '../../repositories/bugRepository';
import { projectRepository } from '../../repositories/projectRepository';
import { userRepository } from '../../repositories/userRepository';
import { buttonPrimaryClasses, buttonSecondaryClasses, inputClasses, labelClasses, selectClasses, textareaClasses } from '../ui/input-classes';
import Modal from './Modal';

const CreateBugModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: BUG_STATUS.OPEN,
    priority: BUG_PRIORITY.MEDIUM,
    projectId: '',
    assignedUserId: ''
  });
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [projectsData, usersData] = await Promise.all([
        projectRepository.getAll(),
        userRepository.getAll()
      ]);
      setProjects(projectsData);
      setUsers(usersData.filter(u => u.role === 'DEVELOPER' || u.role === 'TESTER'));
    } catch (error) {
      console.error('Failed to fetch data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const bugData = {
        title: formData.title,
        description: formData.description,
        status: formData.status,
        priority: formData.priority,
        projectId: parseInt(formData.projectId),
        assignedUserId: formData.assignedUserId ? parseInt(formData.assignedUserId) : null
      };
      await bugRepository.create(bugData);
      toast.success('Bug created successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      const errorMessage = 'Failed to create bug';
      console.log(err);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Create Bug">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className={labelClasses}>Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            className={inputClasses}
            placeholder="Enter bug title"
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className={textareaClasses}
            placeholder="Enter bug description"
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Project</label>
          <select
            value={formData.projectId}
            onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
            required
            className={selectClasses}
          >
            <option value="">Select a project</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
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
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className={labelClasses}>Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className={selectClasses}
            >
              <option value={BUG_STATUS.OPEN}>OPEN</option>
              <option value={BUG_STATUS.IN_PROGRESS}>IN_PROGRESS</option>
              <option value={BUG_STATUS.RESOLVED}>RESOLVED</option>
              <option value={BUG_STATUS.CLOSED}>CLOSED</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className={labelClasses}>Priority</label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className={selectClasses}
            >
              <option value={BUG_PRIORITY.LOW}>LOW</option>
              <option value={BUG_PRIORITY.MEDIUM}>MEDIUM</option>
              <option value={BUG_PRIORITY.HIGH}>HIGH</option>
              <option value={BUG_PRIORITY.CRITICAL}>CRITICAL</option>
            </select>
          </div>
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

export default CreateBugModal;

