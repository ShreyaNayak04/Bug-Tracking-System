import { API_BASE_URL } from '../constants/enums';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  };
};

const handleError = async (response, defaultMessage) => {
  let errorMessage = defaultMessage;

  try {
    const errorData = await response.json();
    if (errorData.message) {
      errorMessage = errorData.message;
    } else if (errorData.error) {
      errorMessage = errorData.error;
    }
  } catch {
    // If response is not JSON, use status-based messages
    if (response.status === 401) {
      errorMessage = 'Unauthorized. Please login again.';
    } else if (response.status === 403) {
      errorMessage = 'You do not have permission to perform this action.';
    } else if (response.status === 404) {
      errorMessage = 'Resource not found.';
    } else if (response.status === 500) {
      errorMessage = 'Server error. Please try again later.';
    }
  }

  const error = new Error(errorMessage);
  error.status = response.status;
  throw error;
};

export const projectRepository = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/projects`, {
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to fetch projects');
      }

      return await response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  getById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to fetch project');
      }

      return await response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  create: async (projectData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/projects`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(projectData),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to create project');
      }

      return await response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  update: async (id, projectData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(projectData),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to update project');
      }

      return {
        success: true,
        message: 'Project updated successfully',
      }
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      if (![200, 204].includes(response.status)) {
        await handleError(response, 'Failed to delete project');
      }

      return {
        success: true,
        message: 'Project deleted successfully',
      }
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  getMyProjects: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/my`, {
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to fetch my projects');
      }

      return await response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  }
};

