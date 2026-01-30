const API_BASE_URL = 'http://127.0.0.1:5000/api';

export const apiRequest = async (endpoint, options = {}) => {
const url = `${API_BASE_URL}${endpoint}`;

const config = {
    ...options,
    headers: {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
    ...options.headers,
    },
};

// Try block to check login status and catch errors
try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (response.status === 401) {
        logoutUser();
        throw new Error('Session expired. Please login again.');
    }

    return {
        ok: response.ok,
        status: response.status,
        data,
    };
} catch (error) {
    console.error('API request error:', error);
    throw error;
}
};

// Retrieving the access token for subsequent requests
const getAuthHeader = () => {
    const token = localStorage.getItem('access_token');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
};

// API fetch to log in a user
export const loginRequest = async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
    'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    return {
        ok: response.ok,
        status: response.status,
        data,
    };
};

// API requests for inventory CRUD functions
export const getInventoryItems = async () => {
    return apiRequest('/inventory/books', { method: 'GET' });
};

export const getInventoryItem = async (id) => {
    return apiRequest(`/inventory/books?id=${id}`, { method: 'GET' });
};

export const createInventoryItem = async (itemData) => {
    return apiRequest('/inventory/books', {
    method: 'POST',
    body: JSON.stringify(itemData),
    });
};

export const updateInventoryItem = async (id, itemData) => {
    return apiRequest(`/inventory/books/${id}`, {
    method: 'PUT',
    body: JSON.stringify(itemData),
    });
};

export const deleteInventoryItem = async (id) => {
    return apiRequest(`/inventory/books/${id}`, { method: 'DELETE' });
};


// Functions to check current user and authentication statuses 
export const isAuthenticated = () => {
    return !!localStorage.getItem('access_token');
};

// The dynamic function for retrieving profile information 
export const getProfile = async (log = false) => {
    const endpoint = log ? '/auth/profile?log=true' : '/auth/profile';
    return apiRequest(endpoint, { method: 'GET' });
};

// Function to logout a user
export const logoutUser = () => {
  localStorage.removeItem('access_token');
  console.log("Logging out user..")
  window.location.href = '/';
};

