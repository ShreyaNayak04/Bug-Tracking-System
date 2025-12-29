import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { USER_ROLES } from '../../constants/enums';
import { userRepository } from '../../repositories/userRepository';
import { buttonSecondaryClasses, inputClasses, labelClasses, selectClasses } from '../ui/input-classes';
import Modal from './Modal';

const UpdateUserModal = ({ user, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: USER_ROLES.DEVELOPER
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        role: user.role || USER_ROLES.DEVELOPER
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await userRepository.update(user.id, formData);
      toast.success('User updated successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      const errorMessage = err.message || 'Failed to update user';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Update User">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="update-name" className={labelClasses}>Name</label>
          <input
            id="update-name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className={inputClasses}
            placeholder="Enter user name"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="update-email" className={labelClasses}>Email</label>
          <input
            id="update-email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className={inputClasses}
            placeholder="Enter email address"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="update-role" className={labelClasses}>Role</label>
          <select
            id="update-role"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className={selectClasses}
          >
            <option value={USER_ROLES.MANAGER}>MANAGER</option>
            <option value={USER_ROLES.DEVELOPER}>DEVELOPER</option>
            <option value={USER_ROLES.TESTER}>TESTER</option>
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

export default UpdateUserModal;

