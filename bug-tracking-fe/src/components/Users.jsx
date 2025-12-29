import { Eye, Pencil, Search, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { USER_ROLES } from '../constants/enums';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../context/AuthContext';
import { userRepository } from '../repositories/userRepository';
import { selectPaginatedUsers, setCurrentPage, setError, setItemsPerPage, setLoading, setSearchTerm, setUsers } from '../store/slices/usersSlice';
import CreateUserModal from './modals/CreateUserModal';
import DeleteUserModal from './modals/DeleteUserModal';
import UpdateUserModal from './modals/UpdateUserModal';
import ViewUserModal from './modals/ViewUserModal';
import Pagination from './ui/Pagination';

const Users = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const { loading, searchTerm } = useSelector((state) => state.users);
  const paginatedData = useSelector(selectPaginatedUsers);
  const [modalType, setModalType] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      const data = await userRepository.getAll();
      dispatch(setUsers(data));
    } catch (error) {
      const errorMessage = error.message || 'Failed to fetch users';
      dispatch(setError(errorMessage));
      toast.error(errorMessage);

      // If unauthorized, redirect to login
      if (error.status === 401) {
        setTimeout(() => {
          navigate(ROUTES.LOGIN);
        }, 2000);
      }
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, navigate]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleCreate = () => {
    setSelectedUser(null);
    setModalType('create');
  };

  const handleUpdate = (user) => {
    setSelectedUser(user);
    setModalType('update');
  };

  const handleDelete = (user) => {
    setSelectedUser(user);
    setModalType('delete');
  };

  const handleView = (user) => {
    setSelectedUser(user);
    setModalType('view');
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedUser(null);
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl text-gray-800 font-semibold">Users</h1>
        <button
          onClick={handleCreate}
          className="px-6 py-2.5 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-colors"
        >
          Create User
        </button>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            className="w-full pl-10 pr-3 py-2 h-9 text-sm border border-gray-300 bg-white text-gray-900 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.data.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.role === USER_ROLES.MANAGER ? 'bg-purple-100 text-purple-800' :
                    user.role === USER_ROLES.DEVELOPER ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleView(user)}
                      className="text-gray-900 hover:text-gray-700 transition-colors"
                      title="View"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    {!(currentUser?.role === USER_ROLES.MANAGER && (currentUser?.id === user.id || currentUser?.userId === user.id)) && (
                      <>
                        <button
                          onClick={() => handleUpdate(user)}
                          className="text-gray-900 hover:text-gray-700 transition-colors"
                          title="Update"
                        >
                          <Pencil className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(user)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {paginatedData.data.length === 0 && (
          <div className="text-center py-12 text-gray-500">No users found</div>
        )}
      </div>

      <Pagination
        currentPage={paginatedData.currentPage}
        totalPages={paginatedData.totalPages}
        onPageChange={(page) => dispatch(setCurrentPage(page))}
        itemsPerPage={paginatedData.itemsPerPage}
        totalItems={paginatedData.totalItems}
        onItemsPerPageChange={(items) => dispatch(setItemsPerPage(items))}
      />

      {modalType === 'create' && <CreateUserModal onClose={closeModal} onSuccess={fetchUsers} />}
      {modalType === 'update' && <UpdateUserModal user={selectedUser} onClose={closeModal} onSuccess={fetchUsers} />}
      {modalType === 'delete' && <DeleteUserModal user={selectedUser} onClose={closeModal} onSuccess={fetchUsers} />}
      {modalType === 'view' && <ViewUserModal user={selectedUser} onClose={closeModal} />}
    </div>
  );
};

export default Users;

