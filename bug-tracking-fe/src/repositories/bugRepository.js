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
  } catch (e) {
    // If response is not JSON, use status-based messages
    console.log(e);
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

export const bugRepository = {
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/bugs`, {
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to fetch bugs');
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
      const response = await fetch(`${API_BASE_URL}/bugs/${id}`, {
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to fetch bug');
      }

      return await response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  create: async (bugData) => {
    try {
      const payload = {
        title: bugData.title,
        description: bugData.description,
        status: bugData.status,
        priority: bugData.priority,
        assignedUser: {
          "id": bugData.assignedUserId
        },
        project: {
          "id": bugData.projectId
        }
      }
      const response = await fetch(`${API_BASE_URL}/bugs`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to create bug');
      }

      return await response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  update: async (id, bugData) => {
    try {
      const payload = {
        title: bugData.title,
        description: bugData.description,
        status: bugData.status,
        priority: bugData.priority,
        assignedUser: {
          "id": bugData.assignedUserId
        },
        project: {
          "id": bugData.projectId
        }
      }
      const response = await fetch(`${API_BASE_URL}/bugs/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to update bug');
      }

      return await response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  updateStatus: async (id, status) => {
    try {
      const payload = {
        status: status
      };

      const response = await fetch(`${API_BASE_URL}/bugs/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to update bug status');
      }

      return await response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bugs/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      if (![200, 204].includes(response.status)) {
        await handleError(response, 'Failed to delete bug');
      }

      return {
        success: true,
        message: 'Bug deleted successfully',
      }
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  getByStatus: async (status) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bugs?status=${status}`, {
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to fetch bugs by status');
      }

      return await response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  getAssignedBugs: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bugs?assignedUserId=${userId}`, {
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to fetch assigned bugs');
      }

      return await response.json();
    } catch (err) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        throw new Error('Network error. Please check your connection.');
      }
      throw err;
    }
  },

  getMyBugs: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/bugs/my`, {
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        await handleError(response, 'Failed to fetch my bugs');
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

