import { useState } from 'react';
import toast from 'react-hot-toast';
import { projectRepository } from '../../repositories/projectRepository';
import { buttonDestructiveClasses, buttonSecondaryClasses } from '../ui/input-classes';
import Modal from './Modal';

const DeleteProjectModal = ({ project, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);

    try {
      await projectRepository.delete(project.id);
      toast.success('Project deleted successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      toast.error('Failed to delete project');
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Delete Project">
      <div className="space-y-4">
        <p className="text-gray-700">
          Are you sure you want to delete project <strong>{project?.name}</strong>?
        </p>
        <p className="text-sm text-red-600">This action cannot be undone.</p>
        <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className={buttonSecondaryClasses}
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className={buttonDestructiveClasses}
          >
            {loading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteProjectModal;

