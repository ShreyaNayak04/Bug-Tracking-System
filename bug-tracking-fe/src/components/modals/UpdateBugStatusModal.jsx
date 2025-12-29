import { useState } from 'react';
import toast from 'react-hot-toast';
import { bugRepository } from '../../repositories/bugRepository';
import { BUG_STATUS } from '../../constants/enums';
import Modal from './Modal';
import { selectClasses, labelClasses, buttonSecondaryClasses } from '../ui/input-classes';

const UpdateBugStatusModal = ({ bug, onClose, onSuccess }) => {
  const [status, setStatus] = useState(bug?.status || BUG_STATUS.OPEN);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await bugRepository.updateStatus(bug.id, status);
      toast.success('Bug status updated successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      const errorMessage = err.message || 'Failed to update bug status';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Update Bug Status">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className={labelClasses}>Bug Title</label>
          <p className="text-gray-900 font-medium text-base">{bug?.title}</p>
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Current Status</label>
          <p className="text-gray-600">{bug?.status}</p>
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>New Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={selectClasses}
          >
            <option value={BUG_STATUS.OPEN}>OPEN</option>
            <option value={BUG_STATUS.IN_PROGRESS}>IN_PROGRESS</option>
            <option value={BUG_STATUS.RESOLVED}>RESOLVED</option>
            <option value={BUG_STATUS.CLOSED}>CLOSED</option>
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

export default UpdateBugStatusModal;

