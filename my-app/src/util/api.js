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

try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (response.status === 401) {
        localStorage.removeItem('access_token');
        window.location.href = '/login';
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
