import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Search, Eye, Pencil, Trash2 } from 'lucide-react';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../context/AuthContext';
import { projectRepository } from '../repositories/projectRepository';
import { setProjects, setLoading, setError, setSearchTerm, setCurrentPage, setItemsPerPage, selectPaginatedProjects } from '../store/slices/projectsSlice';
import CreateProjectModal from './modals/CreateProjectModal';
import DeleteProjectModal from './modals/DeleteProjectModal';
import UpdateProjectModal from './modals/UpdateProjectModal';
import ViewProjectModal from './modals/ViewProjectModal';
import Pagination from './ui/Pagination';

const Projects = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { loading, searchTerm } = useSelector((state) => state.projects);
  const paginatedData = useSelector(selectPaginatedProjects);
  const [modalType, setModalType] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [viewProjectId, setViewProjectId] = useState(null);

  const fetchProjects = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      let data;
      if (user?.role === 'DEVELOPER' || user?.role === 'TESTER') {
        data = await projectRepository.getMyProjects();
      } else {
        data = await projectRepository.getAll();
      }
      dispatch(setProjects(data));
    } catch (error) {
      const errorMessage = error.message || 'Failed to fetch projects';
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
    fetchProjects();
  }, [fetchProjects]);

  const handleCreate = () => {
    setSelectedProject(null);
    setModalType('create');
  };

  const handleUpdate = (project) => {
    setSelectedProject(project);
    setModalType('update');
  };

  const handleDelete = (project) => {
    setSelectedProject(project);
    setModalType('delete');
  };

  const handleViewDetails = (projectId) => {
    if (user?.role === 'MANAGER') {
      navigate(`/dashboard/projects/${projectId}`);
    } else {
      // For developers, open modal instead
      setViewProjectId(projectId);
    }
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedProject(null);
    setViewProjectId(null);
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl text-gray-800 font-semibold">Projects</h1>
        {user?.role === 'MANAGER' && (
          <button
            onClick={handleCreate}
            className="px-6 py-2.5 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-colors"
          >
            Create Project
          </button>
        )}
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects..."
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.data.map((project) => (
              <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{project.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{project.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{project.description || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleViewDetails(project.id)}
                      className="text-gray-900 hover:text-gray-700 transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    {user?.role === 'MANAGER' && (
                      <>
                        <button
                          onClick={() => handleUpdate(project)}
                          className="text-gray-900 hover:text-gray-700 transition-colors"
                          title="Update"
                        >
                          <Pencil className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(project)}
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
          <div className="text-center py-12 text-gray-500">No projects found</div>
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

      {modalType === 'create' && <CreateProjectModal onClose={closeModal} onSuccess={fetchProjects} />}
      {modalType === 'update' && <UpdateProjectModal project={selectedProject} onClose={closeModal} onSuccess={fetchProjects} />}
      {modalType === 'delete' && <DeleteProjectModal project={selectedProject} onClose={closeModal} onSuccess={fetchProjects} />}
      {viewProjectId && <ViewProjectModal projectId={viewProjectId} onClose={closeModal} />}
    </div>
  );
};

export default Projects;

