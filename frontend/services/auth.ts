import api from '../lib/api';

export const authService = {
    // Register a new user
    register: async (userData: any) => {
        const response = await api.post('/auth/register', userData);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            // Optional: Store minimal user info
            // localStorage.setItem('user', JSON.stringify(response.data.user)); 
        }
        return response.data;
    },

    // Login an existing user
    login: async (credentials: { email: string; password: string }) => {
        const response = await api.post('/auth/login', credentials);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    },

    // Logout
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login'; // Redirect to login
    },

    // Get current user profile (using the /me route)
    getCurrentUser: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    },

    // Helper method to check if user is authenticated (client-side)
    isAuthenticated: () => {
        if (typeof window !== 'undefined') {
            return !!localStorage.getItem('token');
        }
        return false;
    }
};
