import { API_BASE_URL } from "../constants/enums";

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
      errorMessage = 'Invalid email or password.';
    } else if (response.status === 403) {
      errorMessage = 'Access denied.';
    } else if (response.status === 500) {
      errorMessage = 'Server error. Please try again later.';
    }
  }

  const error = new Error(errorMessage);
  error.status = response.status;
  throw error;
};

export const authRepository = {
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        await handleError(response, 'Login failed');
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

