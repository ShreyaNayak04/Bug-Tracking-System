import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { USER_ROLES } from '../../constants/enums';
import { userRepository } from '../../repositories/userRepository';
import { buttonPrimaryClasses, buttonSecondaryClasses, inputClasses, labelClasses, selectClasses } from '../ui/input-classes';
import Modal from './Modal';

const CreateUserModal = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: USER_ROLES.DEVELOPER
  });
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [existingUsers, setExistingUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const users = await userRepository.getAll();
      setExistingUsers(users);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const validateEmail = (email) => {
    const emailExists = existingUsers.some(user =>
      user.email.toLowerCase() === email.toLowerCase()
    );
    return !emailExists;
  };

  const handleEmailChange = (e) => {
    const email = e.target.value;
    setFormData({ ...formData, email });

    if (email && !validateEmail(email)) {
      setEmailError('This email already exists');
    } else {
      setEmailError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate email before submitting
    if (!validateEmail(formData.email)) {
      setEmailError('This email already exists');
      toast.error('Email already exists. Please use a different email.');
      return;
    }

    setLoading(true);
    setEmailError('');

    try {
      await userRepository.create(formData);
      toast.success('User created successfully!');
      onSuccess();
      onClose();
    } catch (err) {
      const errorMessage = 'Failed to create user';
      console.log(err);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Create User">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="name" className={labelClasses}>
            Name
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className={inputClasses}
            placeholder="Enter user name"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={handleEmailChange}
            required
            className={`${inputClasses} ${emailError ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
            placeholder="Enter email address"
          />
          {emailError && (
            <p className="text-sm text-red-600 mt-1">{emailError}</p>
          )}
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className={labelClasses}>
            Password
          </label>
          <input
            id="password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            className={inputClasses}
            placeholder="Enter password"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="role" className={labelClasses}>
            Role
          </label>
          <select
            id="role"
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
            className={buttonPrimaryClasses}
          >
            {loading ? 'Creating...' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateUserModal;

