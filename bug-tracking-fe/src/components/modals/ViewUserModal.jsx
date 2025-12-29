import { User, Mail, Shield, Hash } from 'lucide-react';
import { USER_ROLES } from '../../constants/enums';
import Modal from './Modal';
import { buttonSecondaryClasses } from '../ui/input-classes';

const ViewUserModal = ({ user, onClose }) => {
  const getRoleColor = (role) => {
    switch (role) {
      case USER_ROLES.MANAGER:
        return 'bg-purple-100 text-purple-800';
      case USER_ROLES.DEVELOPER:
        return 'bg-blue-100 text-blue-800';
      case USER_ROLES.TESTER:
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="User Details">
      <div className="space-y-6">
        <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
            <User className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{user?.name}</h3>
            <p className="text-sm text-gray-600">{user?.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <Hash className="w-5 h-5 text-gray-500 mt-0.5" />
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">ID</label>
              <p className="text-sm font-medium text-gray-900">{user?.id}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <User className="w-5 h-5 text-gray-500 mt-0.5" />
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Name</label>
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <Mail className="w-5 h-5 text-gray-500 mt-0.5" />
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Email</label>
              <p className="text-sm font-medium text-gray-900">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <Shield className="w-5 h-5 text-gray-500 mt-0.5" />
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Role</label>
              <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mt-1 ${getRoleColor(user?.role)}`}>
                {user?.role}
              </span>
            </div>
          </div>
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

export default ViewUserModal;

