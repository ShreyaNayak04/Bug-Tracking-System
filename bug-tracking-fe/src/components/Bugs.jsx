import { Eye, Pencil, Search, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { BUG_PRIORITY, BUG_STATUS } from '../constants/enums';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../context/AuthContext';
import { bugRepository } from '../repositories/bugRepository';
import { selectPaginatedBugs, setBugs, setCurrentPage, setError, setItemsPerPage, setLoading, setPriorityFilter, setSearchTerm } from '../store/slices/bugsSlice';
import CreateBugModal from './modals/CreateBugModal';
import DeleteBugModal from './modals/DeleteBugModal';
import UpdateBugModal from './modals/UpdateBugModal';
import Pagination from './ui/Pagination';

const Bugs = () => {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const { loading, searchTerm, priorityFilter } = useSelector((state) => state.bugs);
  const paginatedData = useSelector(selectPaginatedBugs);
  const [modalType, setModalType] = useState(null);
  const [selectedBug, setSelectedBug] = useState(null);
  const navigate = useNavigate();

  const fetchBugs = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      let data;
      if (user?.role === 'DEVELOPER' || user?.role === 'TESTER') {
        data = await bugRepository.getMyBugs();
      } else {
        data = await bugRepository.getAll();
      }
      dispatch(setBugs(data));
    } catch (error) {
      const errorMessage = error.message || 'Failed to fetch bugs';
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
  }, [user, dispatch, navigate]);

  useEffect(() => {
    fetchBugs();
  }, [fetchBugs]);

  const handleCreate = () => {
    setSelectedBug(null);
    setModalType('create');
  };

  const handleUpdate = (bug) => {
    setSelectedBug(bug);
    setModalType('update');
  };

  const handleDelete = (bug) => {
    setSelectedBug(bug);
    setModalType('delete');
  };

  const handleViewDetails = (bugId) => {
    navigate(ROUTES.BUG_DETAILS.replace(':id', bugId));
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedBug(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case BUG_STATUS.OPEN:
        return 'bg-blue-100 text-blue-800';
      case BUG_STATUS.IN_PROGRESS:
        return 'bg-yellow-100 text-yellow-800';
      case BUG_STATUS.RESOLVED:
        return 'bg-green-100 text-green-800';
      case BUG_STATUS.CLOSED:
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case BUG_PRIORITY.CRITICAL:
        return 'bg-red-100 text-red-800';
      case BUG_PRIORITY.HIGH:
        return 'bg-orange-100 text-orange-800';
      case BUG_PRIORITY.MEDIUM:
        return 'bg-yellow-100 text-yellow-800';
      case BUG_PRIORITY.LOW:
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl text-gray-800 font-semibold">Bugs</h1>
        {user?.role === 'MANAGER' && (
          <button
            onClick={handleCreate}
            className="px-6 py-2.5 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-colors"
          >
            Create Bug
          </button>
        )}
      </div>

      <div className="mb-6 flex justify-between items-center gap-3">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search bugs..."
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            className="w-full pl-10 pr-3 py-2 h-9 text-sm border border-gray-300 bg-white text-gray-900 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors placeholder:text-gray-400"
          />
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="priority-filter" className="text-sm font-medium text-gray-700 whitespace-nowrap">
            Priority:
          </label>
          <select
            id="priority-filter"
            value={priorityFilter}
            onChange={(e) => dispatch(setPriorityFilter(e.target.value))}
            className="h-9 px-3 py-1 text-sm border border-gray-300 bg-white text-gray-900 rounded-md focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
          >
            <option value="">All</option>
            <option value={BUG_PRIORITY.CRITICAL}>Critical</option>
            <option value={BUG_PRIORITY.HIGH}>High</option>
            <option value={BUG_PRIORITY.MEDIUM}>Medium</option>
            <option value={BUG_PRIORITY.LOW}>Low</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.data.map((bug) => (
              <tr key={bug.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{bug.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{bug.title}</td>
                <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{bug.description || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(bug.status)}`}>
                    {bug.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(bug.priority)}`}>
                    {bug.priority}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleViewDetails(bug.id)}
                      className="text-gray-900 hover:text-gray-700 transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    {user?.role === 'MANAGER' && (
                      <>
                        <button
                          onClick={() => handleUpdate(bug)}
                          className="text-gray-900 hover:text-gray-700 transition-colors"
                          title="Edit Bug"
                        >
                          <Pencil className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(bug)}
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
          <div className="text-center py-12 text-gray-500">No bugs found</div>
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

      {modalType === 'create' && <CreateBugModal onClose={closeModal} onSuccess={fetchBugs} />}
      {modalType === 'update' && <UpdateBugModal bug={selectedBug} onClose={closeModal} onSuccess={fetchBugs} />}
      {modalType === 'delete' && <DeleteBugModal bug={selectedBug} onClose={closeModal} onSuccess={fetchBugs} />}
    </div>
  );
};

export default Bugs;

