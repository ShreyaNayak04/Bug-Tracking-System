import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { BUG_PRIORITY, BUG_STATUS } from '../../constants/enums';
import { bugRepository } from '../../repositories/bugRepository';
import { projectRepository } from '../../repositories/projectRepository';
import { userRepository } from '../../repositories/userRepository';
import { buttonSecondaryClasses, inputClasses, labelClasses, selectClasses, textareaClasses } from '../ui/input-classes';
import Modal from './Modal';

const UpdateBugModal = ({ bug, onClose, onSuccess }) => {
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
    if (bug) {
      // Extract project and assigned user IDs - handle both object and number formats
      const projectId = typeof bug.project === 'object' && bug.project?.id
        ? bug.project.id
        : typeof bug.projectId === 'number'
          ? bug.projectId
          : '';

      const assignedUserId = typeof bug.assignedUser === 'object' && bug.assignedUser?.id
        ? bug.assignedUser.id
        : typeof bug.assignedUserId === 'number'
          ? bug.assignedUserId
          : '';

      setFormData({
        title: bug.title || '',
        description: bug.description || '',
        status: bug.status || BUG_STATUS.OPEN,
        priority: bug.priority || BUG_PRIORITY.MEDIUM,
        projectId: projectId?.toString() || '',
        assignedUserId: assignedUserId?.toString() || ''
      });
    }
  }, [bug]);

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
      toast.error('Failed to load projects and users');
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
      await bugRepository.update(bug.id, bugData);
      toast.success('Bug updated successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      const errorMessage = err.message || 'Failed to update bug';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Update Bug">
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
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-amber-500 text-white hover:bg-amber-600"
          >
            {loading ? 'Updating...' : 'Update'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default UpdateBugModal;

