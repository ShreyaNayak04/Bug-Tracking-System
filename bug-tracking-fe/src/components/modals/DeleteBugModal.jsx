import { useState } from 'react';
import toast from 'react-hot-toast';
import { bugRepository } from '../../repositories/bugRepository';
import { buttonDestructiveClasses, buttonSecondaryClasses } from '../ui/input-classes';
import Modal from './Modal';

const DeleteBugModal = ({ bug, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);

    try {
      await bugRepository.delete(bug.id);
      toast.success('Bug deleted successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      const errorMessage = err.message || 'Failed to delete bug';
      console.log(err);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Delete Bug">
      <div className="space-y-4">
        <p className="text-gray-700">
          Are you sure you want to delete bug <strong>{bug?.title}</strong>?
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

export default DeleteBugModal;

