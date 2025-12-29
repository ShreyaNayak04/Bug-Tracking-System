import { AlertTriangle, Bug, CheckCircle, FolderOpen, LockOpen, Users } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { BUG_PRIORITY, BUG_STATUS } from '../constants/enums';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../context/AuthContext';
import { bugRepository } from '../repositories/bugRepository';
import { projectRepository } from '../repositories/projectRepository';
import { userRepository } from '../repositories/userRepository';

const Overview = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalBugs: 0,
    openBugs: 0,
    inProgressBugs: 0,
    resolvedBugs: 0,
    totalUsers: 0,
    highPriorityBugs: 0
  });
  const [topProjects, setTopProjects] = useState([]);
  const [highPriorityBugsList, setHighPriorityBugsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  console.log(error)

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [projects, bugs, users] = await Promise.all([
        user?.role === 'MANAGER'
          ? projectRepository.getAll().catch(err => {
            toast.error(err.message || 'Failed to fetch projects');
            return [];
          })
          : Promise.resolve([]),
        (user?.role === 'DEVELOPER' || user?.role === 'TESTER')
          ? bugRepository.getMyBugs().catch(err => {
            toast.error(err.message || 'Failed to fetch bugs');
            return [];
          })
          : bugRepository.getAll().catch(err => {
            toast.error(err.message || 'Failed to fetch bugs');
            return [];
          }),
        user?.role === 'MANAGER'
          ? userRepository.getAll().catch(err => {
            toast.error(err.message || 'Failed to fetch users');
            return [];
          })
          : Promise.resolve([])
      ]);

      const openBugs = bugs.filter(b => b.status === BUG_STATUS.OPEN).length;
      const inProgressBugs = bugs.filter(b => b.status === BUG_STATUS.IN_PROGRESS).length;
      const resolvedBugs = bugs.filter(b => b.status === BUG_STATUS.RESOLVED || b.status === BUG_STATUS.CLOSED).length;
      const highPriorityBugs = bugs.filter(b =>
        b.priority === BUG_PRIORITY.HIGH || b.priority === BUG_PRIORITY.CRITICAL
      );

      // Calculate bugs per project
      const projectBugCounts = projects.map(project => {
        const projectBugs = bugs.filter(b => b.projectId === project.id);
        return {
          ...project,
          bugCount: projectBugs.length
        };
      });

      // Get top 5 projects with most bugs
      const top5Projects = projectBugCounts
        .sort((a, b) => b.bugCount - a.bugCount)
        .slice(0, 5);

      // Get high priority bugs (sorted by priority: CRITICAL > HIGH)
      const sortedHighPriorityBugs = highPriorityBugs
        .sort((a, b) => {
          if (a.priority === BUG_PRIORITY.CRITICAL && b.priority !== BUG_PRIORITY.CRITICAL) return -1;
          if (a.priority !== BUG_PRIORITY.CRITICAL && b.priority === BUG_PRIORITY.CRITICAL) return 1;
          return 0;
        })
        .slice(0, 10); // Top 10 high priority bugs

      setStats({
        totalProjects: projects.length,
        totalBugs: bugs.length,
        openBugs,
        inProgressBugs,
        resolvedBugs,
        totalUsers: users.length,
        highPriorityBugs: highPriorityBugs.length
      });
      setTopProjects(top5Projects);
      setHighPriorityBugsList(sortedHighPriorityBugs);
    } catch (error) {
      const errorMessage = error.message || 'Failed to fetch statistics';
      setError(errorMessage);
      toast.error(errorMessage);

      // If unauthorized, redirect to login
      if (error.status === 401) {
        setTimeout(() => {
          navigate(ROUTES.LOGIN);
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
  }, [user, navigate]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case BUG_PRIORITY.CRITICAL:
        return 'bg-red-100 text-red-800';
      case BUG_PRIORITY.HIGH:
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-600">Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl text-gray-800 mb-8 font-semibold">Overview</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {user?.role === 'MANAGER' && (
          <>
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center gap-6 hover:shadow-md transition-all">
              <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-blue-100">
                <FolderOpen className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-3xl m-0 text-gray-800 font-bold">{stats.totalProjects}</h3>
                <p className="mt-2 mb-0 text-gray-600 text-sm">Total Projects</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center gap-6 hover:shadow-md transition-all">
              <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-purple-100">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <div>
                <h3 className="text-3xl m-0 text-gray-800 font-bold">{stats.totalUsers}</h3>
                <p className="mt-2 mb-0 text-gray-600 text-sm">Total Users</p>
              </div>
            </div>
          </>
        )}
        <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center gap-6 hover:shadow-md transition-all">
          <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-red-100">
            <Bug className="w-8 h-8 text-red-600" />
          </div>
          <div>
            <h3 className="text-3xl m-0 text-gray-800 font-bold">{stats.totalBugs}</h3>
            <p className="mt-2 mb-0 text-gray-600 text-sm">Total Bugs</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center gap-6 hover:shadow-md transition-all">
          <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-blue-100">
            <LockOpen className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h3 className="text-3xl m-0 text-gray-800 font-bold">{stats.openBugs}</h3>
            <p className="mt-2 mb-0 text-gray-600 text-sm">Open Bugs</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center gap-6 hover:shadow-md transition-all">
          <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-green-100">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <h3 className="text-3xl m-0 text-gray-800 font-bold">{stats.resolvedBugs}</h3>
            <p className="mt-2 mb-0 text-gray-600 text-sm">Resolved</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center gap-6 hover:shadow-md transition-all">
          <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-red-100">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <div>
            <h3 className="text-3xl m-0 text-gray-800 font-bold">{stats.highPriorityBugs}</h3>
            <p className="mt-2 mb-0 text-gray-600 text-sm">High Priority Bugs</p>
          </div>
        </div>
      </div>

      {/* Manager-specific tables */}
      {user?.role === 'MANAGER' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top 5 Projects with Most Bugs */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">Top 5 Projects with Most Bugs</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bug Count</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {topProjects.length > 0 ? (
                    topProjects.map((project) => (
                      <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{project.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{project.bugCount}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2" className="px-6 py-4 text-center text-sm text-gray-500">No projects found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* High Priority Bugs */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">High Priority Bugs</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {highPriorityBugsList.length > 0 ? (
                    highPriorityBugsList.map((bug) => (
                      <tr key={bug.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900 max-w-xs truncate">{bug.title}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(bug.priority)}`}>
                            {bug.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{bug.status}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="px-6 py-4 text-center text-sm text-gray-500">No high priority bugs found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Overview;

